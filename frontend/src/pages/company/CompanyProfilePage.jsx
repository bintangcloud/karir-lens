import { useEffect, useState } from 'react'
import { Building2, Loader2, Upload } from 'lucide-react'
import toast from 'react-hot-toast'
import { getStorageUrl } from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useCompany } from '@/context/CompanyContext'
import { useAuth } from '@/context/AuthContext'

export default function CompanyProfilePage() {
  const { profile, loading, fetchProfile, updateProfile } = useCompany()
  const { refreshUser } = useAuth()
  const [form, setForm] = useState({
    name: '',
    industry: '',
    location: '',
    website: '',
    description: '',
  })
  const [logoFile, setLogoFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || '',
        industry: profile.industry || '',
        location: profile.location || '',
        website: profile.website || '',
        description: profile.description || '',
      })
      setPreview(getStorageUrl(profile.logo))
    }
  }, [profile])

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Ukuran logo maksimal 2 MB.')
      return
    }

    setLogoFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      const fd = new FormData()

      Object.entries(form).forEach(([k, v]) => {
        if (v !== null && v !== undefined) fd.append(k, v)
      })

      if (logoFile) fd.append('logo', logoFile)

      await updateProfile(fd)
      await refreshUser()
      setLogoFile(null)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan profil.')
    } finally {
      setSaving(false)
    }
  }

  if (loading && !profile) {
    return <LoadingSpinner label="Memuat profil perusahaan..." />
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <SeoHead title="Profil Perusahaan" />

      <h1 className="text-2xl font-bold text-slate-800">
        Profil &amp; Logo Perusahaan
      </h1>

      <p className="mt-1 text-sm text-slate-600">
        Informasi ini ditampilkan secara publik pada halaman profil perusahaan
        dan setiap lowongan Anda.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="flex items-center gap-5">
          {preview ? (
            <img
              src={preview}
              alt="Logo"
              className="h-20 w-20 rounded-xl border border-slate-200 object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
              <Building2 className="h-8 w-8" />
            </div>
          )}

          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-teal-800 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-teal-700 hover:text-white">
              <Upload className="h-3.5 w-3.5" />
              Ganti Logo
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoChange}
                className="hidden"
              />
            </label>

            <p className="mt-1.5 text-[11px] text-slate-400">
              JPG, PNG, atau WebP maksimal 2 MB.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Nama Perusahaan *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Industri
            </label>
            <input
              type="text"
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Lokasi Kantor
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Website
            </label>
            <input
              type="url"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Tentang Perusahaan
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80 disabled:opacity-50"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          Simpan Perubahan
        </button>
      </form>
    </div>
  )
}