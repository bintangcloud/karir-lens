# KarirLens

**KarirLens** adalah platform portal lowongan kerja dan magang multi-perusahaan yang dilengkapi **AI CV Screening (Google Gemini Multimodal API)**, **Multi-Owner Authorization**, **komunikasi langsung HR–Pelamar**, **Dynamic SEO**, dan **Panel Super Admin**.

---

## Fitur Utama

### 1. Pengunjung Publik & Dynamic SEO
- **Landing Page & Katalog Lowongan (`/`, `/jobs`):** Pencarian real-time (*debounced*), filter kategori, tipe kerja (`fulltime`, `internship`, `parttime`, `remote`), lokasi, dan pagination.
- **Detail Lowongan & Profil Perusahaan (`/jobs/:slug`, `/companies/:slug`):** Dilengkapi **Dynamic SEO** (`SeoHead.jsx`) yang memperbarui `<title>`, `<meta name="description">`, dan Open Graph sesuai halaman yang dibuka.

### 2. Pelamar / Pencari Kerja (`role: applicant`)
- **Cek Kecocokan CV Mandiri (`/cv-checker`):** Unggah CV `.pdf` (maks. 2 MB), pilih lowongan aktif lewat dropdown pencarian (*searchable combobox*) atau tulis target posisi kustom, lalu dapatkan analisis AI instan sebelum melamar.
- **Pengajuan Lamaran + Auto AI Screening:** Mengirim CV PDF & cover letter (`POST /api/jobs/{job}/apply`), mencegah lamaran ganda, dan langsung memindai CV ke Gemini API.
- **Lamaran Saya (`/my-applications`) & Lowongan Tersimpan (`/saved-jobs`):** Pantau status seleksi real-time, lihat hasil analisis AI, picu analisis ulang, dan chat langsung dengan HR.

### 3. Perusahaan / HR (`role: company`)
- **Ruang Rekrutmen Terisolasi (Multi-Owner Policy):** Dijaga oleh `JobVacancyPolicy` dan `ApplicationPolicy` sehingga Perusahaan A tidak dapat mengakses, mengubah, atau menghapus data milik Perusahaan B (`403 Forbidden`).
- **Dashboard KPI (`/dashboard`):** Ringkasan lowongan aktif, total pelamar, rata-rata skor AI, dan 5 pelamar terbaru.
- **Profil & Manajemen File Logo (`/dashboard/profile`):** Upload logo perusahaan (maks. 2 MB) dengan penghapusan file logo lama otomatis dari storage.
- **CRUD Lowongan (`/dashboard/jobs`):** Kelola lowongan menggunakan 14+ kategori master dengan validasi rentang gaji (`salary_max >= salary_min`).
- **Tinjau Pelamar & Chat (`/dashboard/jobs/:id/applicants`):** Kandidat diurutkan otomatis dari skor AI tertinggi, buka CV PDF, ubah status seleksi (`Menunggu → Ditinjau → Wawancara → Diterima / Belum Cocok`), dan chat kandidat.

### 4. Super Admin Platform (`role: admin`)
- **Panel Admin (`/admin`):** Statistik global, CRUD Master Kategori (`AdminCategoryController` dengan proteksi hapus jika kategori masih dipakai), daftar seluruh pengguna, daftar perusahaan aktif, dan moderasi buka/tutup lowongan lintas perusahaan.

### 5. Modul AI CV Screening (`AiCvScreeningService`)
- Membaca file biner `.pdf` asli, melakukan `base64_encode`, lalu mengirimnya melalui field `inline_data` (`mime_type: application/pdf`) bersama persyaratan lowongan ke **Google Gemini API** (`v1beta/models/{model}:generateContent`).
- Menggunakan `responseMimeType: "application/json"` & `temperature: 0.2` untuk menghasilkan 5 output terstruktur: `ai_score` (0–100), `ai_matched_skills`, `ai_missing_skills`, `ai_summary`, dan `ai_feedback`.
- Dilengkapi **rantai fallback otomatis** (`gemini-3.5-flash-lite` → `gemini-flash-lite-latest` → `gemini-3.1-flash-lite` → `gemini-3.8-flash`) serta deteksi CA bundle SSL otomatis di Windows.

---

## Tech Stack

| Layer | Teknologi |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4, React Router v7, Axios, React Hot Toast, Lucide React, 6 Modular React Contexts |
| **Backend** | Laravel 13, Laravel Sanctum (Bearer Token Auth), Eloquent ORM (7 Tabel + Relasi), Policies & Custom Role Middleware |
| **Database** | MySQL (Migrations + Modular Seeders: `JobCategorySeeder`, `UserSeeder`, `CompanySeeder`, `JobVacancySeeder`) |
| **AI Service** | Google Gemini Multimodal REST API (`gemini-3.5-flash-lite` + fallback chain) |

---

## Struktur Direktori

