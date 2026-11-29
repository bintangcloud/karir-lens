import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Building2, Globe, MapPin } from 'lucide-react'
import apiClient, { getStorageUrl } from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import JobCard from '@/components/jobs/JobCard'

export default function CompanyDetailPage() {
  const { slug } = useParams()
  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const res = await apiClient.get(`/companies/${slug}`)
        setCompany(res.data?.data ?? null)
      } catch {
        setCompany(null)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [slug])

  if (loading) return <LoadingSpinner fullScreen label="Memuat profil perusahaan..." />
  if (!company) {
    return (
      <div className="mx-auto max-w-3xl px-4 pt-32 pb-16 text-center">
        <h1 className="text-3xl font-bold text-slate-800">Perusahaan tidak ditemukan</h1>
        <Link to="/jobs" className="mt-4 inline-block text-sm font-semibold text-teal-800 underline">
          Kembali ke lowongan
        </Link>
      </div>
    )
  }

  const logoUrl = getStorageUrl(company.logo)

  return (
    <div className="mx-auto max-w-[85rem] px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <SeoHead
        title={`${company.name} — Karir & Lowongan`}
        description={company.description || `Lihat peluang karir di ${company.name}.`}
        ogImage={logoUrl}
      />

      <div className="rounded-2xl border border-slate-200 bg-linear-to-br from-teal-100/60 via-white to-white p-8 shadow-xs">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {logoUrl ? (
            <img src={logoUrl} alt={company.name} className="h-20 w-20 rounded-xl border border-slate-200 object-cover" />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
              <Building2 className="h-9 w-9" />
            </div>
          )}
          <div>
            <p className="text-xs font-semibold text-teal-800">{company.industry || 'Perusahaan'}</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-800">{company.name}</h1>
            <div className="mt-2 flex flex-wrap gap-4 text-xs font-medium text-slate-500">
              {company.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {company.location}
                </span>
              )}
              {company.website && (
                <a href={company.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-teal-800 hover:underline">
                  <Globe className="h-3.5 w-3.5" /> {company.website}
                </a>
              )}
            </div>
          </div>
        </div>
        {company.description && (
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">{company.description}</p>
        )}
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold text-slate-800">Lowongan Aktif di {company.name}</h2>
        <div className="mt-6">
          {company.jobs?.length ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {company.jobs.map((job) => (
                <JobCard key={job.id} job={{ ...job, company }} />
              ))}
            </div>
          ) : (
            <EmptyState title="Belum ada lowongan aktif" description="Perusahaan ini belum membuka posisi baru saat ini." />
          )}
        </div>
      </div>
    </div>
  )
}
