import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, FileCheck2, Users } from 'lucide-react'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import StatusBadge from '@/components/common/StatusBadge'
import { useCompany } from '@/context/CompanyContext'

export default function DashboardOverview() {
  const { overview, loading, fetchOverview } = useCompany()

  useEffect(() => {
    fetchOverview()
  }, [fetchOverview])

  if (loading && !overview) return <LoadingSpinner label="Memuat ringkasan..." />

  return (
    <div className="space-y-6">
      <SeoHead title="Dashboard HR" />

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Ringkasan Rekrutmen
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pantau performa lowongan dan kandidat terbaru yang melamar ke tim Anda.
          </p>
        </div>
        <Link
          to="/dashboard/jobs"
          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800/80"
        >
          Kelola Lowongan <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Lowongan Aktif</span>
            <Briefcase className="h-4 w-4 text-teal-800" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800 tabular-nums">
            {overview?.active_jobs ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            dari {overview?.total_jobs ?? 0} total lowongan
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium">Total Pelamar</span>
            <Users className="h-4 w-4 text-teal-800" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800 tabular-nums">
            {overview?.total_applicants ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-400">kandidat masuk</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-teal-100/60 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs font-medium">Rata-rata Kecocokan CV</span>
            <FileCheck2 className="h-4 w-4 text-teal-800" />
          </div>
          <p className="mt-3 text-3xl font-bold text-teal-800 tabular-nums">
            {overview?.avg_ai_score ? `${overview.avg_ai_score}%` : '-'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            berdasarkan pemindaian otomatis
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-sm font-bold text-slate-800">Pelamar Terbaru</h2>
        {!overview?.recent_applications?.length ? (
          <p className="mt-4 text-xs text-slate-400">
            Belum ada pelamar masuk untuk lowongan perusahaan Anda.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-dashed divide-slate-200">
            {overview.recent_applications.map((app) => (
              <div
                key={app.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {app.user?.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    Melamar: {app.job?.title}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {app.ai_score !== null && app.ai_score !== undefined && (
                    <span className="rounded-lg bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-950 tabular-nums">
                      Skor {app.ai_score}%
                    </span>
                  )}
                  <StatusBadge status={app.status} />
                  <Link
                    to={`/dashboard/jobs/${app.job_id}/applicants`}
                    className="text-xs font-semibold text-teal-800 hover:underline"
                  >
                    Tinjau &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
