import { NavLink, Outlet } from 'react-router-dom'
import { Briefcase, Building2, LayoutDashboard } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function DashboardLayout() {
  const { user } = useAuth()

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-teal-800 text-white'
        : 'text-slate-600 hover:bg-teal-100/70 hover:text-slate-800'
    }`

  return (
    <div className="mx-auto grid max-w-[85rem] grid-cols-1 gap-6 px-4 pt-28 pb-16 sm:px-6 md:grid-cols-12 lg:px-8">
      <aside className="md:col-span-3">
        <div className="sticky top-28 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="mb-4 border-b border-dashed border-slate-300 pb-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Dashboard Perusahaan
            </p>
            <p className="mt-1 truncate text-sm font-bold text-slate-800">
              {user?.company?.name || user?.name}
            </p>
          </div>

          <nav className="flex flex-col gap-1.5">
            <NavLink to="/dashboard" end className={linkClass}>
              <LayoutDashboard className="h-4 w-4" /> Ringkasan
            </NavLink>

            <NavLink to="/dashboard/jobs" className={linkClass}>
              <Briefcase className="h-4 w-4" /> Kelola Lowongan
            </NavLink>

            <NavLink to="/dashboard/profile" className={linkClass}>
              <Building2 className="h-4 w-4" /> Profil &amp; Logo
            </NavLink>
          </nav>
        </div>
      </aside>

      <section className="md:col-span-9">
        <Outlet />
      </section>
    </div>
  )
}
