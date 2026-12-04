<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\JobVacancy;
use App\Services\AiCvScreeningService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Throwable;

class ApplicationController extends Controller
{
    public function store(Request $request, JobVacancy $job, AiCvScreeningService $aiService): JsonResponse
    {
        if ($job->status !== 'open') {
            return response()->json([
                'success' => false,
                'message' => 'Lowongan ini sudah ditutup.',
            ], 422);
        }

        $exists = Application::where('job_id', $job->id)
            ->where('user_id', $request->user()->id)
            ->exists();

        if ($exists) {
            return response()->json([
                'success' => false,
                'message' => 'Anda sudah pernah melamar di lowongan ini.',
            ], 422);
        }

        $validated = $request->validate([
            'cv' => ['required', 'file', 'mimes:pdf', 'max:2048'],
            'cover_letter' => ['nullable', 'string', 'max:2000'],
        ]);

        $cvPath = $request->file('cv')->store('cvs', 'public');

        $application = Application::create([
            'job_id' => $job->id,
            'user_id' => $request->user()->id,
            'cv_path' => $cvPath,
            'cover_letter' => $validated['cover_letter'] ?? null,
            'status' => 'pending',
        ]);

        try {
            $application = $aiService->analyze($application);
        } catch (Throwable) {
            $application->load(['job.company', 'user']);
        }

        return response()->json([
            'success' => true,
            'message' => 'Lamaran berhasil dikirim.',
            'data' => $application,
        ], 201);
    }

    public function myApplications(Request $request): JsonResponse
    {
        $userId = $request->user()->id;

        $applications = $request->user()->applications()
            ->with(['job.company', 'job.category'])
            ->withCount([
                'messages as unread_messages_count' => fn ($q) => $q
                    ->whereNull('read_at')
                    ->where('sender_id', '!=', $userId),
            ])
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $applications,
        ]);
    }

    public function companyJobApplications(Request $request, JobVacancy $job): JsonResponse
    {
        Gate::authorize('viewApplicants', $job);
        $userId = $request->user()->id;

        $applications = $job->applications()
            ->with(['user.applicantProfile', 'job.company'])
            ->withCount([
                'messages as unread_messages_count' => fn ($q) => $q
                    ->whereNull('read_at')
                    ->where('sender_id', '!=', $userId),
            ])
            ->orderByDesc('ai_score')
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'job' => $job->load('category'),
                'applications' => $applications,
            ],
        ]);
    }

    public function updateStatus(Request $request, Application $application): JsonResponse
    {
        Gate::authorize('updateStatus', $application);

        $validated = $request->validate([
            'status' => ['required', 'in:pending,reviewed,interview,accepted,rejected'],
        ]);

        $application->update(['status' => $validated['status']]);

        return response()->json([
            'success' => true,
            'message' => 'Status lamaran diperbarui.',
            'data' => $application->fresh(['user.applicantProfile', 'job.company']),
        ]);
    }
}
