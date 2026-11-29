import { Link } from 'react-router-dom'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import JobCard from '@/components/jobs/JobCard'
import { useSavedJobs } from '@/context/SavedJobContext'

export default function SavedJobsPage() {
  const { savedJobs, loading } = useSavedJobs()

  return (
    <div className="mx-auto max-w-340 px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <SeoHead title="Lowongan Tersimpan" />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Lowongan Tersimpan</h1>
        <p className="mt-1 text-sm text-slate-600">Daftar posisi yang Anda tandai untuk dilamar nanti.</p>
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat lowongan tersimpan..." />
      ) : savedJobs.length === 0 ? (
        <EmptyState
          title="Belum ada lowongan tersimpan"
          description="Klik ikon bookmark pada lowongan yang menarik perhatian Anda."
          action={
            <Link to="/jobs" className="rounded-lg bg-teal-800 px-5 py-2.5 text-xs font-medium text-white">
              Cari Lowongan
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {savedJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  )
}