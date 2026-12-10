import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Plus, Trash2, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import EmptyState from '@/components/common/EmptyState'
import StatusBadge from '@/components/common/StatusBadge'
import Pagination from '@/components/common/Pagination'
import JobFormModal from '@/pages/company/JobFormModal'
import { useCompany } from '@/context/CompanyContext'

const PER_PAGE = 6

export default function ManageJobsPage() {
  const {
    companyJobs,
    loading,
    fetchCompanyJobs,
    createJob,
    updateJob,
    deleteJob,
  } = useCompany()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [page, setPage] = useState(1)

  const lastPage = Math.max(1, Math.ceil(companyJobs.length / PER_PAGE))
  const safePage = Math.min(page, lastPage)
  const paginatedJobs = companyJobs.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE)

  useEffect(() => {
    fetchCompanyJobs()
  }, [fetchCompanyJobs])

  const handleDelete = async (job) => {
    if (!window.confirm(`Hapus lowongan "${job.title}"?`)) return

    try {
      await deleteJob(job.id)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menghapus lowongan.')
    }
  }

  return (
    <div className="space-y-6">
      <SeoHead title="Kelola Lowongan" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
            Kelola Lowongan
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Buat, perbarui, dan pantau kandidat untuk setiap posisi di perusahaan Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingJob(null)
            setModalOpen(true)
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-teal-800/80"
        >
          <Plus className="h-4 w-4" />
          Buat Lowongan
        </button>
      </div>

      {loading ? (
        <LoadingSpinner label="Memuat lowongan perusahaan..." />
      ) : companyJobs.length === 0 ? (
        <EmptyState
          title="Belum ada lowongan dibuat"
          description="Publikasikan posisi pertama perusahaan Anda untuk mulai menerima pelamar."
        />
      ) : (
        <>
          <div className="space-y-3">
            {paginatedJobs.map((job) => (
            <div
              key={job.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-slate-800">
                    {job.title}
                  </h3>
                  <StatusBadge status={job.status} />
                  <StatusBadge status={job.type} />
                </div>

                <p className="mt-1 text-xs text-slate-500">
                  {job.category?.name} &bull; {job.location}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={`/dashboard/jobs/${job.id}/applicants`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-100 px-3.5 py-1.5 text-xs font-semibold text-teal-950 hover:bg-teal-200"
                >
                  <Users className="h-3.5 w-3.5" />
                  {job.applications_count ?? 0} Pelamar
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setEditingJob(job)
                    setModalOpen(true)
                  }}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                  title="Edit"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(job)}
                  className="rounded-lg border border-slate-200 p-2 text-rose-600 hover:bg-rose-50"
                  title="Hapus"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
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

      {modalOpen && (
        <JobFormModal
          initialData={editingJob}
          onClose={() => setModalOpen(false)}
          onSubmit={(payload) =>
            editingJob
              ? updateJob(editingJob.id, payload)
              : createJob(payload)
          }
        />
      )}
    </div>
  )
}