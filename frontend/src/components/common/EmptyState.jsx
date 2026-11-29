import { Inbox } from 'lucide-react'

export default function EmptyState({
  title = 'Belum ada data',
  description = 'Data yang Anda cari belum tersedia saat ini.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-400 bg-white px-6 py-12 text-center">
      <div className="mb-3 rounded-xl bg-teal-100 p-3 text-teal-800">
        <Inbox className="h-5 w-5" />
      </div>
      <h3 className="text-base font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-600">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
