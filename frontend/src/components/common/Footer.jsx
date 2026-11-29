import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto bg-linear-to-t from-teal-200 via-transparent to-white pt-12 pb-10">
      <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8">
        <hr className="border-slate-200" />
        <div className="grid grid-cols-1 gap-8 py-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="dm-sans text-xl font-bold tracking-tight">
              <span className="text-teal-700">Karir</span>
              <span className="font-semibold text-slate-400">Lens</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Platform pencarian karir dan ruang rekrutmen modern untuk membantu kandidat menemukan peran yang tepat lebih cepat.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800">Kandidat</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/jobs" className="hover:text-teal-800">Eksplor Lowongan</Link></li>
              <li><Link to="/cv-checker" className="hover:text-teal-800">Cek Kecocokan CV</Link></li>
              <li><Link to="/register" className="hover:text-teal-800">Buat Akun Pelamar</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-800">Perusahaan</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/register" className="hover:text-teal-800">Pasang Lowongan</Link></li>
              <li><Link to="/dashboard" className="hover:text-teal-800">Dashboard HR</Link></li>
              <li><Link to="/login" className="hover:text-teal-800">Masuk Tim Rekrutmen</Link></li>
            </ul>
          </div>
        </div>
        <hr className="border-slate-200" />
        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} KarirLens. Seluruh hak cipta dilindungi.</span>
          <span>Dirancang untuk pengalaman rekrutmen yang lebih transparan.</span>
        </div>
      </div>
    </footer>
  )
}
