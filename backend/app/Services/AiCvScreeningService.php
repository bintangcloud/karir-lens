<?php

namespace App\Services;

use App\Models\Application;
use App\Models\JobVacancy;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class AiCvScreeningService
{
    public function analyze(Application $application): Application
    {
        $application->loadMissing(['job.company', 'user']);
        $disk = Storage::disk('public');

        if (! $application->cv_path || ! $disk->exists($application->cv_path)) {
            throw new RuntimeException('File CV PDF tidak ditemukan di storage.');
        }

        $pdfBase64 = base64_encode($disk->get($application->cv_path));
        $job = $application->job;

        $parsed = $this->runGemini($pdfBase64, [
            'title' => $job->title,
            'type' => $job->type,
            'location' => $job->location,
            'description' => $job->description,
            'requirements' => $job->requirements,
            'cover_letter' => $application->cover_letter ?? '-',
        ]);

        $application->update([
            'ai_score' => max(0, min(100, (int) $parsed['ai_score'])),
            'ai_matched_skills' => array_values($parsed['ai_matched_skills'] ?? []),
            'ai_missing_skills' => array_values($parsed['ai_missing_skills'] ?? []),
            'ai_summary' => (string) ($parsed['ai_summary'] ?? ''),
            'ai_feedback' => array_values($parsed['ai_feedback'] ?? []),
        ]);

        return $application->fresh(['job.company', 'user']);
    }

    public function previewCheck(string $pdfBase64, ?JobVacancy $job, ?string $targetRole = null): array
    {
        $context = $job ? [
            'title' => $job->title,
            'type' => $job->type,
            'location' => $job->location,
            'description' => $job->description,
            'requirements' => $job->requirements,
            'cover_letter' => '-',
        ] : [
            'title' => $targetRole ?: 'Posisi Umum',
            'type' => 'fulltime',
            'location' => 'Indonesia',
            'description' => 'Evaluasi kualitas CV untuk target posisi: '.($targetRole ?: 'Umum'),
            'requirements' => 'Keahlian teknis relevan, struktur CV jelas, pengalaman proyek atau magang.',
            'cover_letter' => '-',
        ];

        $parsed = $this->runGemini($pdfBase64, $context);
        $matchedSkills = array_values($parsed['ai_matched_skills'] ?? []);
        $recommendedKeywords = array_values($parsed['recommended_keywords'] ?? []);

        $recommendation = $this->findRecommendedJobs(
            $matchedSkills,
            $recommendedKeywords,
            $job,
            $targetRole
        );

        return [
            'ai_score' => max(0, min(100, (int) $parsed['ai_score'])),
            'ai_matched_skills' => $matchedSkills,
            'ai_missing_skills' => array_values($parsed['ai_missing_skills'] ?? []),
            'ai_summary' => (string) ($parsed['ai_summary'] ?? ''),
            'ai_feedback' => array_values($parsed['ai_feedback'] ?? []),
            'recommended_keywords' => $recommendation['keywords'],
            'recommended_filters' => $recommendation['filters'],
            'recommended_jobs' => $recommendation['jobs'],
        ];
    }

    private function runGemini(string $pdfBase64, array $ctx): array
    {
        $apiKey = env('GEMINI_API_KEY');

        if (! $apiKey) {
            throw new RuntimeException('GEMINI_API_KEY belum diatur di file backend/.env.');
        }

        $prompt = <<<PROMPT
Anda adalah analis rekrutmen senior. Evaluasi kecocokan dokumen CV PDF kandidat terhadap posisi berikut dalam Bahasa Indonesia yang ringkas, objektif, dan profesional.

TARGET POSISI:
- Posisi: {$ctx['title']}
- Tipe: {$ctx['type']}
- Lokasi: {$ctx['location']}
- Deskripsi: {$ctx['description']}
- Persyaratan: {$ctx['requirements']}
- Catatan Kandidat: {$ctx['cover_letter']}

Kembalikan HANYA JSON valid dengan struktur persis berikut:
{
  "ai_score": integer 0 sampai 100,
  "ai_matched_skills": array of string (maksimal 6 skill yang cocok),
  "ai_missing_skills": array of string (maksimal 5 skill yang belum terlihat),
  "ai_summary": string (ringkasan objektif 2-3 kalimat),
  "ai_feedback": array of string (3 saran konkret untuk pelamar),
  "recommended_keywords": array of string (2-4 kata kunci singkat posisi/skill utama dari CV untuk mencari lowongan, contoh: ["React", "Frontend", "Laravel"])
}
PROMPT;

        $primaryModel = env('GEMINI_MODEL', 'gemini-3.5-flash-lite');
        $modelsToTry = array_values(array_unique([
            $primaryModel,
            'gemini-flash-lite-latest',
            'gemini-3.1-flash-lite',
            'gemini-3.8-flash',
        ]));

        $http = Http::timeout(25);

        if (! ini_get('curl.cainfo') && ! ini_get('openssl.cafile')) {
            $caCandidates = [
                env('SSL_CA_BUNDLE'),
                'C:\\Program Files\\Git\\mingw64\\etc\\ssl\\certs\\ca-bundle.crt',
                'C:\\Program Files\\Git\\usr\\ssl\\certs\\ca-bundle.crt',
                'C:\\laragon\\etc\\ssl\\cacert.pem',
                'C:\\xampp\\apache\\bin\\curl-ca-bundle.crt',
            ];

            $caPath = collect($caCandidates)->first(fn ($p) => is_string($p) && $p !== '' && file_exists($p));
            if ($caPath) {
                $http = $http->withOptions(['verify' => $caPath]);
            } elseif (app()->isLocal()) {
                $http = $http->withoutVerifying();
            }
        }

        $payload = [
            'contents' => [
                [
                    'parts' => [
                        [
                            'inline_data' => [
                                'mime_type' => 'application/pdf',
                                'data' => $pdfBase64,
                            ],
                        ],
                        ['text' => $prompt],
                    ],
                ],
            ],
            'generationConfig' => [
                'responseMimeType' => 'application/json',
                'temperature' => 0.2,
            ],
        ];

        $response = null;
        foreach ($modelsToTry as $model) {
            $url = "https://generativelanguage.googleapis.com/v1beta/models/{$model}:generateContent?key={$apiKey}";
            try {
                $response = $http->post($url, $payload);
            } catch (ConnectionException $e) {
                Log::warning("Gemini CV Screening timeout pada {$model}", ['error' => $e->getMessage()]);
                continue;
            }

            if ($response->successful()) {
                break;
            }

            Log::warning("Gemini CV Screening fallback dari {$model}", [
                'status' => $response->status(),
                'body' => $response->body(),
            ]);

            if (! in_array($response->status(), [404, 429, 500, 503], true)) {
                break;
            }
        }

        if (! $response || $response->failed()) {
            Log::error('Gemini CV Screening gagal semua model', [
                'status' => $response?->status(),
                'body' => $response?->body(),
            ]);
            throw new RuntimeException('Layanan analisis CV sedang sibuk. Coba lagi beberapa saat.');
        }

        $rawText = data_get($response->json(), 'candidates.0.content.parts.0.text');
        $parsed = json_decode((string) $rawText, true);

        if (! is_array($parsed) || ! isset($parsed['ai_score'])) {
            throw new RuntimeException('Format hasil analisis tidak valid.');
        }

        return $parsed;
    }

    private function findRecommendedJobs(
        array $matchedSkills,
        array $recommendedKeywords,
        ?JobVacancy $selectedJob,
        ?string $targetRole
    ): array {
        $rawKeywords = array_merge($recommendedKeywords, $matchedSkills);
        if ($targetRole) {
            $rawKeywords[] = $targetRole;
        }

        $keywords = collect($rawKeywords)
            ->map(fn ($k) => trim((string) $k))
            ->filter(fn ($k) => mb_strlen($k) >= 2)
            ->unique(fn ($k) => mb_strtolower($k))
            ->take(6)
            ->values();

        $openJobs = JobVacancy::with(['company', 'category'])
            ->where('status', 'open')
            ->latest()
            ->get();

        $scored = $openJobs->map(function (JobVacancy $vacancy) use ($keywords, $selectedJob) {
            $haystack = mb_strtolower(implode(' ', [
                $vacancy->title,
                $vacancy->requirements,
                $vacancy->description,
                $vacancy->category?->name ?? '',
            ]));

            $score = 0;
            $matchedKw = [];

            foreach ($keywords as $kw) {
                $needle = mb_strtolower($kw);
                if (str_contains($haystack, $needle)) {
                    $score += str_contains(mb_strtolower($vacancy->title), $needle) ? 3 : 1;
                    $matchedKw[] = $kw;
                }
            }

            if ($score > 0 && $selectedJob && $vacancy->category_id === $selectedJob->category_id) {
                $score += 2;
            }

            return [
                'job' => $vacancy,
                'score' => $score,
                'matched_keyword' => $matchedKw[0] ?? null,
            ];
        });

        $topMatches = $scored
            ->filter(fn ($item) => $item['score'] > 0)
            ->sortByDesc('score')
            ->take(3)
            ->values();

        $bestJob = $topMatches->first()['job'] ?? null;
        $bestSearch = $topMatches->first()['matched_keyword'] ?? ($keywords->first() ?? '');

        return [
            'keywords' => $keywords->all(),
            'filters' => [
                'search' => $bestSearch,
                'category_id' => $bestJob?->category_id ?? $selectedJob?->category_id,
            ],
            'jobs' => $topMatches->pluck('job')->values()->all(),
        ];
    }
}
