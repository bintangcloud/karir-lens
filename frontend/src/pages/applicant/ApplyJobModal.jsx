import { useState } from 'react'
import { FileUp, Loader2, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { useApplications } from '@/context/ApplicationContext'

export default function ApplyJobModal({ job, onClose, onSuccess }) {
  const { applyToJob, submitting } = useApplications()
  const [cvFile, setCvFile] = useState(null)
  const [coverLetter, setCoverLetter] = useState('')

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== 'application/pdf') {
      toast.error('File CV wajib berformat PDF.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Ukuran file CV maksimal 2 MB.')
      return
    }
    setCvFile(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!cvFile) {
      toast.error('Silakan unggah file CV PDF terlebih dahulu.')
      return
    }
    try {
      await applyToJob(job.id, { cvFile, coverLetter })
      onSuccess?.()
    } catch {
      // handled by context toast
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold text-teal-800">{job.company?.name}</p>
            <h3 className="mt-0.5 text-xl font-bold text-slate-800">Lamar: {job.title}</h3>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Unggah CV (PDF, maks. 2 MB) *
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center transition hover:border-teal-800 hover:bg-teal-100/30">
              <FileUp className="mb-2 h-6 w-6 text-teal-800" />
              <span className="text-xs font-semibold text-slate-800">
                {cvFile ? cvFile.name : 'Klik untuk memilih file CV (.pdf)'}
              </span>
              <span className="mt-1 text-[11px] text-slate-500">
                CV akan otomatis dipindai kecocokannya saat lamaran dikirim
              </span>
              <input type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Catatan Singkat / Cover Letter (Opsional)
            </label>
            <textarea
              rows={4}
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Ceritakan singkat mengapa Anda cocok untuk peran ini..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-teal-800 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-5 py-2 text-xs font-medium text-white transition hover:bg-teal-800/80 disabled:opacity-50"
            >
              {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {submitting ? 'Mengirim & Memindai CV...' : 'Kirim Lamaran'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}