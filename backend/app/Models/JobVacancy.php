<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class JobVacancy extends Model
{
    protected $table = 'job_vacancies';

    protected $fillable = [
        'company_id', 'category_id', 'title', 'slug', 'type', 'location',
        'salary_min', 'salary_max', 'description', 'requirements', 'status', 'deadline',
    ];

    protected function casts(): array
    {
        return [
            'deadline' => 'date:Y-m-d',
            'salary_min' => 'integer',
            'salary_max' => 'integer',
        ];
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(JobCategory::class, 'category_id');
    }

    public function applications(): HasMany
    {
        return $this->hasMany(Application::class, 'job_id');
    }
}
