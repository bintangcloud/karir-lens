<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\ApplicationMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class MessageController extends Controller
{
    public function index(Request $request, Application $application): JsonResponse
    {
        Gate::authorize('view', $application);

        // Tandai semua pesan dari lawan bicara sebagai sudah dibaca
        $application->messages()
            ->whereNull('read_at')
            ->where('sender_id', '!=', $request->user()->id)
            ->update(['read_at' => now()]);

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

    public function unreadCount(Request $request): JsonResponse
    {
        $user = $request->user();

        $query = ApplicationMessage::query()
            ->whereNull('read_at')
            ->where('sender_id', '!=', $user->id);

        if ($user->role === 'applicant') {
            $query->whereHas('application', fn ($q) => $q->where('user_id', $user->id));
        } elseif ($user->role === 'company' && $user->company) {
            $companyId = $user->company->id;
            $query->whereHas('application.job', fn ($q) => $q->where('company_id', $companyId));
        } else {
            return response()->json([
                'success' => true,
                'data' => ['total_unread' => 0, 'by_application' => (object) []],
            ]);
        }

        $rows = $query
            ->selectRaw('application_id, COUNT(*) as unread_count')
            ->groupBy('application_id')
            ->pluck('unread_count', 'application_id');

        return response()->json([
            'success' => true,
            'data' => [
                'total_unread' => (int) $rows->sum(),
                'by_application' => $rows,
            ],
        ]);
    }
}
