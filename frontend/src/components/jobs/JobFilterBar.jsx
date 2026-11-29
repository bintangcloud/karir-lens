import { RotateCcw, Search } from 'lucide-react'
import { useJobs } from '@/context/JobContext'
import { useCategories } from '@/context/CategoryContext'

export default function JobFilterBar() {
  const { filters, updateFilter, resetFilters } = useJobs()
  const { categories } = useCategories()

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="relative md:col-span-4">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            placeholder="Cari posisi, skill, atau perusahaan..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-10 text-sm text-slate-800 focus:border-teal-800 focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={filters.category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-800 focus:bg-white focus:outline-none md:col-span-3"
        >
          <option value="">Semua Kategori</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={filters.type}
          onChange={(e) => updateFilter('type', e.target.value)}
          className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-800 focus:bg-white focus:outline-none md:col-span-2"
        >
          <option value="">Semua Tipe</option>
          <option value="fulltime">Full-Time</option>
          <option value="internship">Magang</option>
          <option value="parttime">Part-Time</option>
          <option value="remote">Remote</option>
        </select>

        <input
          type="text"
          value={filters.location}
          onChange={(e) => updateFilter('location', e.target.value)}
          placeholder="Kota / Remote"
          className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-800 focus:bg-white focus:outline-none md:col-span-2"
        />

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 md:col-span-1"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>
    </div>
  )
}
