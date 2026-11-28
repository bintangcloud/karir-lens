import { NavLink, Outlet } from 'react-router-dom'
import { Briefcase, Building2, LayoutDashboard } from 'lucide-react'

// Jatah: Nabila (branch fe/nabila-company)
export default function DashboardLayout() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
    }`

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 md:grid-cols-12 lg:px-8">
      <aside className="md:col-span-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="mb-3 px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Dashboard Perusahaan
          </p>
          <nav className="flex flex-col gap-1">
            <NavLink to="/dashboard" end className={linkClass}>
              <LayoutDashboard className="h-4 w-4" /> Overview
            </NavLink>
            <NavLink to="/dashboard/jobs" className={linkClass}>
              <Briefcase className="h-4 w-4" /> Kelola Lowongan
            </NavLink>
            <NavLink to="/dashboard/profile" className={linkClass}>
              <Building2 className="h-4 w-4" /> Profil Perusahaan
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
