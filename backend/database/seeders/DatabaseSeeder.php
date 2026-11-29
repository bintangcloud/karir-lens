<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\JobCategory;
use App\Models\JobVacancy;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $categories = collect([
            'Engineering & Software',
            'Product & UI/UX Design',
            'Data & Analytics',
            'Digital Marketing',
            'Operations & Finance',
            'Human Resources (HR)',
            'Sales & Business Development',
            'Content & Creative',
            'Customer Support',
            'Legal & Compliance',
            'Education & Training',
            'Healthcare & Medical',
            'Hospitality & Tourism',
            'Administration & General',
        ])->mapWithKeys(function ($name) {
            $cat = JobCategory::firstOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name]
            );
            return [$name => $cat->id];
        });

        // Akun Super Admin Platform (password: password123)
        User::firstOrCreate(
            ['email' => 'admin@karirlens.id'],
            ['name' => 'Admin KarirLens', 'password' => 'password123', 'role' => 'admin']
        );

        // Perusahaan 1: Studio Raka Digital (password: password123)
        $hr1 = User::firstOrCreate(
            ['email' => 'hr@studioraka.id'],
            ['name' => 'Raka Pratama', 'password' => 'password123', 'role' => 'company']
        );
        $comp1 = Company::firstOrCreate(
            ['user_id' => $hr1->id],
            [
                'name' => 'Studio Raka Digital',
                'slug' => 'studio-raka-digital',
                'industry' => 'Software & Product Studio',
                'location' => 'Denpasar, Bali',
                'description' => 'Studio produk digital yang membangun aplikasi web dan mobile untuk bisnis di Asia Tenggara.',
                'website' => 'https://studioraka.id',
            ]
        );

        // Perusahaan 2: Nusantara Fintech (password: password123) -> dipakai uji 403 Forbidden!
        $hr2 = User::firstOrCreate(
            ['email' => 'talent@nusantarafin.id'],
            ['name' => 'Dina Kartika', 'password' => 'password123', 'role' => 'company']
        );
        $comp2 = Company::firstOrCreate(
            ['user_id' => $hr2->id],
            [
                'name' => 'Nusantara Fintech',
                'slug' => 'nusantara-fintech',
                'industry' => 'Financial Technology',
                'location' => 'Jakarta Selatan',
                'description' => 'Perusahaan layanan keuangan digital untuk mempercepat pertumbuhan UMKM Indonesia.',
                'website' => 'https://nusantarafin.id',
            ]
        );

        // Akun Pelamar Demo (password: password123)
        User::firstOrCreate(
            ['email' => 'pelamar@karirlens.id'],
            ['name' => 'Ayu Lestari', 'password' => 'password123', 'role' => 'applicant']
        );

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
