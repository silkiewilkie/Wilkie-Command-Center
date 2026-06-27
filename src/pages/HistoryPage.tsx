import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../state/AppContext'
import { PageHeader, EmptyState } from '../components/common/ui'
import { getFlow } from '../content/flows'
import { formatDate } from '../lib/dates'
import { ChevronRightIcon } from '../components/common/Icons'

type Filter = 'all' | 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual'

interface Row {
  id: string
  type: 'review' | 'examen'
  cadence: Filter
  date: string
  title: string
  preview: string
}

export function HistoryPage() {
  const { data } = useApp()
  const [filter, setFilter] = useState<Filter>('all')

  const rows: Row[] = [
    ...data.examenEntries.map((e) => ({
      id: e.id,
      type: 'examen' as const,
      cadence: 'daily' as Filter,
      date: e.date,
      title: 'Daily Examen',
      preview: e.responses[0]?.value ?? '',
    })),
    ...data.reviews.map((r) => ({
      id: r.id,
      type: 'review' as const,
      cadence: r.cadence as Filter,
      date: r.date,
      title: getFlow(r.cadence).title,
      preview: r.responses[0]?.value ?? '',
    })),
  ].sort((a, b) => b.date.localeCompare(a.date))

  const filtered = filter === 'all' ? rows : rows.filter((r) => r.cadence === filter)
  const FILTERS: Filter[] = ['all', 'daily', 'weekly', 'monthly', 'quarterly', 'annual']

  return (
    <div>
      <PageHeader title="History" subtitle="A record of God's faithfulness and your stewardship." />

      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm capitalize transition-colors ${
              filter === f ? 'bg-ink text-parchment' : 'bg-parchment-deep text-ink-soft hover:bg-parchment'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No entries yet"
          hint="Your daily examen and reviews will appear here once you complete them."
          action={
            <Link to="/examen" className="btn-primary">
              Start today's examen
            </Link>
          }
        />
      ) : (
        <div className="space-y-2">
          {filtered.map((r) => (
            <Link
              key={r.id}
              to={`/history/${r.type}/${r.id}`}
              className="card flex items-center gap-3 px-4 py-3 hover:shadow-md transition-shadow"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-ink">{r.title}</span>
                  <span className="text-xs text-ink-muted">{formatDate(r.date)}</span>
                </div>
                {r.preview && <p className="text-sm text-ink-muted truncate mt-0.5">{r.preview}</p>}
              </div>
              <ChevronRightIcon className="h-5 w-5 text-ink-muted shrink-0" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
