<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            // Akun Super Admin Platform (password: password123)
            [
                'email' => 'admin@karirlens.id',
                'name' => 'Admin KarirLens',
                'password' => 'password123',
                'role' => 'admin',
            ],
            // HR Perusahaan 1: Studio Raka Digital
            [
                'email' => 'hr@studioraka.id',
                'name' => 'Raka Pratama',
                'password' => 'password123',
                'role' => 'company',
            ],
            // HR Perusahaan 2: Nusantara Fintech (dipakai untuk demo uji 403 Forbidden)
            [
                'email' => 'talent@nusantarafin.id',
                'name' => 'Dina Kartika',
                'password' => 'password123',
                'role' => 'company',
            ],
            // Akun Pelamar Demo
            [
                'email' => 'pelamar@karirlens.id',
                'name' => 'Ayu Lestari',
                'password' => 'password123',
                'role' => 'applicant',
            ],
        ];

        foreach ($users as $item) {
            User::firstOrCreate(
                ['email' => $item['email']],
                [
                    'name' => $item['name'],
                    'password' => $item['password'],
                    'role' => $item['role'],
                ]
            );
        }
    }
}
