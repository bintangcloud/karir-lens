import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="KarirLens" className="h-7 w-auto" />
          <span className="text-xs text-slate-500">
            Portal Karir Multi-Perusahaan + AI CV Screening
          </span>
        </div>
        <div className="flex items-center gap-5 text-xs font-medium text-slate-500">
          <Link to="/" className="hover:text-blue-700">
            Beranda
          </Link>
          <Link to="/jobs" className="hover:text-blue-700">
            Lowongan
          </Link>
          <span>&copy; {new Date().getFullYear()} KarirLens • UAS Teknologi Web</span>
        </div>
      </div>
    </footer>
  )
}
