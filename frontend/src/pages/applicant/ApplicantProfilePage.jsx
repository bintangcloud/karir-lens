import { useEffect, useState } from 'react'
import { Loader2, Upload, User } from 'lucide-react'
import toast from 'react-hot-toast'
import { getStorageUrl } from '@/services/apiClient'
import SeoHead from '@/components/common/SeoHead'
import LoadingSpinner from '@/components/common/LoadingSpinner'
import { useApplicantProfile } from '@/context/ApplicantProfileContext'

export default function ApplicantProfilePage() {
  const { profileData, loading, saving, fetchApplicantProfile, updateApplicantProfile } =
    useApplicantProfile()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: '',
    headline: '',
    education: '',
    skills: '',
    bio: '',
    linkedin_url: '',
    portfolio_url: '',
  })
  const [avatarFile, setAvatarFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchApplicantProfile()
  }, [fetchApplicantProfile])

  useEffect(() => {
    if (profileData) {
      const detail = profileData.applicant_profile || {}
      setForm({
        name: profileData.name || '',
        phone: detail.phone || '',
        location: detail.location || '',
        headline: detail.headline || '',
        education: detail.education || '',
        skills: detail.skills || '',
        bio: detail.bio || '',
        linkedin_url: detail.linkedin_url || '',
        portfolio_url: detail.portfolio_url || '',
      })
      setPreview(getStorageUrl(profileData.avatar))
    }
  }, [profileData])

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Ukuran foto profil maksimal 2 MB.')
      return
    }
    setAvatarFile(file)
    setPreview(URL.createObjectURL(file))
    if (errors.avatar) setErrors((prev) => ({ ...prev, avatar: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => {
      if (v !== null && v !== undefined) fd.append(k, v)
    })
    if (avatarFile) fd.append('avatar', avatarFile)

    try {
      await updateApplicantProfile(fd)
      setAvatarFile(null)
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {})
        toast.error('Periksa kembali data profil yang dimasukkan.')
      } else {
        toast.error(err.response?.data?.message || 'Gagal menyimpan profil.')
      }
    }
  }

  const inputClass = (field) =>
    `w-full rounded-lg border bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none ${
      errors[field] ? 'border-rose-500' : 'border-slate-200 focus:border-teal-800'
    }`

  if (loading && !profileData) {
    return <LoadingSpinner fullScreen label="Memuat profil pelamar..." />
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <SeoHead title="Profil Pelamar" />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">Identitas &amp; Profil Pelamar</h1>
        <p className="mt-1 text-sm text-slate-600">
          Lengkapi foto profil dan informasi dirimu agar tim HR lebih cepat mengenal kualifikasimu.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Foto Profil */}
          <div className="flex flex-wrap items-center gap-5 border-b border-dashed border-slate-200 pb-5">
            {preview ? (
              <img
                src={preview}
                alt="Foto Profil"
                className="h-20 w-20 rounded-full border-2 border-teal-200 object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                <User className="h-8 w-8" />
              </div>
            )}

            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-teal-800 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-teal-700 hover:text-white">
                <Upload className="h-3.5 w-3.5" />
                Ganti Foto Profil
                <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
              </label>
              <p className="mt-1.5 text-[11px] text-slate-400">JPG, PNG, atau WebP maksimal 2 MB.</p>
              {errors.avatar && <p className="mt-1 text-xs text-rose-600">{errors.avatar[0]}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={inputClass('name')}
              />
              {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name[0]}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Headline / Posisi Incaran</label>
              <input
                type="text"
                value={form.headline}
                onChange={(e) => handleChange('headline', e.target.value)}
                placeholder="Contoh: Frontend React Developer / Fresh Graduate IT"
                className={inputClass('headline')}
              />
              {errors.headline && <p className="mt-1 text-xs text-rose-600">{errors.headline[0]}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Nomor WhatsApp / HP</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="Contoh: 081234567890"
                className={inputClass('phone')}
              />
              {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone[0]}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Domisili / Kota</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder="Contoh: Denpasar, Bali"
                className={inputClass('location')}
              />
              {errors.location && <p className="mt-1 text-xs text-rose-600">{errors.location[0]}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Pendidikan Terakhir</label>
              <input
                type="text"
                value={form.education}
                onChange={(e) => handleChange('education', e.target.value)}
                placeholder="Contoh: S1 Ilmu Komputer — Undiksha"
                className={inputClass('education')}
              />
              {errors.education && <p className="mt-1 text-xs text-rose-600">{errors.education[0]}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Keahlian Utama (pisahkan koma)</label>
              <input
                type="text"
                value={form.skills}
                onChange={(e) => handleChange('skills', e.target.value)}
                placeholder="React.js, Laravel, Tailwind CSS, MySQL"
                className={inputClass('skills')}
              />
              {errors.skills && <p className="mt-1 text-xs text-rose-600">{errors.skills[0]}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Tautan LinkedIn</label>
              <input
                type="url"
                value={form.linkedin_url}
                onChange={(e) => handleChange('linkedin_url', e.target.value)}
                placeholder="https://linkedin.com/in/username"
                className={inputClass('linkedin_url')}
              />
              {errors.linkedin_url && <p className="mt-1 text-xs text-rose-600">{errors.linkedin_url[0]}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Tautan Portofolio / GitHub</label>
              <input
                type="url"
                value={form.portfolio_url}
                onChange={(e) => handleChange('portfolio_url', e.target.value)}
                placeholder="https://github.com/username"
                className={inputClass('portfolio_url')}
              />
              {errors.portfolio_url && <p className="mt-1 text-xs text-rose-600">{errors.portfolio_url[0]}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Ringkasan Diri (Bio Singkat)</label>
            <textarea
              rows={4}
              value={form.bio}
              onChange={(e) => handleChange('bio', e.target.value)}
              placeholder="Ceritakan pengalaman proyek, minat karir, atau keunggulanmu secara ringkas..."
              className={inputClass('bio')}
            />
            {errors.bio && <p className="mt-1 text-xs text-rose-600">{errors.bio[0]}</p>}
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80 disabled:opacity-50"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Simpan Profil
          </button>
        </form>
      </div>
    </div>
  )
}