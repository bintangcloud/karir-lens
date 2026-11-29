<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class MessageController extends Controller
{
    public function index(Application $application): JsonResponse
    {
        Gate::authorize('view', $application);

        $messages = $application->messages()->with('sender:id,name,role')->get();

        return response()->json([
            'success' => true,
            'data' => $messages,
        ]);
    }

    public function store(Request $request, Application $application): JsonResponse
    {
        Gate::authorize('view', $application);

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $msg = $application->messages()->create([
            'sender_id' => $request->user()->id,
            'message' => $validated['message'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Pesan terkirim.',
            'data' => $msg->load('sender:id,name,role'),
        ], 201);
    }
}
