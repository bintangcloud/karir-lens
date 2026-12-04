import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import JobFilterBar from '@/components/jobs/JobFilterBar'
import JobCard from '@/components/jobs/JobCard'
import { useJobs } from '@/context/JobContext'

export default function JobsPage() {
  const { jobs, pagination, loading, isError, refetch, updateFilter, resetFilters } = useJobs()

  return (
    <div className="mx-auto max-w-[85rem] px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <SeoHead
        title="Eksplor Lowongan Kerja & Magang"
        description="Temukan berbagai posisi full-time, magang, part-time, dan remote dari perusahaan pilihan."
      />

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 sm:text-4xl">Eksplor Lowongan</h1>
        <p className="mt-1 text-sm text-slate-600">
          Menampilkan <span className="font-semibold text-slate-800">{pagination.total}</span> peluang aktif.
        </p>
      </div>

      <JobFilterBar />

      <div className="mt-8">
        {loading ? (
          <LoadingSpinner label="Mencari lowongan..." />
        ) : isError ? (
          <EmptyState
            title="Gagal memuat daftar lowongan"
            description="Pastikan server backend Laravel berjalan, lalu coba muat ulang."
            action={
              <button
                type="button"
                onClick={() => refetch()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-5 py-2 text-xs font-medium text-white hover:bg-teal-800/80"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Muat Ulang
              </button>
            }
          />
        ) : jobs.length === 0 ? (
          <EmptyState
            title="Lowongan tidak ditemukan"
            description="Coba ubah kata kunci pencarian atau hapus sebagian filter."
            action={
              <button
                onClick={resetFilters}
                className="rounded-lg bg-teal-800 px-5 py-2 text-xs font-medium text-white hover:bg-teal-800/80"
              >
                Tampilkan Semua Lowongan
              </button>
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {pagination.last_page > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <button
                  disabled={pagination.current_page <= 1}
                  onClick={() => updateFilter('page', pagination.current_page - 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" /> Sebelumnya
                </button>
                <span className="text-xs font-medium text-slate-500">
                  Halaman {pagination.current_page} dari {pagination.last_page}
                </span>
                <button
                  disabled={pagination.current_page >= pagination.last_page}
                  onClick={() => updateFilter('page', pagination.current_page + 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 disabled:opacity-40"
                >
                  Berikutnya <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
