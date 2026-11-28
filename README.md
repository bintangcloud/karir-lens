# KarirLens

Platform pencarian karir dan rekrutmen berbasis React (Vite + Tailwind CSS) dan Laravel REST API.

## Struktur Branch Tim
| Anggota | Bagian | Branch |
|---|---|---|
| **Bintang** | Core, Policy Authorization & CV Intelligence Service | `feat/bintang-core-ai` |
| **Septio** | Backend Laravel (Migrations, Models, CRUD API, Postman) | `be/septio` |
| **Wira** | Frontend Public (Landing Page, Katalog, Detail, SEO) | `fe/wira-public` |
| **Dewanti** | Frontend Auth & Kandidat (Login, Register, Lamar, Lamaran Saya) | `fe/dewanti-applicant` |
| **Nabila** | Frontend Recruiter Dashboard (Profil Perusahaan, CRUD Lowongan, Pelamar) | `fe/nabila-company` |

## Menjalankan Lokal

### Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan storage:link
php artisan migrate
php artisan serve
```

### Frontend (React + Vite)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
