import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Bookmark, Briefcase, Building2, FileText, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function Navbar() {
  const { user, isAuthenticated, isCompany, isApplicant, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    setOpen(false)
    navigate('/')
  }

  const navClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-blue-700' : 'text-slate-600 hover:text-blue-700'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="KarirLens" className="h-9 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" end className={navClass}>
            Beranda
          </NavLink>
          <NavLink to="/jobs" className={navClass}>
            Lowongan
          </NavLink>

          {isApplicant && (
            <>
              <NavLink to="/my-applications" className={navClass}>
                Lamaran Saya
              </NavLink>
              <NavLink to="/saved-jobs" className={navClass}>
                Tersimpan
              </NavLink>
            </>
          )}

          {isCompany && (
            <NavLink to="/dashboard" className={navClass}>
              Dashboard HR
            </NavLink>
          )}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {isCompany ? <Building2 className="h-3.5 w-3.5 text-blue-700" /> : <Briefcase className="h-3.5 w-3.5 text-blue-700" />}
                {user?.name}
              </span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <LogOut className="h-4 w-4" />
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
              >
                Daftar
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link to="/" onClick={() => setOpen(false)} className="text-sm font-medium text-slate-700">
              Beranda
            </Link>
            <Link to="/jobs" onClick={() => setOpen(false)} className="text-sm font-medium text-slate-700">
              Lowongan
            </Link>
            {isApplicant && (
              <>
                <Link to="/my-applications" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <FileText className="h-4 w-4" /> Lamaran Saya
                </Link>
                <Link to="/saved-jobs" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Bookmark className="h-4 w-4" /> Tersimpan
                </Link>
              </>
            )}
            {isCompany && (
              <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm font-medium text-blue-700">
                <Building2 className="h-4 w-4" /> Dashboard HR
              </Link>
            )}
            <div className="mt-2 flex gap-2 border-t border-slate-100 pt-3">
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
                >
                  Keluar ({user?.name})
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-semibold text-slate-700"
                  >
                    Masuk
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-lg bg-blue-700 px-4 py-2 text-center text-sm font-semibold text-white"
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
