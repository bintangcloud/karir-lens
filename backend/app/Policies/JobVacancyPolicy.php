<?php

namespace App\Policies;

use App\Models\JobVacancy;
use App\Models\User;

class JobVacancyPolicy
{
    public function update(User $user, JobVacancy $job): bool
    {
        return $user->role === 'company'
            && $job->company
            && $job->company->user_id === $user->id;
    }

    public function delete(User $user, JobVacancy $job): bool
    {
        return $this->update($user, $job);
    }

    public function viewApplicants(User $user, JobVacancy $job): bool
    {
        return $this->update($user, $job);
    }
}
