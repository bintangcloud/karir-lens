import { AlertCircle, CheckCircle2, Lightbulb, RefreshCw } from 'lucide-react'

export default function AiResultCard({ application, onReanalyze, showFeedback = true }) {
  const score = application?.ai_score

  if (score === null || score === undefined) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-slate-400 bg-slate-50 px-4 py-3">
        <p className="text-xs text-slate-600">
          Skor kecocokan CV belum tersedia untuk lamaran ini.
        </p>
        {onReanalyze && (
          <button
            type="button"
            onClick={() => onReanalyze(application.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-800 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-teal-800/80"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Analisis CV Sekarang
          </button>
        )}
      </div>
    )
  }

  const scoreTone =
    score >= 75
      ? 'bg-teal-800 text-white'
      : score >= 50
        ? 'bg-amber-500 text-white'
        : 'bg-rose-600 text-white'

  return (
    <div className="rounded-xl border border-slate-200 bg-teal-100/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className={`flex h-12 w-12 flex-col items-center justify-center rounded-xl font-bold ${scoreTone}`}>
            <span className="text-sm leading-none tabular-nums">{score}%</span>
            <span className="text-[9px] opacity-85">Skor</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-800">Ringkasan Kecocokan Profil</p>
            <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-slate-600">
              {application.ai_summary || 'Analisis selesai diproses.'}
            </p>
          </div>
        </div>
        {onReanalyze && (
          <button
            type="button"
            onClick={() => onReanalyze(application.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw className="h-3 w-3" /> Ulangi
          </button>
        )}
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3 border-t border-dashed border-slate-300 pt-3.5 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Keahlian Cocok
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(application.ai_matched_skills || []).length > 0 ? (
              application.ai_matched_skills.map((s, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-0.5 text-xs font-medium text-teal-950 shadow-xs"
                >
                  <CheckCircle2 className="h-3 w-3 text-teal-800" /> {s}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400">-</span>
            )}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Perlu Ditingkatkan
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(application.ai_missing_skills || []).length > 0 ? (
              application.ai_missing_skills.map((s, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800"
                >
                  <AlertCircle className="h-3 w-3" /> {s}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400">Tidak ada gap utama</span>
            )}
          </div>
        </div>
      </div>

      {showFeedback && (application.ai_feedback || []).length > 0 && (
        <div className="mt-3.5 rounded-lg border border-slate-200 bg-white p-3.5">
          <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-800">
            <Lightbulb className="h-3.5 w-3.5 text-teal-800" /> Saran Perbaikan CV
          </p>
          <ul className="list-disc space-y-1 pl-4 text-xs text-slate-600 marker:text-teal-600">
            {application.ai_feedback.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}