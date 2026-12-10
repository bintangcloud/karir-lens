import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark, Building2, MapPin } from 'lucide-react'
import { getStorageUrl } from '@/services/apiClient'
import { useAuth } from '@/context/AuthContext'
import { useSavedJobs } from '@/context/SavedJobContext'
import StatusBadge from '@/components/common/StatusBadge'

const formatSalary = (min, max) => {
  if (!min && !max) return 'Gaji kompetitif'
  const fmt = (n) => `Rp${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)} jt`
  if (min && max) return `${fmt(min)} – ${fmt(max)}`
  return min ? `Mulai ${fmt(min)}` : `Hingga ${fmt(max)}`
}

export default function JobCard({ job, linkState }) {
  const { isCompany, isAdmin } = useAuth()
  const { isJobSaved, toggleSaveJob } = useSavedJobs()
  const saved = isJobSaved(job.id)
  const logoUrl = getStorageUrl(job.company?.logo)

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-700 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={job.company?.name}
                className="h-11 w-11 rounded-lg border border-slate-200 object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-100 text-teal-800">
                <Building2 className="h-5 w-5" />
              </div>
            )}
            <div>
              <Link
                to={`/companies/${job.company?.slug}`}
                className="text-xs font-medium text-slate-500 transition hover:text-teal-800"
              >
                {job.company?.name}
              </Link>
              <Link to={`/jobs/${job.slug}`} state={linkState} className="block">
                <h3 className="mt-0.5 text-base font-semibold text-slate-800 transition group-hover:text-teal-800">
                  {job.title}
                </h3>
              </Link>
            </div>
          </div>

          {!isCompany && !isAdmin && (
            <button
              type="button"
              onClick={() => toggleSaveJob(job.id)}
              aria-label="Simpan lowongan"
              className={`rounded-lg p-2 transition ${
                saved ? 'bg-teal-100 text-teal-800' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {job.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StatusBadge status={job.type} />
          {job.category?.name && (
            <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              {job.category.name}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-dashed border-slate-200 pt-4">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-slate-800 tabular-nums">
            {formatSalary(job.salary_min, job.salary_max)}
          </p>
          <p className="flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            {job.location}
          </p>
        </div>

        <Link
          to={`/jobs/${job.slug}`}
          state={linkState}
          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 transition group-hover:translate-x-0.5"
        >
          Lihat Detail <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  )
}
