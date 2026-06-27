import { Link } from 'react-router-dom'
import { PageHeader } from '../components/common/ui'
import { DOMAINS, accentOf } from '../content/domains'
import { useApp } from '../state/AppContext'
import { domainFreshness } from '../state/selectors'
import { formatRelative } from '../lib/dates'

const FRESHNESS_DOT: Record<string, string> = {
  fresh: 'bg-emerald-400',
  aging: 'bg-amber-400',
  stale: 'bg-rose-400',
  never: 'bg-parchment-deep',
}

export function DomainsPage() {
  const { data } = useApp()
  return (
    <div>
      <PageHeader title="Domains" subtitle="The areas of life God has given you to steward." />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {DOMAINS.map((d) => {
          const st = data.domains[d.id]
          const fresh = domainFreshness(st?.lastReviewedAt)
          const accent = accentOf(d.accent)
          return (
            <Link
              key={d.id}
              to={`/domains/${d.id}`}
              className={`block rounded-2xl border p-4 transition-transform hover:-translate-y-0.5 ${accent.tile}`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold uppercase tracking-wide ${accent.text}`}>{d.shortTitle}</span>
                <span className={`h-2.5 w-2.5 rounded-full ${FRESHNESS_DOT[fresh]}`} title={`Reflected: ${formatRelative(st?.lastReviewedAt)}`} />
              </div>
              <p className="font-serif text-lg text-ink mt-1.5 leading-tight">{d.title}</p>
              <p className="text-sm text-ink-soft mt-1">{st?.currentFocus || d.tagline}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
