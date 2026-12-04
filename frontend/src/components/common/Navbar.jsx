import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Building2, LogOut, Menu, ShieldCheck, User, X } from 'lucide-react'
import apiClient, { getStorageUrl } from '@/services/apiClient'
import { useAuth } from '@/context/AuthContext'

export default function Navbar() {
  const { user, isAuthenticated, isCompany, isApplicant, isAdmin, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const { data: unreadData } = useQuery({
    queryKey: ['unread-messages', user?.id],
    queryFn: async () => {
      const res = await apiClient.get('/messages/unread-count')
      return res.data?.data ?? { total_unread: 0, by_application: {} }
    },
    enabled: Boolean(isAuthenticated && (isApplicant || isCompany)),
    refetchInterval: 8000,
  })

  const totalUnread = unreadData?.total_unread ?? 0
  const avatarUrl = getStorageUrl(user?.avatar)

  const handleLogout = async () => {
    await logout()
    setOpen(false)
    navigate('/')
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-teal-800' : 'text-slate-800 hover:text-teal-700'
    }`

  return (
    <header className="fixed start-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-[81rem] -translate-x-1/2 rounded-2xl border border-slate-100 bg-linear-to-t from-teal-100 via-transparent to-white px-5 py-3.5 shadow-xs backdrop-blur-md">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="dm-sans text-xl font-bold tracking-tight">
          <span className="text-teal-700">Karir</span>
          <span className="font-semibold text-slate-400">Lens</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <NavLink to="/" end className={linkClass}>
            Beranda
          </NavLink>
          <NavLink to="/jobs" className={linkClass}>
            Lowongan
          </NavLink>
          {!isCompany && !isAdmin && (
            <NavLink to="/cv-checker" className={linkClass}>
              Cek CV
            </NavLink>
          )}
          {isApplicant && (
            <>
              <NavLink to="/my-applications" className={linkClass}>
                <span className="inline-flex items-center gap-1.5">
                  Lamaran Saya
                  {totalUnread > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1.5 text-[10px] font-bold text-white">
                      {totalUnread > 99 ? '99+' : totalUnread}
                    </span>
                  )}
                </span>
              </NavLink>
              <NavLink to="/saved-jobs" className={linkClass}>
                Tersimpan
              </NavLink>
              <NavLink to="/profile" className={linkClass}>
                Profil
              </NavLink>
            </>
          )}
          {isCompany && (
            <NavLink to="/dashboard" className={linkClass}>
              <span className="inline-flex items-center gap-1.5">
                Dashboard HR
                {totalUnread > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1.5 text-[10px] font-bold text-white">
                    {totalUnread > 99 ? '99+' : totalUnread}
                  </span>
                )}
              </span>
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={linkClass}>
              Panel Admin
            </NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated ? (
            <>
              <Link
                to={isApplicant ? '/profile' : isCompany ? '/dashboard/profile' : '/admin'}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-teal-100/60"
              >
                {avatarUrl ? (
                  <img src={avatarUrl} alt={user?.name} className="h-5 w-5 rounded-full object-cover" />
                ) : isAdmin ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-teal-800" />
                ) : isCompany ? (
                  <Building2 className="h-3.5 w-3.5 text-teal-800" />
                ) : (
                  <User className="h-3.5 w-3.5 text-teal-800" />
                )}
                {user?.name}
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <LogOut className="h-3.5 w-3.5" /> Keluar
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 py-2 text-sm font-medium text-slate-700 transition hover:text-teal-800"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-teal-800/80"
              >
                Daftar
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-slate-700 hover:bg-teal-100 lg:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mt-3 border-t border-slate-100 pt-3 lg:hidden">
          <div className="flex flex-col gap-2.5">
            <Link to="/" onClick={() => setOpen(false)} className="text-sm font-medium text-slate-800">Beranda</Link>
            <Link to="/jobs" onClick={() => setOpen(false)} className="text-sm font-medium text-slate-800">Lowongan</Link>
            {!isCompany && !isAdmin && (
              <Link to="/cv-checker" onClick={() => setOpen(false)} className="text-sm font-medium text-slate-800">Cek CV</Link>
            )}
            {isApplicant && (
              <>
                <Link to="/my-applications" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 text-sm font-medium text-slate-800">
                  Lamaran Saya
                  {totalUnread > 0 && (
                    <span className="rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">{totalUnread}</span>
                  )}
                </Link>
                <Link to="/saved-jobs" onClick={() => setOpen(false)} className="text-sm font-medium text-slate-800">Tersimpan</Link>
                <Link to="/profile" onClick={() => setOpen(false)} className="text-sm font-medium text-slate-800">Profil Saya</Link>
              </>
            )}
            {isCompany && (
              <Link to="/dashboard" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 text-sm font-medium text-teal-800">
                Dashboard HR
                {totalUnread > 0 && (
                  <span className="rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">{totalUnread}</span>
                )}
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" onClick={() => setOpen(false)} className="text-sm font-medium text-teal-800">Panel Admin</Link>
            )}
            <div className="mt-2 flex gap-2 border-t border-slate-100 pt-3">
              {isAuthenticated ? (
                <button onClick={handleLogout} className="w-full rounded-lg border border-slate-200 bg-white py-2 text-sm font-medium text-slate-700">
                  Keluar ({user?.name})
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="flex-1 rounded-lg border-2 border-teal-800 py-2 text-center text-sm font-medium text-slate-800">Masuk</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="flex-1 rounded-lg bg-teal-800 py-2 text-center text-sm font-medium text-white">Daftar</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
