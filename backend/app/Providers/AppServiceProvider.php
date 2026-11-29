<?php

namespace App\Providers;

use App\Models\Application;
use App\Models\JobVacancy;
use App\Policies\ApplicationPolicy;
use App\Policies\JobVacancyPolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Gate::policy(JobVacancy::class, JobVacancyPolicy::class);
        Gate::policy(Application::class, ApplicationPolicy::class);
    }
}
