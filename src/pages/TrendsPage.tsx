import { Link } from 'react-router-dom'
import { useApp } from '../state/AppContext'
import { PageHeader, EmptyState } from '../components/common/ui'
import { Sparkline } from '../components/charts/Sparkline'
import { allDomainTrends } from '../state/selectors'
import { DOMAIN_BY_ID, accentOf } from '../content/domains'

const DIRECTION: Record<string, { label: string; cls: string }> = {
  up: { label: '↑ improving', cls: 'text-emerald-600' },
  down: { label: '↓ slipping', cls: 'text-rose-600' },
  flat: { label: '→ steady', cls: 'text-ink-muted' },
}

export function TrendsPage() {
  const { data } = useApp()
  const trends = allDomainTrends(data)
  const anyData = trends.some((t) => t.series.length > 0)

  return (
    <div>
      <PageHeader title="Trends" subtitle="How each domain has scored over time, from your reviews." />

      {!anyData ? (
        <EmptyState
          title="No domain scores yet"
          hint="Complete a weekly, monthly, quarterly, or annual review and rate your domains. Your trends will grow here."
          action={
            <Link to="/review/weekly" className="btn-primary">
              Start a weekly review
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {trends.map((t) => {
            const def = DOMAIN_BY_ID[t.id]
            const accent = accentOf(def.accent)
            const dir = t.direction ? DIRECTION[t.direction] : null
            return (
              <Link key={t.id} to={`/domains/${t.id}`} className="card p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-semibold ${accent.text}`}>{def.shortTitle}</span>
                  {t.average !== null && (
                    <span className="text-xs text-ink-muted">avg {t.average.toFixed(1)}</span>
                  )}
                </div>
                <div className="mt-2">
                  <Sparkline series={t.series} width={220} height={48} />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-ink-muted">{t.series.length} review{t.series.length === 1 ? '' : 's'}</span>
                  {dir && <span className={dir.cls}>{dir.label}</span>}
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
