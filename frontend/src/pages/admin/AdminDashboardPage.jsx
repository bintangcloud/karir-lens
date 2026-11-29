import { useEffect, useState } from 'react'
import {
  Briefcase,
  Building2,
  Check,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react'
import toast from 'react-hot-toast'
import apiClient from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import StatusBadge from '@/components/common/StatusBadge'
import { useCategories } from '@/context/CategoryContext'

const ROLE_LABELS = {
  admin: 'Admin',
  company: 'Perusahaan',
  applicant: 'Pelamar',
}

export default function AdminDashboardPage() {
  const { fetchCategories: refreshPublicCategories } = useCategories()
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)

  const [overview, setOverview] = useState(null)
  const [categories, setCategories] = useState([])
  const [users, setUsers] = useState([])
  const [companies, setCompanies] = useState([])
  const [jobs, setJobs] = useState([])

  // Category CRUD state
  const [newCatName, setNewCatName] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingName, setEditingName] = useState('')

  // User filters
  const [userSearch, setUserSearch] = useState('')
  const [userRoleFilter, setUserRoleFilter] = useState('')

  const loadAll = async () => {
    setLoading(true)
    try {
      const [ov, cats, us, comps, jbs] = await Promise.all([
        apiClient.get('/admin/overview'),
        apiClient.get('/admin/categories'),
        apiClient.get('/admin/users'),
        apiClient.get('/admin/companies'),
        apiClient.get('/admin/jobs'),
      ])
      setOverview(ov.data?.data ?? null)
      setCategories(cats.data?.data ?? [])
      setUsers(us.data?.data ?? [])
      setCompanies(comps.data?.data ?? [])
      setJobs(jbs.data?.data ?? [])
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memuat data admin.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAll()
  }, [])

  const handleAddCategory = async (e) => {
    e.preventDefault()
    if (!newCatName.trim()) return
    try {
      const res = await apiClient.post('/admin/categories', { name: newCatName.trim() })
      setCategories((prev) => [...prev, res.data.data].sort((a, b) => a.name.localeCompare(b.name)))
      setNewCatName('')
      toast.success('Kategori baru ditambahkan')
      refreshPublicCategories()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menambah kategori.')
    }
  }

  const handleSaveCategory = async (id) => {
    if (!editingName.trim()) return
    try {
      const res = await apiClient.put(`/admin/categories/${id}`, { name: editingName.trim() })
      setCategories((prev) =>
        prev.map((c) => (c.id === id ? res.data.data : c)).sort((a, b) => a.name.localeCompare(b.name))
      )
      setEditingId(null)
      setEditingName('')
      toast.success('Kategori diperbarui')
      refreshPublicCategories()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal memperbarui kategori.')
    }
  }

  const handleDeleteCategory = async (cat) => {
    if (!window.confirm(`Hapus kategori "${cat.name}"?`)) return
    try {
      await apiClient.delete(`/admin/categories/${cat.id}`)
      setCategories((prev) => prev.filter((c) => c.id !== cat.id))
      toast.success('Kategori dihapus')
      refreshPublicCategories()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Kategori gagal dihapus.')
    }
  }

  const handleToggleJob = async (jobId) => {
    try {
      const res = await apiClient.patch(`/admin/jobs/${jobId}/status`)
      setJobs((prev) => prev.map((j) => (j.id === jobId ? res.data.data : j)))
      toast.success(res.data?.message || 'Status lowongan diubah')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengubah status lowongan.')
    }
  }

  const filteredUsers = users.filter((u) => {
    const matchRole = !userRoleFilter || u.role === userRoleFilter
    const q = userSearch.trim().toLowerCase()
    const matchQuery = !q || u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
    return matchRole && matchQuery
  })

  if (loading) return <LoadingSpinner fullScreen label="Memuat panel admin..." />

  const tabs = [
    { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'categories', label: `Kategori (${categories.length})`, icon: FolderKanban },
    { id: 'users', label: `Pengguna (${users.length})`, icon: Users },
    { id: 'companies', label: `Perusahaan & Lowongan`, icon: Building2 },
  ]

  return (
    <div className="mx-auto max-w-[85rem] px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <SeoHead title="Panel Admin" />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-200 px-3 py-1 text-xs font-semibold text-teal-950">
            <ShieldCheck className="h-3.5 w-3.5" /> Administrator Platform
          </span>
          <h1 className="mt-2 text-3xl font-bold text-slate-800">Panel Admin KarirLens</h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola master kategori pekerjaan, pantau pengguna aktif, perusahaan, dan moderasi lowongan.
          </p>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-dashed border-slate-300 pb-4">
        {tabs.map((t) => {
          const Icon = t.icon
          const active = activeTab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'bg-teal-800 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-teal-100/60 hover:text-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-medium">Total Pengguna</span>
                <Users className="h-4 w-4 text-teal-800" />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-800 tabular-nums">{overview?.total_users ?? 0}</p>
              <p className="mt-1 text-xs text-slate-400">{overview?.total_applicants ?? 0} pelamar terdaftar</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-medium">Perusahaan Aktif</span>
                <Building2 className="h-4 w-4 text-teal-800" />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-800 tabular-nums">{overview?.total_companies ?? 0}</p>
              <p className="mt-1 text-xs text-slate-400">ruang rekrutmen terisolasi</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between text-slate-500">
                <span className="text-xs font-medium">Lowongan Aktif</span>
                <Briefcase className="h-4 w-4 text-teal-800" />
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-800 tabular-nums">{overview?.active_jobs ?? 0}</p>
              <p className="mt-1 text-xs text-slate-400">dari {overview?.total_jobs ?? 0} total lowongan</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-teal-100/70 p-5 shadow-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span className="text-xs font-medium">Total Lamaran &amp; Kategori</span>
                <FileText className="h-4 w-4 text-teal-800" />
              </div>
              <p className="mt-3 text-3xl font-bold text-teal-800 tabular-nums">{overview?.total_applications ?? 0}</p>
              <p className="mt-1 text-xs text-slate-500">{overview?.total_categories ?? 0} kategori pekerjaan aktif</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-sm font-bold text-slate-800">Pengguna Terbaru</h2>
              <div className="mt-4 divide-y divide-dashed divide-slate-200">
                {(overview?.recent_users || []).map((u) => (
                  <div key={u.id} className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </div>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {ROLE_LABELS[u.role] || u.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-sm font-bold text-slate-800">Lowongan Terbaru Lintas Perusahaan</h2>
              <div className="mt-4 divide-y divide-dashed divide-slate-200">
                {(overview?.recent_jobs || []).map((j) => (
                  <div key={j.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{j.title}</p>
                      <p className="text-xs text-slate-500">
                        {j.company?.name} &bull; {j.category?.name}
                      </p>
                    </div>
                    <StatusBadge status={j.status} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORIES CRUD */}
      {activeTab === 'categories' && (
        <div className="mt-6 space-y-5">
          <form
            onSubmit={handleAddCategory}
            className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row"
          >
            <input
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="Tambah kategori baru (contoh: Cybersecurity & Cloud)"
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800/80"
            >
              <Plus className="h-4 w-4" /> Tambah Kategori
            </button>
          </form>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                {editingId === cat.id ? (
                  <div className="flex flex-1 items-center gap-2">
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      className="w-full rounded-lg border border-teal-800 px-2.5 py-1.5 text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveCategory(cat.id)}
                      className="rounded-lg bg-teal-800 p-1.5 text-white"
                      title="Simpan"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-500"
                      title="Batal"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{cat.name}</p>
                      <p className="text-xs text-slate-400">{cat.jobs_count ?? 0} lowongan</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(cat.id)
                          setEditingName(cat.name)
                        }}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                        title="Edit"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat)}
                        className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                        title="Hapus"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: USERS DIRECTORY */}
      {activeTab === 'users' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Cari nama atau email pengguna..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-10 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
              />
            </div>
            <select
              value={userRoleFilter}
              onChange={(e) => setUserRoleFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            >
              <option value="">Semua Role</option>
              <option value="applicant">Pelamar</option>
              <option value="company">Perusahaan / HR</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Nama</th>
                  <th className="px-5 py-3.5">Email</th>
                  <th className="px-5 py-3.5">Peran</th>
                  <th className="px-5 py-3.5">Aktivitas</th>
                  <th className="px-5 py-3.5">Bergabung</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashed divide-slate-200">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-teal-100/20">
                    <td className="px-5 py-3.5 font-semibold text-slate-800">{u.name}</td>
                    <td className="px-5 py-3.5 text-slate-600">{u.email}</td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-lg bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-950">
                        {ROLE_LABELS[u.role] || u.role}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-600">
                      {u.role === 'company'
                        ? u.company?.name || 'Perusahaan'
                        : u.role === 'applicant'
                          ? `${u.applications_count ?? 0} lamaran dikirim`
                          : 'Pengelola Platform'}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-slate-400">
                      {new Date(u.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: COMPANIES & JOBS MODERATION */}
      {activeTab === 'companies' && (
        <div className="mt-6 space-y-6">
          <div>
            <h2 className="mb-3 text-lg font-bold text-slate-800">
              Perusahaan Terdaftar ({companies.length})
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {companies.map((c) => (
                <div key={c.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                  <p className="text-base font-bold text-slate-800">{c.name}</p>
                  <p className="text-xs text-slate-500">
                    {c.industry || 'Umum'} &bull; {c.location || 'Indonesia'}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    PIC: <span className="font-medium text-slate-700">{c.user?.name}</span> ({c.user?.email})
                  </p>
                  <div className="mt-3 flex gap-2 border-t border-dashed border-slate-200 pt-3 text-xs font-semibold">
                    <span className="rounded-lg bg-teal-100 px-2.5 py-1 text-teal-950">
                      {c.active_jobs_count ?? 0} Lowongan Aktif
                    </span>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600">
                      {c.jobs_count ?? 0} Total
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-lg font-bold text-slate-800">
              Moderasi Seluruh Lowongan ({jobs.length})
            </h2>
            <div className="space-y-2.5">
              {jobs.map((j) => (
                <div
                  key={j.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-800">{j.title}</span>
                      <StatusBadge status={j.status} />
                      <StatusBadge status={j.type} />
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {j.company?.name} &bull; {j.category?.name} &bull; {j.applications_count ?? 0} pelamar
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleJob(j.id)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      j.status === 'open'
                        ? 'border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                        : 'bg-teal-800 text-white hover:bg-teal-800/80'
                    }`}
                  >
                    {j.status === 'open' ? 'Tutup Lowongan' : 'Aktifkan Kembali'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
