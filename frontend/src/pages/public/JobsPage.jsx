import SeoHead from '@/components/common/SeoHead'

// Jatah: Wira (branch fe/wira-public)
export default function JobsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SeoHead title="Katalog Lowongan" description="Cari lowongan kerja & magang sesuai keahlianmu." />
      <h1 className="text-2xl font-bold text-slate-900">Katalog Lowongan</h1>
      <p className="mt-2 text-sm text-slate-500">Halaman ini dikerjakan oleh Wira (branch <code>fe/wira-public</code>).</p>
    </div>
  )
}
