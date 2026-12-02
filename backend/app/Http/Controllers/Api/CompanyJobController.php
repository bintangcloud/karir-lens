<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\JobVacancy;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;

class CompanyJobController extends Controller
{
    public function overview(Request $request): JsonResponse
    {
        $company = $request->user()->company;
        $jobIds = $company->jobs()->pluck('id');

        $recentApplications = Application::with(['user', 'job'])
            ->whereIn('job_id', $jobIds)
            ->latest()
            ->take(5)
            ->get();

        $avgScore = Application::whereIn('job_id', $jobIds)->whereNotNull('ai_score')->avg('ai_score');

        return response()->json([
            'success' => true,
            'data' => [
                'active_jobs' => $company->jobs()->where('status', 'open')->count(),
                'total_jobs' => $company->jobs()->count(),
                'total_applicants' => Application::whereIn('job_id', $jobIds)->count(),
                'avg_ai_score' => $avgScore ? round($avgScore) : null,
                'recent_applications' => $recentApplications,
            ],
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $jobs = $request->user()->company->jobs()
            ->with('category')
            ->withCount('applications')
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $jobs,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'exists:job_categories,id'],
            'title' => ['required', 'string', 'max:150'],
            'type' => ['required', 'in:fulltime,internship,parttime,remote'],
            'location' => ['required', 'string', 'max:120'],
            'salary_min' => ['nullable', 'integer', 'min:0'],
            'salary_max' => ['nullable', 'integer', 'gte:salary_min'],
            'description' => ['required', 'string'],
            'requirements' => ['required', 'string'],
            'status' => ['nullable', 'in:open,closed'],
            'deadline' => ['nullable', 'date'],
        ]);

        $company = $request->user()->company;
        $validated['company_id'] = $company->id;
        $validated['slug'] = Str::slug($validated['title']).'-'.Str::lower(Str::random(5));
        $validated['status'] = $validated['status'] ?? 'open';

        $job = JobVacancy::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Lowongan berhasil dipublikasikan.',
            'data' => $job->load('category'),
        ], 201);
    }

    public function update(Request $request, JobVacancy $job): JsonResponse
    {
        Gate::authorize('update', $job);

        $salaryMaxRules = ['nullable', 'integer', 'min:0'];
        if ($request->filled('salary_min')) {
            $salaryMaxRules[] = 'gte:salary_min';
        }

        $validated = $request->validate([
            'category_id' => ['sometimes', 'exists:job_categories,id'],
            'title' => ['sometimes', 'string', 'max:150'],
            'type' => ['sometimes', 'in:fulltime,internship,parttime,remote'],
            'location' => ['sometimes', 'string', 'max:120'],
            'salary_min' => ['nullable', 'integer', 'min:0'],
            'salary_max' => $salaryMaxRules,
            'description' => ['sometimes', 'string'],
            'requirements' => ['sometimes', 'string'],
            'status' => ['sometimes', 'in:open,closed'],
            'deadline' => ['nullable', 'date'],
        ]);

        $job->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Lowongan berhasil diperbarui.',
            'data' => $job->fresh('category'),
        ]);
    }

    public function destroy(JobVacancy $job): JsonResponse
    {
        Gate::authorize('delete', $job);
        $job->delete();

        return response()->json([
            'success' => true,
            'message' => 'Lowongan berhasil dihapus.',
        ]);
    }
}
