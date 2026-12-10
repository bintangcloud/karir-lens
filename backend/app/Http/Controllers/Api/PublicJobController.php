<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\JobCategory;
use App\Models\JobVacancy;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicJobController extends Controller
{
    public function categories(): JsonResponse
    {
        $categories = JobCategory::withCount(['jobs' => fn ($q) => $q->where('status', 'open')])
            ->orderBy('name')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $query = JobVacancy::with(['company', 'category'])
            ->where('status', 'open')
            ->latest();

        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('requirements', 'like', "%{$search}%")
                    ->orWhereHas('company', fn ($cq) => $cq->where('name', 'like', "%{$search}%"))
                    ->orWhereHas('category', fn ($catQ) => $catQ->where('name', 'like', "%{$search}%"));
            });
        }

        if ($category = $request->query('category')) {
            $query->where('category_id', $category);
        }

        if ($type = $request->query('type')) {
            $query->where('type', $type);
        }

        if ($location = $request->query('location')) {
            $query->where('location', 'like', "%{$location}%");
        }

        $perPage = min(24, max(3, (int) $request->query('per_page', 9)));

        return response()->json([
            'success' => true,
            'data' => $query->paginate($perPage),
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $job = JobVacancy::with(['company', 'category'])
            ->withCount('applications')
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $job,
        ]);
    }

    public function companyShow(string $slug): JsonResponse
    {
        $company = Company::with(['jobs' => fn ($q) => $q->with('category')->where('status', 'open')->latest()])
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $company,
        ]);
    }
}
