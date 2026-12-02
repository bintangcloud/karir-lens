import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FileCheck2, FileUp, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import SeoHead from '@/components/common/SeoHead'
import Reveal from '@/components/common/Reveal'
import AiResultCard from '@/components/ai/AiResultCard'
import { useAuth } from '@/context/AuthContext'
import { useJobs } from '@/context/JobContext'
import { useApplications } from '@/context/ApplicationContext'

export default function CvCheckerPage() {
  const { isAuthenticated, isApplicant, isCompany, isAdmin } = useAuth()
  const { jobs } = useJobs()
  const { previewCheckCv, submitting } = useApplications()
  const [searchParams] = useSearchParams()

  const [cvFile, setCvFile] = useState(null)
  const [jobId, setJobId] = useState(searchParams.get('job_id') || '')
  const [targetRole, setTargetRole] = useState('')
  const [result, setResult] = useState(null)

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== 'application/pdf') {
      toast.error('File CV wajib berformat PDF.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Ukuran file CV maksimal 2 MB.')
      return
    }
    setCvFile(file)
  }

  const handleCheck = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Silakan masuk terlebih dahulu untuk memindai CV.')
      return
    }
    if (!isApplicant) {
      toast.error('Fitur Cek CV Mandiri hanya tersedia untuk akun Pelamar.')
      return
    }
    if (!cvFile) {
      toast.error('Pilih file CV PDF terlebih dahulu.')
      return
    }
    try {
      const data = await previewCheckCv({ cvFile, jobId: jobId || null, targetRole })
      setResult(data)
    } catch {
      // handled by toast
    }
  }

  return (
    <div className="bg-linear-to-b from-teal-200/70 via-transparent to-white pt-28 pb-16">
      <SeoHead
        title="Cek Kecocokan CV"
        description="Unggah CV PDF Anda untuk melihat tingkat kecocokan terhadap lowongan aktif dan dapatkan saran perbaikan sebelum melamar."
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal animation="fade-up" className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-200 px-3 py-1 text-xs font-semibold text-teal-950">
            <FileCheck2 className="h-3.5 w-3.5" /> Pemeriksaan CV Instan
          </span>
          <h1 className="mt-4 text-3xl font-bold text-slate-800 sm:text-5xl">
            Cek Kecocokan CV Sebelum Melamar
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Unggah CV PDF-mu, pilih salah satu lowongan yang tersedia atau tulis target peranmu, lalu lihat keahlian yang cocok dan saran perbaikan secara langsung.
          </p>
        </Reveal>

        <Reveal animation="fade-up" delay={120}>
        <form onSubmit={handleCheck} className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Bandingkan dengan Lowongan Aktif (Opsional)
              </label>
              <select
                value={jobId}
                onChange={(e) => setJobId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-800 focus:bg-white focus:outline-none"
              >
                <option value="">-- Evaluasi Umum / Posisi Kustom --</option>
                {jobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title} — {j.company?.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Atau Tulis Target Posisi
              </label>
              <input
                type="text"
                disabled={Boolean(jobId)}
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="Contoh: UI/UX Designer Intern"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-800 focus:bg-white focus:outline-none disabled:opacity-50"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Unggah File CV (PDF, maks. 2 MB) *
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition hover:border-teal-800 hover:bg-teal-100/30">
              <FileUp className="mb-2 h-7 w-7 text-teal-800" />
              <span className="text-sm font-semibold text-slate-800">
                {cvFile ? cvFile.name : 'Klik untuk memilih file CV (.pdf)'}
              </span>
              <span className="mt-1 text-xs text-slate-500">
                File hanya dipakai untuk pemindaian instan dan tidak dikirim ke perusahaan
              </span>
              <input type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            {!isAuthenticated ? (
              <p className="text-xs text-slate-500">
                Belum masuk?{' '}
                <Link to="/login" className="font-semibold text-teal-800 underline">
                  Masuk dulu di sini
                </Link>{' '}
                untuk menjalankan pemindaian.
              </p>
            ) : !isApplicant ? (
              <p className="text-xs font-medium text-amber-700">
                Fitur Cek CV Mandiri khusus untuk akun Pelamar.{' '}
                <Link
                  to={isAdmin ? '/admin' : isCompany ? '/dashboard' : '/'}
                  className="font-semibold text-teal-800 underline"
                >
                  Kembali ke {isAdmin ? 'Panel Admin' : 'Dashboard HR'}
                </Link>
              </p>
            ) : (
              <span className="text-xs text-slate-500">Hasil analisis muncul dalam 3–8 detik.</span>
            )}
            <button
              type="submit"
              disabled={submitting || !isAuthenticated || !isApplicant}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80 disabled:opacity-50"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? 'Sedang Memindai CV...' : 'Pindai CV Sekarang'}
            </button>
          </div>
        </form>
        </Reveal>

        {result && (
          <Reveal animation="zoom-in" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
            <h2 className="mb-4 text-lg font-bold text-slate-800">Hasil Pemindaian CV Anda</h2>
            <AiResultCard application={result} showFeedback />
            <div className="mt-5 flex justify-end">
              <Link
                to="/jobs"
                className="rounded-lg bg-teal-800 px-5 py-2 text-xs font-medium text-white hover:bg-teal-800/80"
              >
                Lanjut Eksplor &amp; Lamar Lowongan
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  )
}