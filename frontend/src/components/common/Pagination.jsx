import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ currentPage = 1, lastPage = 1, onPageChange }) {
  const safeLast = Math.max(1, lastPage || 1)
  const safeCurrent = Math.min(Math.max(1, currentPage || 1), safeLast)

  const pages = []
  for (let p = 1; p <= safeLast; p += 1) {
    pages.push(p)
  }

  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          disabled={safeCurrent <= 1}
          onClick={() => onPageChange(safeCurrent - 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Sebelumnya
        </button>

        <div className="flex items-center gap-1">
          {pages.map((p) => (
            <button
              key={p}
              type="button"
              disabled={p === safeCurrent}
              onClick={() => onPageChange(p)}
              className={`h-8 min-w-8 rounded-lg px-2.5 text-xs font-semibold transition ${
                p === safeCurrent
                  ? 'cursor-default bg-teal-800 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-teal-50 hover:text-teal-800'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={safeCurrent >= safeLast}
          onClick={() => onPageChange(safeCurrent + 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Berikutnya
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <p className="text-[11px] text-slate-400">
        Halaman {safeCurrent} dari {safeLast}
      </p>
    </div>
  )
}
