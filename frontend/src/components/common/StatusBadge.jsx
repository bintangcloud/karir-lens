const STATUS_MAP = {
  pending: { label: 'Menunggu', className: 'bg-amber-100 text-amber-800' },
  reviewed: { label: 'Ditinjau', className: 'bg-sky-100 text-sky-800' },
  interview: { label: 'Interview', className: 'bg-indigo-100 text-indigo-800' },
  accepted: { label: 'Diterima', className: 'bg-emerald-100 text-emerald-800' },
  rejected: { label: 'Ditolak', className: 'bg-rose-100 text-rose-800' },
  open: { label: 'Dibuka', className: 'bg-emerald-100 text-emerald-800' },
  closed: { label: 'Ditutup', className: 'bg-slate-200 text-slate-700' },
  fulltime: { label: 'Full-Time', className: 'bg-blue-100 text-blue-800' },
  internship: { label: 'Magang', className: 'bg-purple-100 text-purple-800' },
  parttime: { label: 'Part-Time', className: 'bg-teal-100 text-teal-800' },
  remote: { label: 'Remote', className: 'bg-cyan-100 text-cyan-800' },
}

export default function StatusBadge({ status }) {
  const cfg = STATUS_MAP[status] || {
    label: status || '-',
    className: 'bg-slate-100 text-slate-700',
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cfg.className}`}
    >
      {cfg.label}
    </span>
  )
}
