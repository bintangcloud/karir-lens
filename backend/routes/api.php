<?php

use App\Http\Controllers\Api\AdminCategoryController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AiController;
use App\Http\Controllers\Api\ApplicantProfileController;
use App\Http\Controllers\Api\ApplicationController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CompanyJobController;
use App\Http\Controllers\Api\CompanyProfileController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\PublicJobController;
use App\Http\Controllers\Api\SavedJobController;
use Illuminate\Support\Facades\Route;

Route::get('/health', fn () => response()->json([
    'success' => true,
    'message' => 'KarirLens API is running',
]));

// Auth Public
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Public Catalog & SEO
Route::get('/categories', [PublicJobController::class, 'categories']);
Route::get('/jobs', [PublicJobController::class, 'index']);
Route::get('/jobs/{slug}', [PublicJobController::class, 'show']);
Route::get('/companies/{slug}', [PublicJobController::class, 'companyShow']);

// Authenticated Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Notifikasi jumlah chat belum dibaca (Pelamar & HR)
    Route::get('/messages/unread-count', [MessageController::class, 'unreadCount']);

    // Analisis per lamaran + Chat (dijaga ApplicationPolicy)
    Route::post('/applications/{application}/ai-analyze', [AiController::class, 'analyze']);
    Route::get('/applications/{application}/messages', [MessageController::class, 'index']);
    Route::post('/applications/{application}/messages', [MessageController::class, 'store']);

    // Khusus Pelamar (Applicant)
    Route::middleware('role:applicant')->group(function () {
        Route::get('/applicant/profile', [ApplicantProfileController::class, 'show']);
        Route::post('/applicant/profile', [ApplicantProfileController::class, 'update']);
        Route::post('/ai/check-cv', [AiController::class, 'preview']);
        Route::post('/jobs/{job}/apply', [ApplicationController::class, 'store']);
        Route::get('/my-applications', [ApplicationController::class, 'myApplications']);
        Route::get('/saved-jobs', [SavedJobController::class, 'index']);
        Route::post('/saved-jobs/{job}', [SavedJobController::class, 'toggle']);
    });

    // Khusus Perusahaan / HR (Company) — Multi-Owner Policy
    Route::middleware('role:company')->prefix('company')->group(function () {
        Route::get('/overview', [CompanyJobController::class, 'overview']);
        Route::get('/profile', [CompanyProfileController::class, 'show']);
        Route::post('/profile', [CompanyProfileController::class, 'update']);

        Route::get('/jobs', [CompanyJobController::class, 'index']);
        Route::post('/jobs', [CompanyJobController::class, 'store']);
        Route::put('/jobs/{job}', [CompanyJobController::class, 'update']);
        Route::delete('/jobs/{job}', [CompanyJobController::class, 'destroy']);

        Route::get('/jobs/{job}/applications', [ApplicationController::class, 'companyJobApplications']);
        Route::patch('/applications/{application}/status', [ApplicationController::class, 'updateStatus']);
    });

    // Khusus Super Admin Platform (Admin)
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/overview', [AdminController::class, 'overview']);
        Route::get('/users', [AdminController::class, 'users']);
        Route::get('/companies', [AdminController::class, 'companies']);
        Route::get('/jobs', [AdminController::class, 'jobs']);
        Route::patch('/jobs/{job}/status', [AdminController::class, 'toggleJobStatus']);

        Route::get('/categories', [AdminCategoryController::class, 'index']);
        Route::post('/categories', [AdminCategoryController::class, 'store']);
        Route::put('/categories/{category}', [AdminCategoryController::class, 'update']);
        Route::delete('/categories/{category}', [AdminCategoryController::class, 'destroy']);
    });
});
