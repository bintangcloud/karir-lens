<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\JobCategory;
use App\Models\JobVacancy;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class JobVacancySeeder extends Seeder
{
    public function run(): void
    {
        $comp1 = Company::where('slug', 'studio-raka-digital')->first();
        $comp2 = Company::where('slug', 'nusantara-fintech')->first();

        if (! $comp1 || ! $comp2) {
            return;
        }

        $categories = JobCategory::pluck('id', 'name');

        $vacancies = [
            [
                'company_id' => $comp1->id,
                'category_id' => $categories['Engineering & Software'],
                'title' => 'Frontend Developer (React)',
                'type' => 'fulltime',
                'location' => 'Denpasar / Hybrid',
                'salary_min' => 7500000,
                'salary_max' => 11000000,
                'description' => 'Membangun antarmuka produk web yang cepat, bersih, dan responsif bersama tim desain produk.',
                'requirements' => 'Menguasai React.js, Tailwind CSS, REST API, Git workflow, dan memiliki portofolio proyek web.',
                'deadline' => now()->addDays(25)->toDateString(),
            ],
            [
                'company_id' => $comp1->id,
                'category_id' => $categories['Product & UI/UX Design'],
                'title' => 'Product Designer Intern',
                'type' => 'internship',
                'location' => 'Remote',
                'salary_min' => 2500000,
                'salary_max' => 3500000,
                'description' => 'Membantu riset pengguna, merancang wireframe, dan menyusun design system di Figma.',
                'requirements' => 'Mahasiswa tingkat akhir/fresh graduate, mahir Figma, paham prinsip usability, lampirkan portofolio.',
                'deadline' => now()->addDays(20)->toDateString(),
            ],
            [
                'company_id' => $comp1->id,
                'category_id' => $categories['Engineering & Software'],
                'title' => 'Backend Laravel Engineer',
                'type' => 'remote',
                'location' => 'Remote Indonesia',
                'salary_min' => 8500000,
                'salary_max' => 13000000,
                'description' => 'Merancang arsitektur REST API yang aman, terukur, dan terintegrasi dengan layanan eksternal.',
                'requirements' => 'Pengalaman Laravel, Eloquent ORM, MySQL/PostgreSQL, Sanctum/JWT, dan dokumentasi API.',
                'deadline' => now()->addDays(30)->toDateString(),
            ],
            [
                'company_id' => $comp2->id,
                'category_id' => $categories['Data & Analytics'],
                'title' => 'Junior Data Analyst',
                'type' => 'fulltime',
                'location' => 'Jakarta Selatan',
                'salary_min' => 8000000,
                'salary_max' => 11500000,
                'description' => 'Mengolah data transaksi harian untuk menyusun laporan pertumbuhan dan insight bisnis.',
                'requirements' => 'Menguasai SQL, Python atau Excel tingkat lanjut, visualisasi dashboard, dan komunikasi data.',
                'deadline' => now()->addDays(18)->toDateString(),
            ],
            [
                'company_id' => $comp2->id,
                'category_id' => $categories['Digital Marketing'],
                'title' => 'Growth & SEO Specialist',
                'type' => 'fulltime',
                'location' => 'Jakarta / Hybrid',
                'salary_min' => 6500000,
                'salary_max' => 9500000,
                'description' => 'Merencanakan strategi akuisisi organik, riset kata kunci, dan optimasi landing page.',
                'requirements' => 'Paham on-page SEO, Google Analytics, copywriting Bahasa Indonesia, dan analisis performa kampanye.',
                'deadline' => now()->addDays(22)->toDateString(),
            ],
            [
                'company_id' => $comp2->id,
                'category_id' => $categories['Operations & Finance'],
                'title' => 'Finance Operations Intern',
                'type' => 'internship',
                'location' => 'Jakarta Selatan',
                'salary_min' => 3000000,
                'salary_max' => 4000000,
                'description' => 'Mendukung rekonsiliasi transaksi harian dan penyusunan laporan keuangan bulanan.',
                'requirements' => 'Mahasiswa Akuntansi/Manajemen, teliti, menguasai spreadsheet, dan bersedia magang minimal 3 bulan.',
                'deadline' => now()->addDays(15)->toDateString(),
            ],
        ];

        foreach ($vacancies as $item) {
            JobVacancy::firstOrCreate(
                ['slug' => Str::slug($item['title'].'-'.$item['company_id'])],
                $item
            );
        }
    }
}
