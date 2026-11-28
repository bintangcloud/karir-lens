<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'message' => 'KarirLens API is running',
        'data' => [
            'app' => config('app.name'),
            'timestamp' => now()->toIso8601String(),
        ],
    ]);
});

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Route kelompok akan ditambahkan di sini sesuai API Contract (Panduan_Tim_KarirLens_UAS.pdf)
