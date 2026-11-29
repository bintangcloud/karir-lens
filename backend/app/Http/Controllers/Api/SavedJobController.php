<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JobVacancy;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SavedJobController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $jobs = $request->user()->savedJobs()
            ->with(['company', 'category'])
            ->latest('saved_jobs.created_at')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $jobs,
        ]);
    }

    public function toggle(Request $request, JobVacancy $job): JsonResponse
    {
        $user = $request->user();
        $exists = $user->savedJobs()->where('job_id', $job->id)->exists();

        if ($exists) {
            $user->savedJobs()->detach($job->id);
            $saved = false;
        } else {
            $user->savedJobs()->attach($job->id);
            $saved = true;
        }

        return response()->json([
            'success' => true,
            'message' => $saved ? 'Lowongan disimpan.' : 'Lowongan dihapus dari simpanan.',
            'data' => ['saved' => $saved],
        ]);
    }
}

