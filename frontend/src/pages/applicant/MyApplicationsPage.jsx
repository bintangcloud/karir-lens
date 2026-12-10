import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, MessageSquare } from 'lucide-react'
import { getStorageUrl } from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import StatusBadge from '@/components/common/StatusBadge'
import Pagination from '@/components/common/Pagination'
import ApplicationChatModal from '@/components/common/ApplicationChatModal'
import AiResultCard from '@/components/ai/AiResultCard'
import { useApplications } from '@/context/ApplicationContext'

const PER_PAGE = 5

export default function MyApplicationsPage() {
  const { applications, loading, fetchMyApplications, reanalyzeCv } = useApplications()
  const [chatApp, setChatApp] = useState(null)
  const [page, setPage] = useState(1)

  const lastPage = Math.max(1, Math.ceil(applications.length / PER_PAGE))
  const safePage = Math.min(page, lastPage)
  const paginatedApps = applications.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE)

  useEffect(() => {
    fetchMyApplications()
  }, [fetchMyApplications])

  return (
    <div className="mx-auto max-w-5xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <SeoHead title="Lamaran Saya" />

      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Lamaran Saya</h1>
          <p className="mt-1 text-sm text-slate-600">
            Pantau status lamaran, hasil kecocokan CV, dan pesan langsung dari tim rekrutmen.
          </p>
        </div>
        <Link
          to="/cv-checker"
          className="rounded-lg border-2 border-teal-800 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-teal-700 hover:text-white"
        >
          Cek CV Lainnya
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat riwayat lamaran..." />
      ) : applications.length === 0 ? (
        <EmptyState
          title="Belum ada lamaran dikirim"
          description="Mulai eksplor lowongan yang tersedia dan unggah CV PDF-mu."
          action={
            <Link to="/jobs" className="rounded-lg bg-teal-800 px-5 py-2.5 text-xs font-medium text-white">
              Eksplor Lowongan
            </Link>
          }
        />
      ) : (
        <>
          <div className="space-y-5">
            {paginatedApps.map((app) => {
            const unread = app.unread_messages_count ?? 0
            return (
              <div key={app.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-teal-800">{app.job?.company?.name}</p>
                    <Link
                      to={`/jobs/${app.job?.slug}`}
                      className="mt-0.5 block text-lg font-bold text-slate-800 hover:text-teal-800"
                    >
                      {app.job?.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Dikirim pada{' '}
                      {new Date(app.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={app.status} />
                    {app.cv_path && (
                      <a
                        href={getStorageUrl(app.cv_path)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        Lihat CV <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setChatApp(app)}
                      className="relative inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-teal-800/80"
                    >
                      <MessageSquare className="h-3.5 w-3.5" /> Chat HR
                      {unread > 0 && (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                          {unread}
                        </span>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <AiResultCard application={app} onReanalyze={reanalyzeCv} showFeedback />
                </div>
              </div>
            )
          })}
          </div>
          <Pagination
            currentPage={safePage}
            lastPage={lastPage}
            onPageChange={(nextPage) => {
              setPage(nextPage)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      )}

      {chatApp && (
        <ApplicationChatModal
          application={chatApp}
          onClose={() => {
            setChatApp(null)
            fetchMyApplications()
          }}
        />
      )}
    </div>
  )
}