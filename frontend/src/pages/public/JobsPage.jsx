import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { RefreshCw } from 'lucide-react'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import Pagination from '@/components/common/Pagination'
import JobFilterBar from '@/components/jobs/JobFilterBar'
import JobCard from '@/components/jobs/JobCard'
import { useJobs } from '@/context/JobContext'

export default function JobsPage() {
  const { jobs, pagination, loading, isError, refetch, updateFilter, resetFilters } = useJobs()
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    const qSearch = searchParams.get('search')
    const qCategory = searchParams.get('category')
    if (qSearch !== null) updateFilter('search', qSearch)
    if (qCategory !== null) updateFilter('category', qCategory)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const handleResetAll = () => {
    resetFilters()
    if (searchParams.toString()) {
      setSearchParams({})
    }
  }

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
                type="button"
                onClick={handleResetAll}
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

            <Pagination
              currentPage={pagination.current_page}
              lastPage={pagination.last_page}
              onPageChange={(page) => {
                updateFilter('page', page)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          </>
        )}
      </div>
    </div>
  )
}
