import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import SeoHead from '@/components/common/SeoHead'
import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setSubmitting(true)
    try {
      const user = await login({ email, password })
      navigate(user.role === 'admin' ? '/admin' : user.role === 'company' ? '/dashboard' : '/jobs')
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {})
        toast.error('Periksa kembali format email dan kata sandi.')
      } else {
        toast.error(err.response?.data?.message || 'Email atau kata sandi salah.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-off-white lg:grid-cols-12">
      <SeoHead title="Masuk" description="Masuk ke akun KarirLens Anda." />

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

        <div className="mx-auto my-10 w-full max-w-sm">
          <h1 className="text-3xl font-bold text-slate-800">Selamat datang kembali</h1>
          <p className="mt-2 text-sm text-slate-600">
            Masuk untuk memantau lamaran, cek CV, atau mengelola rekrutmen tim Anda.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Alamat Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                }}
                placeholder="nama@email.com"
                className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-800 focus:outline-none ${
                  errors.email ? 'border-rose-500' : 'border-slate-200 focus:border-teal-800'
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email[0]}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Kata Sandi</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
                  }}
                  placeholder="••••••••"
                  className={`w-full rounded-lg border bg-white py-2.5 pr-11 pl-4 text-sm text-slate-800 focus:outline-none ${
                    errors.password ? 'border-rose-500' : 'border-slate-200 focus:border-teal-800'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password[0]}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-800 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800/80 disabled:opacity-50"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Masuk
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Belum punya akun?{' '}
            <Link to="/register" className="font-semibold text-teal-800 hover:underline">
              Daftar sekarang
            </Link>
          </p>
        </div>

        <p className="text-xs text-slate-400">&copy; {new Date().getFullYear()} KarirLens</p>
      </div>

      <div className="hidden flex-col justify-between bg-linear-to-br from-teal-200 via-teal-400/60 to-teal-200 p-12 lg:col-span-6 lg:flex">
        <div className="flex justify-end">
          <span className="rounded-lg bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-700 backdrop-blur-md">
            Rekrutmen Lebih Cepat &amp; Terukur
          </span>
        </div>

        <div className="mx-auto max-w-md space-y-5">
          <div className="rounded-2xl bg-white/70 p-6 shadow-lg ring-1 ring-white/50 backdrop-blur-xl">
            <p className="text-xs font-semibold text-teal-800">Testimoni Tim Rekrutmen</p>
            <p className="mt-3 text-lg font-medium leading-relaxed text-slate-800">
              &ldquo;Kami memangkas waktu penyaringan ratusan CV hingga setengahnya, dan langsung berbincang dengan kandidat terbaik di hari yang sama.&rdquo;
            </p>
            <div className="mt-4 border-t border-dashed border-slate-300 pt-3">
              <p className="text-sm font-bold text-slate-800">Dina Kartika</p>
              <p className="text-xs text-slate-600">Head of People, Nusantara Fintech</p>
            </div>
          </div>
        </div>

        <div className="h-4" />
      </div>
    </div>
  )
}