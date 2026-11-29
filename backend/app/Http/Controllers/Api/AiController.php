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

class AiController extends Controller
{
    public function analyze(Application $application, AiCvScreeningService $service): JsonResponse
    {
        Gate::authorize('view', $application);

        try {
            $updated = $service->analyze($application);

            return response()->json([
                'success' => true,
                'message' => 'Analisis CV selesai diproses.',
                'data' => $updated,
            ]);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    public function preview(Request $request, AiCvScreeningService $service): JsonResponse
    {
        $validated = $request->validate([
            'cv' => ['required', 'file', 'mimes:pdf', 'max:2048'],
            'job_id' => ['nullable', 'exists:job_vacancies,id'],
            'target_role' => ['nullable', 'string', 'max:150'],
        ]);

        try {
            $job = ! empty($validated['job_id']) ? JobVacancy::find($validated['job_id']) : null;
            $pdfBase64 = base64_encode(file_get_contents($request->file('cv')->getRealPath()));
            $result = $service->previewCheck($pdfBase64, $job, $validated['target_role'] ?? null);

            return response()->json([
                'success' => true,
                'message' => 'Pemindaian CV selesai.',
                'data' => $result,
            ]);
        } catch (Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }
}
