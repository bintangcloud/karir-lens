# KarirLens — Multi-Company Job Portal + AI CV Screening

Proyek UAS Teknologi Web (Kelompok 5 Orang) — Web Sistem Informasi Lowongan Kerja & Magang Multi-Perusahaan berbasis **React.js** + **Laravel** + **AI CV Screening**.

## Tech Stack
- **Frontend (`frontend/`):** React 19 (Vite), Tailwind CSS v4, React Router DOM, Axios, React Hot Toast, Lucide React, React Context API (terpisah: `AuthContext`, `JobFilterContext`, `SavedJobsContext`).
- **Backend (`backend/`):** Laravel 13, Laravel Sanctum, Eloquent ORM, Laravel Policy (Multi-Owner Authorization), Gemini API.

## Struktur Branch Tim
| Anggota | Peran | Branch |
|---|---|---|
| **Bintang** | Tech Lead, Core Setup, Multi-Owner Policy & Modul AI | `feat/bintang-core-ai` |
| **Septio** | Backend Laravel (Migrations, Models, CRUD API, Postman) | `be/septio` |
| **Wira** | Frontend 1 (Front Page Publik & Dynamic SEO) | `fe/wira-public` |
| **Dewanti** | Frontend 2 (Auth, Alur Pelamar & UI Hasil AI) | `fe/dewanti-applicant` |
| **Nabila** | Frontend 3 (Back Pages Company/HR & Slide) | `fe/nabila-company` |

> **Aturan Emas:** Jangan pernah `git push origin main`. Selalu kerjakan dan push ke branch masing-masing lalu buat Pull Request ke `main`.

## Cara Menjalankan Lokal

### 1. Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan storage:link
php artisan migrate
php artisan serve
```
API berjalan di `http://localhost:8000/api` (cek: `GET http://localhost:8000/api/health`).

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Aplikasi berjalan di `http://localhost:5173`.

## Dokumen Panduan Tim
Lihat [Panduan_Tim_KarirLens_UAS.pdf](./Panduan_Tim_KarirLens_UAS.pdf) untuk Design System, Database Schema, API Contract, Peta File per Anggota, dan Cheatsheet Git.
