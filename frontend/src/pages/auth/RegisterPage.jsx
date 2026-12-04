import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Briefcase, Building2, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import SeoHead from '@/components/common/SeoHead'
import { useAuth } from '@/context/AuthContext'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState('applicant')
  const [name, setName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setSubmitting(true)
    try {
      const user = await register({
        name,
        email,
        password,
        role,
        company_name: role === 'company' ? companyName : null,
      })
      navigate(user.role === 'company' ? '/dashboard' : '/jobs')
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {})
        toast.error('Periksa kembali data pendaftaran Anda.')
      } else {
        toast.error(err.response?.data?.message || 'Pendaftaran gagal. Periksa kembali data Anda.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = (field) =>
    `w-full rounded-lg border bg-white px-4 py-2.5 text-sm focus:outline-none ${
      errors[field] ? 'border-rose-500' : 'border-slate-200 focus:border-teal-800'
    }`

  return (
    <div className="grid min-h-screen grid-cols-1 bg-off-white lg:grid-cols-12">
      <SeoHead title="Daftar Akun" description="Buat akun pelamar atau perusahaan di KarirLens." />

      <div className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:col-span-6 lg:px-20">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="dm-sans text-xl font-bold tracking-tight">
            <span className="text-teal-700">Karir</span>
            <span className="font-semibold text-slate-400">Lens</span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-teal-700 hover:text-teal-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali
          </Link>
        </div>

        <div className="mx-auto my-8 w-full max-w-sm">
          <h1 className="text-3xl font-bold text-slate-800">Buat akun KarirLens</h1>
          <p className="mt-2 text-sm text-slate-600">Pilih peran yang sesuai dengan kebutuhan Anda.</p>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setRole('applicant')}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
                role === 'applicant'
                  ? 'border-teal-800 bg-teal-800 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Briefcase className="h-4 w-4" /> Pencari Kerja
            </button>
            <button
              type="button"
              onClick={() => setRole('company')}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
                role === 'company'
                  ? 'border-teal-800 bg-teal-800 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Building2 className="h-4 w-4" /> Perusahaan / HR
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap</label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  clearError('name')
                }}
                placeholder="Nama lengkap Anda"
                className={inputClass('name')}
              />
              {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name[0]}</p>}
            </div>

            {role === 'company' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Nama Perusahaan</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => {
                    setCompanyName(e.target.value)
                    clearError('company_name')
                  }}
                  placeholder="Contoh: Studio Raka Digital"
                  className={inputClass('company_name')}
                />
                {errors.company_name && (
                  <p className="mt-1 text-xs text-rose-600">{errors.company_name[0]}</p>
                )}
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  clearError('email')
                }}
                placeholder="nama@email.com"
                className={inputClass('email')}
              />
              {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email[0]}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Kata Sandi (min. 6 karakter)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  clearError('password')
                }}
                placeholder="••••••••"
                className={inputClass('password')}
              />
              {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password[0]}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80 disabled:opacity-50"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Buat Akun
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            Sudah memiliki akun?{' '}
            <Link to="/login" className="font-semibold text-teal-800 hover:underline">
              Masuk di sini
            </Link>
          </p>
        </div>

        <p className="text-xs text-slate-400">&copy; {new Date().getFullYear()} KarirLens</p>
      </div>

      <div className="hidden flex-col justify-center bg-linear-to-br from-teal-200 via-teal-400/60 to-teal-200 p-14 lg:col-span-6 lg:flex">
        <div className="mx-auto max-w-md rounded-2xl bg-white/70 p-8 shadow-lg ring-1 ring-white/50 backdrop-blur-xl">
          <span className="inline-block rounded-lg bg-teal-200 px-3 py-1 text-xs font-semibold text-teal-950">
            {role === 'company' ? 'Untuk Tim Rekrutmen' : 'Untuk Pencari Kerja'}
          </span>
          <h2 className="mt-4 text-2xl font-bold leading-snug text-slate-800">
            {role === 'company'
              ? 'Kelola lowongan dan kandidat dalam satu ruang kerja privat.'
              : 'Kirim lamaran lebih percaya diri dengan evaluasi CV otomatis.'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {role === 'company'
              ? 'Publikasikan lowongan, tinjau ringkasan kecocokan CV kandidat, dan hubungi pelamar langsung tanpa pindah platform.'
              : 'Cek kecocokan CV sebelum melamar, simpan posisi incaran, dan pantau progres setiap lamaranmu.'}
          </p>
        </div>
      </div>
    </div>
  )
}