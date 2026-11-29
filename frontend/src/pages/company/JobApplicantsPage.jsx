import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, MessageSquare } from 'lucide-react'
import toast from 'react-hot-toast'
import apiClient, { getStorageUrl } from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import StatusBadge from '@/components/common/StatusBadge'
import ApplicationChatModal from '@/components/common/ApplicationChatModal'
import AiResultCard from '@/components/ai/AiResultCard'

export default function JobApplicantsPage() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [chatApp, setChatApp] = useState(null)

  const loadApplicants = async () => {
    setLoading(true)
    try {
      const res = await apiClient.get(`/company/jobs/${id}/applications`)
      setJob(res.data?.data?.job ?? null)
      setApplications(res.data?.data?.applications ?? [])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Anda tidak memiliki akses ke daftar pelamar ini.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadApplicants()
  }, [id])

  const handleStatusChange = async (appId, status) => {
    try {
      const res = await apiClient.patch(`/company/applications/${appId}/status`, { status })
      const updated = res.data?.data
      setApplications((prev) => prev.map((a) => (a.id === appId ? updated : a)))
      toast.success('Status kandidat diperbarui')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memperbarui status.')
    }
  }

  const handleReanalyze = async (appId) => {
    const tid = toast.loading('Menganalisis CV kandidat...')
    try {
      const res = await apiClient.post(`/applications/${appId}/ai-analyze`)
      const updated = res.data?.data
      setApplications((prev) => prev.map((a) => (a.id === appId ? updated : a)))
      toast.success('Analisis CV selesai', { id: tid })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menganalisis CV.', { id: tid })
    }
  }

  if (loading) return <LoadingSpinner label="Memuat daftar pelamar..." />

  return (
    <div className="space-y-6">
      <SeoHead title={`Pelamar: ${job?.title || 'Lowongan'}`} />

      <div>
        <Link to="/dashboard/jobs" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-teal-800">
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Kelola Lowongan
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
          Pelamar — {job?.title || `#${id}`}
        </h1>
        <p className="mt-1 text-sm text-slate-600">Diurutkan otomatis dari tingkat kecocokan CV tertinggi.</p>
      </div>

      {applications.length === 0 ? (
        <EmptyState title="Belum ada pelamar" description="Kandidat yang melamar pada posisi ini akan muncul di sini." />
      ) : (
        <div className="space-y-5">
          {applications.map((app) => (
            <div key={app.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-slate-800">{app.user?.name}</h3>
                  <p className="text-xs text-slate-500">{app.user?.email}</p>
                  {app.cover_letter && (
                    <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600">
                      &ldquo;{app.cover_letter}&rdquo;
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={app.status} />
                  <select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-800 focus:outline-none"
                  >
                    <option value="pending">Menunggu</option>
                    <option value="reviewed">Ditinjau</option>
                    <option value="interview">Wawancara</option>
                    <option value="accepted">Diterima</option>
                    <option value="rejected">Belum Cocok</option>
                  </select>

                  {app.cv_path && (
                    <a
                      href={getStorageUrl(app.cv_path)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      CV PDF <ExternalLink className="h-3 w-3" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setChatApp(app)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-teal-800/80"
                  >
                    <MessageSquare className="h-3.5 w-3.5" /> Chat Kandidat
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <AiResultCard application={app} onReanalyze={handleReanalyze} showFeedback={false} />
              </div>
            </div>
          ))}
        </div>
      )}

      {chatApp && <ApplicationChatModal application={chatApp} onClose={() => setChatApp(null)} />}
    </div>
  )
}