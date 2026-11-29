<?php

namespace App\Policies;

use App\Models\Application;
use App\Models\User;

class ApplicationPolicy
{
    public function view(User $user, Application $application): bool
    {
        if ($application->user_id === $user->id) {
            return true;
        }

        return $user->role === 'company'
            && $application->job
            && $application->job->company
            && $application->job->company->user_id === $user->id;
    }

    public function updateStatus(User $user, Application $application): bool
    {
        return $user->role === 'company'
            && $application->job
            && $application->job->company
            && $application->job->company->user_id === $user->id;
    }
}
