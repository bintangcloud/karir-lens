import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown, FileCheck2, FileUp, Loader2, Search, Sparkles, X } from 'lucide-react'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import Reveal from '@/components/common/Reveal'
import AiResultCard from '@/components/ai/AiResultCard'
import JobCard from '@/components/jobs/JobCard'
import { useAuth } from '@/context/AuthContext'
import { useJobs } from '@/context/JobContext'
import { useApplications } from '@/context/ApplicationContext'

export default function CvCheckerPage() {
  const navigate = useNavigate()
  const { isAuthenticated, isApplicant, isCompany, isAdmin } = useAuth()
  const { jobs: contextJobs, updateFilter, resetFilters } = useJobs()
  const { previewCheckCv, submitting } = useApplications()
  const [searchParams] = useSearchParams()

  const [cvFile, setCvFile] = useState(null)
  const [jobId, setJobId] = useState(searchParams.get('job_id') || '')
  const [selectedJob, setSelectedJob] = useState(null)
  const [targetRole, setTargetRole] = useState('')
  const [result, setResult] = useState(null)

  const [jobSearch, setJobSearch] = useState('')
  const [jobOptions, setJobOptions] = useState([])
  const [loadingJobs, setLoadingJobs] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const dropdownRef = useRef(null)
  const searchInputRef = useRef(null)

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  useEffect(() => {
    if (dropdownOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 0)
    }
  }, [dropdownOpen])

  useEffect(() => {
    let active = true
    const timer = setTimeout(async () => {
      setLoadingJobs(true)
      try {
        const res = await apiClient.get('/jobs', {
          params: {
            search: jobSearch.trim() || undefined,
            per_page: 24,
          },
        })
        if (!active) return
        setJobOptions(res.data?.data?.data ?? [])
      } catch {
        if (!active) return
        setJobOptions(contextJobs)
      } finally {
        if (active) setLoadingJobs(false)
      }
    }, 250)

    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [jobSearch, contextJobs])

  useEffect(() => {
    if (!jobId) {
      setSelectedJob(null)
      return
    }
    const found =
      jobOptions.find((j) => String(j.id) === String(jobId)) ||
      contextJobs.find((j) => String(j.id) === String(jobId))
    if (found) setSelectedJob(found)
  }, [jobId, jobOptions, contextJobs])

  const handleSelectJob = (job) => {
    if (!job) {
      setJobId('')
      setSelectedJob(null)
    } else {
      setJobId(String(job.id))
      setSelectedJob(job)
    }
    setDropdownOpen(false)
  }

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

  const handleAutoFilter = ({ search = '', category = '' }) => {
    resetFilters()
    const params = new URLSearchParams()
    if (search) {
      updateFilter('search', search)
      params.set('search', search)
    }
    if (category) {
      updateFilter('category', String(category))
      params.set('category', String(category))
    }
    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ''}`)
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
            Unggah CV PDF-mu, pilih salah satu lowongan yang tersedia atau tulis target peranmu, lalu lihat keahlian yang cocok, saran perbaikan, dan rekomendasi lowongan secara otomatis.
          </p>
        </Reveal>

        <Reveal animation="fade-up" delay={120}>
          <form onSubmit={handleCheck} className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div ref={dropdownRef} className="relative">
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Bandingkan dengan Lowongan Aktif (Opsional)
                </label>

                <div className="relative flex items-center">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition focus:outline-none ${
                      dropdownOpen
                        ? 'border-teal-800 bg-white ring-2 ring-teal-800/15'
                        : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <span className={`truncate ${selectedJob ? 'font-medium text-slate-800' : 'text-slate-500'}`}>
                      {selectedJob
                        ? `${selectedJob.title} — ${selectedJob.company?.name || ''}`
                        : '-- Evaluasi Umum / Posisi Kustom --'}
                    </span>
                    <span className="flex shrink-0 items-center gap-1">
                      {jobId && (
                        <span
                          role="button"
                          tabIndex={0}
                          aria-label="Hapus pilihan lowongan"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleSelectJob(null)
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              e.stopPropagation()
                              handleSelectJob(null)
                            }
                          }}
                          className="rounded p-0.5 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                        >
                          <X className="h-3.5 w-3.5" />
                        </span>
                      )}
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>
                </div>

                {dropdownOpen && (
                  <div className="absolute z-30 mt-1.5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                    <div className="border-b border-slate-100 p-2">
                      <div className="relative flex items-center">
                        <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={jobSearch}
                          onChange={(e) => setJobSearch(e.target.value)}
                          placeholder="Cari posisi atau nama perusahaan..."
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-7 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-teal-800 focus:bg-white focus:outline-none"
                        />
                        {jobSearch && (
                          <button
                            type="button"
                            onClick={() => setJobSearch('')}
                            className="absolute right-2 text-slate-400 hover:text-slate-600"
                            aria-label="Bersihkan pencarian"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="max-h-60 overflow-y-auto p-1.5">
                      <button
                        type="button"
                        onClick={() => handleSelectJob(null)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition ${
                          !jobId
                            ? 'bg-teal-100/70 font-semibold text-teal-950'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span>-- Evaluasi Umum / Posisi Kustom --</span>
                        {!jobId && <Check className="h-3.5 w-3.5 shrink-0 text-teal-800" />}
                      </button>

                      {loadingJobs ? (
                        <div className="flex items-center justify-center gap-2 py-5 text-xs text-slate-500">
                          <Loader2 className="h-3.5 w-3.5 animate-spin text-teal-800" />
                          Mencari lowongan...
                        </div>
                      ) : jobOptions.length === 0 ? (
                        <p className="px-3 py-5 text-center text-xs text-slate-500">
                          Tidak ada lowongan cocok untuk &ldquo;{jobSearch}&rdquo;.
                        </p>
                      ) : (
                        jobOptions.map((j) => {
                          const isSelected = String(j.id) === String(jobId)
                          return (
                            <button
                              key={j.id}
                              type="button"
                              onClick={() => handleSelectJob(j)}
                              className={`mt-0.5 flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition ${
                                isSelected
                                  ? 'bg-teal-100/70 text-teal-950'
                                  : 'text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-slate-800">{j.title}</p>
                                <p className="truncate text-[11px] text-slate-500">
                                  {j.company?.name}
                                  {j.location ? ` • ${j.location}` : ''}
                                </p>
                              </div>
                              {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-teal-800" />}
                            </button>
                          )
                        })
                      )}
                    </div>
                  </div>
                )}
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
          <Reveal animation="zoom-in" className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
            <div>
              <h2 className="mb-4 text-lg font-bold text-slate-800">Hasil Pemindaian CV Anda</h2>
              <AiResultCard application={result} showFeedback />
            </div>

            <div className="border-t border-dashed border-slate-200 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="inline-flex items-center gap-1.5 text-base font-bold text-slate-800">
                    <Sparkles className="h-4 w-4 text-teal-800" />
                    Rekomendasi Lowongan Sesuai CV Anda
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Dipilih otomatis berdasarkan keahlian yang terdeteksi dari CV Anda.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleAutoFilter({
                      search: result.recommended_filters?.search || '',
                      category: result.recommended_filters?.category_id || '',
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-4 py-2 text-xs font-medium text-white transition hover:bg-teal-800/80"
                >
                  Filter Otomatis di Katalog <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {(result.recommended_keywords || []).length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">Filter cepat skill:</span>
                  {result.recommended_keywords.map((kw, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAutoFilter({ search: kw })}
                      className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-900 transition hover:bg-teal-800 hover:text-white"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              )}

              {(result.recommended_jobs || []).length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {result.recommended_jobs.map((recJob) => (
                    <JobCard key={recJob.id} job={recJob} />
                  ))}
                </div>
              ) : (
                <p className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500">
                  Belum ada lowongan aktif yang cocok secara langsung. Klik tombol{' '}
                  <strong>Filter Otomatis di Katalog</strong> untuk menjelajahi peluang lainnya.
                </p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </div>
  )
}