```text
UAS/
├── backend/
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/   # 10 API Controllers (Auth, PublicJob, Company*, Application, SavedJob, Message, Ai, Admin*)
│   │   │   └── Middleware/        # RoleMiddleware.php
│   │   ├── Models/                # User, Company, JobCategory, JobVacancy, Application, ApplicationMessage
│   │   ├── Policies/              # JobVacancyPolicy, ApplicationPolicy
│   │   └── Services/              # AiCvScreeningService.php (Gemini PDF -> JSON)
│   ├── database/
│   │   ├── migrations/            # 7 tabel utama + Sanctum
│   │   └── seeders/               # DatabaseSeeder + 4 modular seeders
│   └── routes/api.php             # 35 REST API endpoints
└── frontend/
    └── src/
        ├── components/            # ai/, common/ (Navbar, Footer, ProtectedRoute, SeoHead, ChatModal, dll), jobs/
        ├── context/               # Auth, Category, Job, SavedJob, Application, Company
        ├── pages/                 # public/, auth/, applicant/, company/, admin/
        └── services/              # apiClient.js (Axios + Bearer Interceptor)
```

---

## Cara Menjalankan di Lokal

### 1. Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Sesuaikan konfigurasi database MySQL dan isi API Key Gemini di `backend/.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=karirlens
DB_USERNAME=root
DB_PASSWORD=

GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

Lalu buat storage link, jalankan migrasi + seeder, dan nyalakan server:
```bash
php artisan storage:link
php artisan migrate:fresh --seed
php artisan serve
```
Server API aktif di `http://localhost:8000`.

### 2. Frontend (React + Vite)
Buka terminal kedua:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Aplikasi web aktif di `http://localhost:5173`.

---

## Akun Demo Siap Pakai

Semua akun demo hasil seeder menggunakan kata sandi **`password123`**:

| Peran | Email | Halaman Utama | Keterangan |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@karirlens.id` | `/admin` | Kelola 14+ kategori, pantau user/perusahaan, moderasi lowongan |
| **Pelamar** | `pelamar@karirlens.id` | `/jobs`, `/cv-checker`, `/my-applications` | Cek CV AI, simpan favorit, lamar PDF, & chat HR |
| **HR Perusahaan A** | `hr@studioraka.id` | `/dashboard` | Studio Raka Digital (3 lowongan aktif) |
| **HR Perusahaan B** | `talent@nusantarafin.id` | `/dashboard` | Nusantara Fintech (3 lowongan aktif — dipakai uji isolasi `403`) |

> **Uji Multi-Owner Policy (`403 Forbidden`):** Login sebagai `hr@studioraka.id` (Perusahaan A) di Postman, lalu kirim `DELETE /api/company/jobs/4` (lowongan milik Nusantara Fintech / Perusahaan B) → backend menolak dengan **`403 Forbidden`**.

---

## Ringkasan Endpoint API

- **Auth:** `GET /api/health`, `POST /api/register`, `POST /api/login`, `GET /api/me`, `POST /api/logout`
- **Public:** `GET /api/categories`, `GET /api/jobs`, `GET /api/jobs/{slug}`, `GET /api/companies/{slug}`
- **Applicant (`role:applicant`):** `POST /api/ai/check-cv`, `POST /api/jobs/{job}/apply`, `GET /api/my-applications`, `GET /api/saved-jobs`, `POST /api/saved-jobs/{job}`
- **Company (`role:company`):** `GET /api/company/overview`, `GET/POST /api/company/profile`, `GET/POST/PUT/DELETE /api/company/jobs`, `GET /api/company/jobs/{job}/applications`, `PATCH /api/company/applications/{application}/status`
- **AI & Chat (`ApplicationPolicy`):** `POST /api/applications/{application}/ai-analyze`, `GET/POST /api/applications/{application}/messages`
- **Admin (`role:admin`):** `GET /api/admin/overview`, `GET /api/admin/users`, `GET /api/admin/companies`, `GET /api/admin/jobs`, `PATCH /api/admin/jobs/{job}/status`, `GET/POST/PUT/DELETE /api/admin/categories`

---

## Tim Pengembang & Branch Workflow

| Anggota | Tanggung Jawab | Branch V1 | Branch V2 |
| :--- | :--- | :--- | :--- |
| **Bintang** | Tech Lead, Policy Auth, Gemini AI, Shared Core & Panel Admin | `feat/bintang-core-ai` | `feat/bintang-v2-core-admin` |
| **Septio** | Backend Laravel (Migrations, Models, Seeders, CRUD API, Postman) | `be/septio` | `be/septio-v2-profile-chat` |
| **Wira** | Frontend Public (Landing Page, Katalog Filter, Detail, Dynamic SEO) | `fe/wira-public` | `fe/wira-v2-react-query` |
| **Dewanti** | Frontend Auth & Pelamar (Cek CV Mandiri, Lamar PDF, Profil Pelamar) | `fe/dewanti-applicant` | `fe/dewanti-v2-applicant` |
| **Nabila** | Frontend Company HR (Dashboard, Logo, CRUD Lowongan, Pelamar) | `fe/nabila-company` | `fe/nabila-v2-company` |
