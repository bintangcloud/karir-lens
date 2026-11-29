const STATUS_MAP = {
  pending: { label: 'Menunggu', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  reviewed: { label: 'Ditinjau', cls: 'bg-sky-50 text-sky-700 border-sky-200' },
  interview: { label: 'Wawancara', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  accepted: { label: 'Diterima', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  rejected: { label: 'Belum Cocok', cls: 'bg-rose-50 text-rose-700 border-rose-200' },
  open: { label: 'Aktif', cls: 'bg-teal-200 text-teal-950 border-teal-400' },
  closed: { label: 'Ditutup', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
  fulltime: { label: 'Full-Time', cls: 'bg-slate-100 text-slate-700 border-slate-200' },
  internship: { label: 'Magang', cls: 'bg-teal-100 text-teal-950 border-teal-300' },
  parttime: { label: 'Part-Time', cls: 'bg-sky-50 text-sky-800 border-sky-200' },
  remote: { label: 'Remote', cls: 'bg-teal-200 text-teal-950 border-teal-400' },
}

export default function StatusBadge({ status }) {
  const cfg = STATUS_MAP[status] || {
    label: status || '-',
    cls: 'bg-slate-100 text-slate-600 border-slate-200',
  }

  return (
    <span className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-medium ${cfg.cls}`}>
      {cfg.label}
    </span>
  )
}
