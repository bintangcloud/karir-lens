<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\User;
use Illuminate\Database\Seeder;

class CompanySeeder extends Seeder
{
    public function run(): void
    {
        $hr1 = User::where('email', 'hr@studioraka.id')->first();
        if ($hr1) {
            Company::firstOrCreate(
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
        }

        $hr2 = User::where('email', 'talent@nusantarafin.id')->first();
        if ($hr2) {
            Company::firstOrCreate(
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
        }
    }
}
