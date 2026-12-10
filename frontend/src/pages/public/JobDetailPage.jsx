import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Bookmark, Building2, Calendar, FileCheck2, MapPin, Send, Wallet } from 'lucide-react'
import toast from 'react-hot-toast'
import apiClient, { getStorageUrl } from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import StatusBadge from '@/components/common/StatusBadge'
import ApplyJobModal from '@/pages/applicant/ApplyJobModal'
import { useAuth } from '@/context/AuthContext'
import { useSavedJobs } from '@/context/SavedJobContext'

const formatRupiah = (n) => (n ? `Rp${Number(n).toLocaleString('id-ID')}` : null)

export default function JobDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const fromCvChecker = location.state?.from === '/cv-checker'
  const { user, isAuthenticated, isApplicant, isCompany, isAdmin } = useAuth()
  const { isJobSaved, toggleSaveJob } = useSavedJobs()

  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showApply, setShowApply] = useState(false)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const res = await apiClient.get(`/jobs/${slug}`)
        setJob(res.data?.data ?? null)
      } catch {
        setJob(null)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [slug])

  if (loading) return <LoadingSpinner fullScreen label="Memuat detail lowongan..." />

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 pt-32 pb-16 text-center">
        <h1 className="text-3xl font-bold text-slate-800">Lowongan tidak ditemukan</h1>
        <Link to="/jobs" className="mt-4 inline-block text-sm font-semibold text-teal-800 underline">
          Kembali ke daftar lowongan
        </Link>
      </div>
    )
  }

  const saved = isJobSaved(job.id)
  const logoUrl = getStorageUrl(job.company?.logo)

  const handleOpenApply = () => {
    if (!isAuthenticated) {
      toast.error('Silakan masuk terlebih dahulu untuk melamar.')
      navigate('/login')
      return
    }
    if (!isApplicant) {
      toast.error('Gunakan akun pelamar untuk mengirim lamaran.')
      return
    }
    setShowApply(true)
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <SeoHead
        title={`${job.title} di ${job.company?.name}`}
        description={job.description?.slice(0, 155)}
        ogImage={logoUrl}
      />

      <Link
        to={fromCvChecker ? '/cv-checker' : '/jobs'}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-teal-800"
      >
        <ArrowLeft className="h-3.5 w-3.5" />{' '}
        {fromCvChecker ? 'Kembali ke Hasil Cek CV' : 'Kembali ke Lowongan'}
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {logoUrl ? (
                  <img src={logoUrl} alt={job.company?.name} className="h-14 w-14 rounded-xl border border-slate-200 object-cover" />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                    <Building2 className="h-6 w-6" />
                  </div>
                )}
                <div>
                  <Link to={`/companies/${job.company?.slug}`} className="text-sm font-semibold text-teal-800 hover:underline">
                    {job.company?.name}
                  </Link>
                  <h1 className="mt-0.5 text-2xl font-bold text-slate-800 sm:text-3xl">{job.title}</h1>
                </div>
              </div>
              <StatusBadge status={job.status} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-y border-dashed border-slate-300 py-4 text-xs font-medium text-slate-600">
              <StatusBadge status={job.type} />
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-slate-400" /> {job.location}
              </span>
              {(job.salary_min || job.salary_max) && (
                <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                  <Wallet className="h-3.5 w-3.5 text-slate-400" />
                  {formatRupiah(job.salary_min)} – {formatRupiah(job.salary_max)}
                </span>
              )}
              {job.deadline && (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" /> Batas: {job.deadline}
                </span>
              )}
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h2 className="text-sm font-semibold text-slate-800">Deskripsi Pekerjaan</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {job.description}
                </p>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-800">Kualifikasi &amp; Persyaratan</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {job.requirements}
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            {isCompany ? (
              <>
                <h3 className="text-base font-semibold text-slate-800">
                  {job.company?.id === user?.company?.id
                    ? 'Lowongan Perusahaan Anda'
                    : 'Mode Akun Perusahaan / HR'}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {job.company?.id === user?.company?.id
                    ? 'Anda dapat langsung meninjau daftar pelamar atau memperbarui detail posisi ini dari Dashboard HR.'
                    : 'Akun Perusahaan/HR tidak dapat melamar atau menyimpan lowongan. Gunakan akun Pelamar jika ingin melamar pekerjaan.'}
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  {job.company?.id === user?.company?.id ? (
                    <>
                      <Link
                        to={`/dashboard/jobs/${job.id}/applicants`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80"
                      >
                        Tinjau Pelamar Lowongan Ini
                      </Link>
                      <Link
                        to="/dashboard/jobs"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                      >
                        Kelola Lowongan
                      </Link>
                    </>
                  ) : (
                    <Link
                      to="/dashboard"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80"
                    >
                      Kembali ke Dashboard HR
                    </Link>
                  )}
                </div>
              </>
            ) : isAdmin ? (
              <>
                <h3 className="text-base font-semibold text-slate-800">Mode Super Admin</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Akun Super Admin hanya bertugas memantau dan memoderasi lowongan, tidak dapat melamar pekerjaan.
                </p>
                <div className="mt-5">
                  <Link
                    to="/admin"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80"
                  >
                    Buka Panel Admin
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-base font-semibold text-slate-800">Tertarik dengan posisi ini?</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Anda dapat langsung melamar dengan CV PDF atau mengecek kecocokan CV terlebih dahulu sebelum mengirim.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <button
                    type="button"
                    disabled={job.status !== 'open'}
                    onClick={handleOpenApply}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80 disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                    {job.status === 'open' ? 'Lamar Sekarang' : 'Lowongan Ditutup'}
                  </button>
                  <Link
                    to={`/cv-checker?job_id=${job.id}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-teal-800 px-5 py-2 text-sm font-medium text-slate-800 transition hover:bg-teal-700 hover:text-white"
                  >
                    <FileCheck2 className="h-4 w-4" /> Cek Kecocokan CV Dulu
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSaveJob(job.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  >
                    <Bookmark className={`h-4 w-4 ${saved ? 'fill-teal-800 text-teal-800' : ''}`} />
                    {saved ? 'Tersimpan' : 'Simpan Lowongan'}
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="rounded-xl bg-teal-200/70 p-6">
            <p className="text-xs font-semibold text-teal-950">Tentang Perusahaan</p>
            <h4 className="mt-1 text-base font-bold text-slate-800">{job.company?.name}</h4>
            <p className="mt-0.5 text-xs text-slate-600">{job.company?.industry || 'Perusahaan'}</p>
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-700">
              {job.company?.description || 'Lihat profil perusahaan untuk informasi lengkap dan lowongan lainnya.'}
            </p>
            <Link to={`/companies/${job.company?.slug}`} className="mt-4 inline-block text-xs font-semibold text-teal-800 hover:underline">
              Lihat Profil Perusahaan &rarr;
            </Link>
          </div>
        </aside>
      </div>

      {showApply && (
        <ApplyJobModal
          job={job}
          onClose={() => setShowApply(false)}
          onSuccess={() => {
            setShowApply(false)
            navigate('/my-applications')
          }}
        />
      )}
    </div>
  )
}
