import { useEffect, useState } from 'react'
import { Loader2, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { useCategories } from '@/context/CategoryContext'

export default function JobFormModal({ initialData, onClose, onSubmit }) {
  const { categories, fetchCategories } = useCategories()
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (categories.length === 0) {
      fetchCategories()
    }
  }, [categories.length])

  const [form, setForm] = useState({
    category_id: '',
    title: '',
    type: 'fulltime',
    location: '',
    salary_min: '',
    salary_max: '',
    description: '',
    requirements: '',
    status: 'open',
    deadline: '',
  })

  useEffect(() => {
    if (initialData) {
      setForm({
        category_id: initialData.category_id || '',
        title: initialData.title || '',
        type: initialData.type || 'fulltime',
        location: initialData.location || '',
        salary_min: initialData.salary_min || '',
        salary_max: initialData.salary_max || '',
        description: initialData.description || '',
        requirements: initialData.requirements || '',
        status: initialData.status || 'open',
        deadline: initialData.deadline || '',
      })
    } else if (categories.length > 0) {
      setForm((prev) => ({
        ...prev,
        category_id: prev.category_id || categories[0].id,
      }))
    }
  }, [initialData, categories])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      await onSubmit({
        ...form,
        salary_min: form.salary_min ? Number(form.salary_min) : null,
        salary_max: form.salary_max ? Number(form.salary_max) : null,
        deadline: form.deadline || null,
      })

      onClose()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan lowongan.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-xl font-bold text-slate-800">
            {initialData ? 'Edit Lowongan' : 'Publikasikan Lowongan Baru'}
          </h3>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Judul Posisi *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Kategori *
              </label>
              <select
                required
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              >
                <option value="">Pilih kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Tipe Kerja *
              </label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              >
                <option value="fulltime">Full-Time</option>
                <option value="internship">Magang</option>
                <option value="parttime">Part-Time</option>
                <option value="remote">Remote</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Lokasi *
              </label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Batas Lamaran
              </label>
              <input
                type="date"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Gaji Minimum (Rp)
              </label>
              <input
                type="number"
                value={form.salary_min}
                onChange={(e) => setForm({ ...form, salary_min: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Gaji Maksimum (Rp)
              </label>
              <input
                type="number"
                value={form.salary_max}
                onChange={(e) => setForm({ ...form, salary_max: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Deskripsi Pekerjaan *
            </label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Persyaratan &amp; Keahlian * (acuan penilaian kecocokan CV)
            </label>
            <textarea
              rows={3}
              required
              value={form.requirements}
              onChange={(e) => setForm({ ...form, requirements: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            />
          </div>

          {initialData && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Status Lowongan
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              >
                <option value="open">Aktif (Menerima Lamaran)</option>
                <option value="closed">Ditutup</option>
              </select>
            </div>
          )}

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-5 py-2 text-xs font-medium text-white hover:bg-teal-800/80 disabled:opacity-50"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {initialData ? 'Simpan Perubahan' : 'Publikasikan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}