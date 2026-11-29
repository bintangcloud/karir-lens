<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\Company;
use App\Models\JobCategory;
use App\Models\JobVacancy;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    public function overview(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => [
                'total_users' => User::count(),
                'total_applicants' => User::where('role', 'applicant')->count(),
                'total_companies' => Company::count(),
                'active_jobs' => JobVacancy::where('status', 'open')->count(),
                'total_jobs' => JobVacancy::count(),
                'total_applications' => Application::count(),
                'total_categories' => JobCategory::count(),
                'recent_users' => User::with('company')->latest()->take(6)->get(),
                'recent_jobs' => JobVacancy::with(['company', 'category'])->withCount('applications')->latest()->take(6)->get(),
            ],
        ]);
    }

    public function users(Request $request): JsonResponse
    {
        $query = User::with('company')
            ->withCount('applications')
            ->latest();

        if ($role = $request->query('role')) {
            $query->where('role', $role);
        }

        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        return response()->json([
            'success' => true,
            'data' => $query->get(),
        ]);
    }

    public function companies(): JsonResponse
    {
        $companies = Company::with('user:id,name,email')
            ->withCount([
                'jobs',
                'jobs as active_jobs_count' => fn ($q) => $q->where('status', 'open'),
            ])
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $companies,
        ]);
    }

    public function jobs(): JsonResponse
    {
        $jobs = JobVacancy::with(['company:id,name,slug', 'category:id,name'])
            ->withCount('applications')
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $jobs,
        ]);
    }

    public function toggleJobStatus(JobVacancy $job): JsonResponse
    {
        $job->update([
            'status' => $job->status === 'open' ? 'closed' : 'open',
        ]);

        return response()->json([
            'success' => true,
            'message' => $job->status === 'open' ? 'Lowongan diaktifkan kembali.' : 'Lowongan ditutup oleh Admin.',
            'data' => $job->fresh(['company:id,name,slug', 'category:id,name'])->loadCount('applications'),
        ]);
    }

    public function categories(): JsonResponse
    {
        $categories = JobCategory::withCount('jobs')->orderBy('name')->get();

        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }

    public function storeCategory(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100', 'unique:job_categories,name'],
        ]);

        $category = JobCategory::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Kategori baru berhasil ditambahkan.',
            'data' => $category->loadCount('jobs'),
        ], 201);
    }

    public function updateCategory(Request $request, JobCategory $category): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100', 'unique:job_categories,name,'.$category->id],
        ]);

        $category->update([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Kategori berhasil diperbarui.',
            'data' => $category->fresh()->loadCount('jobs'),
        ]);
    }

    public function destroyCategory(JobCategory $category): JsonResponse
    {
        if ($category->jobs()->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'Kategori tidak dapat dihapus karena masih digunakan oleh lowongan aktif.',
            ], 422);
        }

        $category->delete();

        return response()->json([
            'success' => true,
            'message' => 'Kategori berhasil dihapus.',
        ]);
    }
}
