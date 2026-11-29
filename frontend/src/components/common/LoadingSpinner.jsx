import { Loader2 } from 'lucide-react'

export default function LoadingSpinner({ label = 'Memuat...', fullScreen = false }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2.5 text-slate-500 ${fullScreen ? 'min-h-[60vh]' : 'py-12'}`}>
      <Loader2 className="h-6 w-6 animate-spin text-teal-800" />
      <p className="text-xs font-medium">{label}</p>
    </div>
  )
}
