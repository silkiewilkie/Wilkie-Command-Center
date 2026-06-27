import { useParams, Navigate, Link } from 'react-router-dom'
import { useApp } from '../state/AppContext'
import { getFlow } from '../content/flows'
import { DOMAIN_BY_ID } from '../content/domains'
import { formatDate } from '../lib/dates'
import { downloadEntryMarkdown } from '../lib/exportEntry'
import { PrintIcon, DownloadIcon } from '../components/common/Icons'
import type { DomainId, ExamenEntry, ReviewEntry } from '../types'

export function EntryDetailPage() {
  const { entryType, id } = useParams<{ entryType: string; id: string }>()
  const { data } = useApp()

  const review: ReviewEntry | undefined = entryType === 'review' ? data.reviews.find((r) => r.id === id) : undefined
  const examen: ExamenEntry | undefined = entryType === 'examen' ? data.examenEntries.find((e) => e.id === id) : undefined
  const entry = review ?? examen

  if (!entry) return <Navigate to="/history" replace />

  const title = review ? getFlow(review.cadence).title : 'Daily Examen'

  return (
    <div className="max-w-xl mx-auto">
      <Link to="/history" className="text-sm text-ink-muted hover:text-ink no-print">
        ← History
      </Link>
      <header className="mt-3 mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl text-ink">{title}</h1>
          <p className="text-ink-muted text-sm mt-1">{formatDate(entry.date)}</p>
        </div>
        <div className="flex gap-2 no-print">
          <button className="btn-ghost" onClick={() => window.print()} title="Print or save as PDF">
            <PrintIcon className="h-4 w-4" /> Print
          </button>
          <button className="btn-ghost" onClick={() => downloadEntryMarkdown(entry)} title="Download as Markdown">
            <DownloadIcon className="h-4 w-4" />
          </button>
        </div>
      </header>

      {review && review.domainScores && Object.keys(review.domainScores).length > 0 && (
        <div className="card p-4 mb-4">
          <p className="text-sm font-medium text-ink-soft mb-3">Domain scores</p>
          <div className="grid grid-cols-2 gap-2">
            {(Object.entries(review.domainScores) as [DomainId, number][]).map(([dId, score]) => (
              <div key={dId} className="flex items-center justify-between text-sm">
                <span className="text-ink-soft">{DOMAIN_BY_ID[dId]?.shortTitle ?? dId}</span>
                <span className="font-semibold text-ink">{score}/5</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-5">
        {entry.responses.map((r, i) => (
          <div key={i}>
            <h3 className="font-serif text-base text-gold">{r.promptText}</h3>
            {r.rating && <p className="text-sm text-ink-soft">Rated {r.rating}/5</p>}
            {r.value && <p className="mt-1 text-ink leading-relaxed whitespace-pre-wrap font-serif">{r.value}</p>}
          </div>
        ))}
        {entry.responses.length === 0 && <p className="text-ink-muted">No responses were recorded for this entry.</p>}
      </div>
    </div>
  )
}
