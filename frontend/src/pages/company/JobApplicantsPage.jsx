import { useParams } from 'react-router-dom'
import SeoHead from '@/components/common/SeoHead'

// Jatah: Nabila (branch fe/nabila-company)
export default function JobApplicantsPage() {
  const { id } = useParams()
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <SeoHead title="Daftar Pelamar" />
      <h1 className="text-xl font-bold text-slate-900">Daftar Pelamar Lowongan #{id}</h1>
      <p className="mt-2 text-sm text-slate-500">Halaman ini dikerjakan oleh Nabila (branch <code>fe/nabila-company</code>).</p>
    </div>
  )
}
