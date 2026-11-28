import { Loader2 } from 'lucide-react'

export default function LoadingSpinner({ label = 'Memuat data...', fullScreen = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 text-slate-500 ${
        fullScreen ? 'min-h-[60vh]' : 'py-12'
      }`}
    >
      <Loader2 className="h-7 w-7 animate-spin text-blue-700" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}
