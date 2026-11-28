import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import SeoHead from '@/components/common/SeoHead'

// Jatah: Wira (branch fe/wira-public)
export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SeoHead
        title="KarirLens — Portal Lowongan Kerja & Magang + AI CV Screening"
        description="Temukan lowongan kerja dan magang dari berbagai perusahaan terpercaya dengan analisis kecocokan CV berbasis AI."
      />
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-blue-700 px-8 py-14 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5 text-emerald-300" /> AI-Powered Career Portal
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Temukan Karir Impianmu dengan AI CV Screening
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-blue-100 sm:text-base">
          Boilerplate KarirLens sudah siap jalan. Halaman ini akan diisi lengkap oleh Wira pada branch <code>fe/wira-public</code>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/jobs"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
          >
            Jelajahi Lowongan
          </Link>
          <Link
            to="/register"
            className="rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Daftar Sebagai Perusahaan / Pelamar
          </Link>
        </div>
      </div>
    </div>
  )
}
