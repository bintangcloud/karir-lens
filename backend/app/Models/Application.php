<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Application extends Model
{
    protected $fillable = [
        'job_id', 'user_id', 'cv_path', 'cover_letter', 'status',
        'ai_score', 'ai_matched_skills', 'ai_missing_skills', 'ai_summary', 'ai_feedback',
    ];

    protected function casts(): array
    {
        return [
            'ai_score' => 'integer',
            'ai_matched_skills' => 'array',
            'ai_missing_skills' => 'array',
            'ai_feedback' => 'array',
        ];
    }

    public function job(): BelongsTo
    {
        return $this->belongsTo(JobVacancy::class, 'job_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function messages(): HasMany
    {
        return $this->hasMany(ApplicationMessage::class)->orderBy('created_at');
    }
}
