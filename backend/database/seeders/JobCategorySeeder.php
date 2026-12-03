<?php

namespace Database\Seeders;

use App\Models\JobCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class JobCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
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
        ];

        foreach ($categories as $name) {
            JobCategory::firstOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name]
            );
        }
    }
}
