import { Link } from 'react-router-dom'
import { useApp } from '../state/AppContext'
import { DOMAIN_BY_ID, accentOf } from '../content/domains'
import {
  cadenceDueList,
  domainStatuses,
  foundationStarted,
  openActions,
  upcomingDates,
  todaysExamen,
} from '../state/selectors'
import { SectionTitle, VerseBlock } from '../components/common/ui'
import { CalendarCard } from '../components/dashboard/CalendarCard'
import { ActionRow } from '../components/domain/ActionsSection'
import { SunIcon, RefreshIcon, ChevronRightIcon, HeartIcon } from '../components/common/Icons'
import { daysAgo, formatRelative } from '../lib/dates'
import type { Cadence } from '../types'

const FRESHNESS_DOT: Record<string, string> = {
  fresh: 'bg-emerald-400',
  aging: 'bg-amber-400',
  stale: 'bg-rose-400',
  never: 'bg-parchment-deep',
}

const CADENCE_LABEL: Record<Cadence, string> = {
  daily: 'Daily examen',
  weekly: 'Weekly review',
  monthly: 'Monthly review',
  quarterly: 'Quarterly review',
  annual: 'Annual review',
}

function greeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export function DashboardPage() {
  const { data } = useApp()
  const statuses = domainStatuses(data)
  const actions = openActions(data).slice(0, 6)
  const upcoming = upcomingDates(data, 90)
  const due = cadenceDueList(data)
  const examenDone = Boolean(todaysExamen(data))
  const name = data.meta.ownerName

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-2xl sm:text-3xl text-ink">
          {greeting()}
          {name ? `, ${name}` : ''}.
        </h1>
        <p className="text-ink-muted mt-1 text-sm">
          “Whatever you do, work heartily, as for the Lord.” Steward today with intentionality, humility, and boldness.
        </p>
      </header>

      {/* Verse / word of the year */}
      {data.foundation.verseOfYear ? (
        <VerseBlock verse={data.foundation.verseOfYear} />
      ) : (
        !foundationStarted(data) && (
          <Link to="/foundation" className="card block p-4 hover:shadow-md transition-shadow">
            <p className="text-sm text-ink-soft">
              Begin by laying a <span className="font-medium text-ink">Foundation</span> — your mission, values, and a
              verse for the year. Everything else is built on it.
            </p>
          </Link>
        )
      )}
      {data.foundation.wordOfYear && (
        <p className="text-center text-sm text-ink-muted">
          Word for the year: <span className="font-serif text-lg text-gold">{data.foundation.wordOfYear}</span>
        </p>
      )}

      {/* Today's examen + due rhythms */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link
          to="/examen"
          className={`card p-4 flex items-center gap-3 hover:shadow-md transition-shadow ${
            examenDone ? '' : 'ring-1 ring-gold/40'
          }`}
        >
          <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <SunIcon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-ink">{examenDone ? 'Examen complete today' : "Today's examen"}</p>
            <p className="text-xs text-ink-muted">{examenDone ? 'Well done. Open to revisit.' : 'A few quiet minutes with God.'}</p>
          </div>
          <ChevronRightIcon className="h-5 w-5 text-ink-muted" />
        </Link>

        {(() => {
          const nextDue = due.find((d) => d.cadence !== 'daily' && d.due)
          const target = nextDue?.cadence ?? 'weekly'
          return (
            <Link to={`/review/${target}`} className="card p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
              <div className="h-10 w-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                <RefreshIcon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-ink">{CADENCE_LABEL[target]}</p>
                <p className="text-xs text-ink-muted">
                  {nextDue
                    ? nextDue.daysSince === null
                      ? 'Never done — a good time to start.'
                      : `Last done ${formatRelative(lastReviewDate(data, target))}.`
                    : 'All rhythms are current.'}
                </p>
              </div>
              <ChevronRightIcon className="h-5 w-5 text-ink-muted" />
            </Link>
          )
        })()}
      </div>

      {/* Google Calendar (only when configured) */}
      <CalendarCard />

      {/* Upcoming key dates */}
      {upcoming.length > 0 && (
        <section>
          <SectionTitle>Upcoming</SectionTitle>
          <div className="card divide-y divide-parchment-deep">
            {upcoming.map((u) => (
              <div key={u.keyDate.id} className="flex items-center gap-3 px-4 py-3">
                <HeartIcon className="h-4 w-4 text-rose-400 shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-ink">{u.keyDate.label}</p>
                  {u.nth && <p className="text-xs text-ink-muted">Your {u.nth}</p>}
                </div>
                <span className="text-sm font-medium text-ink-soft">
                  {u.daysUntil === 0 ? 'Today' : u.daysUntil === 1 ? 'Tomorrow' : `in ${u.daysUntil} days`}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Domain status grid */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <SectionTitle>Your domains</SectionTitle>
          <Link to="/domains" className="text-sm text-gold hover:underline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {statuses.map((s) => {
            const def = DOMAIN_BY_ID[s.id]
            const accent = accentOf(def.accent)
            return (
              <Link key={s.id} to={`/domains/${s.id}`} className={`rounded-xl border p-3 ${accent.tile}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold ${accent.text}`}>{def.shortTitle}</span>
                  <span className={`h-2 w-2 rounded-full ${FRESHNESS_DOT[s.freshness]}`} />
                </div>
                <p className="text-xs text-ink-soft mt-1 line-clamp-2 min-h-[2rem]">
                  {s.currentFocus || (s.freshness === 'never' ? 'Not yet reflected on' : '—')}
                </p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Open actions */}
      <section>
        <SectionTitle>Open next actions</SectionTitle>
        <div className="card px-4 py-2">
          {actions.length === 0 ? (
            <p className="text-sm text-ink-muted py-3">Nothing open. Add next actions from any domain.</p>
          ) : (
            <div className="divide-y divide-parchment-deep">
              {actions.map((a) => (
                <div key={a.id} className="flex items-center gap-2">
                  <div className="flex-1">
                    <ActionRow action={a} />
                  </div>
                  <Link to={`/domains/${a.domainId}`} className="text-xs text-ink-muted hover:text-ink shrink-0">
                    {a.domainId === 'general' ? 'General' : DOMAIN_BY_ID[a.domainId].shortTitle}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Backup nudge */}
      <BackupNudge />
    </div>
  )
}

function lastReviewDate(data: ReturnType<typeof useApp>['data'], cadence: Cadence): string | undefined {
  if (cadence === 'daily') return undefined
  return data.reviews
    .filter((r) => r.cadence === cadence)
    .sort((a, b) => b.date.localeCompare(a.date))[0]?.date
}

function BackupNudge() {
  const { data } = useApp()
  const since = daysAgo(data.meta.lastBackupAt)
  const stale = since === null || since >= 14
  if (!stale) return null
  return (
    <Link to="/data" className="block rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800 hover:bg-amber-100">
      {since === null
        ? 'Your reflections live in this browser only. Export a backup to keep them safe →'
        : `It's been ${since} days since your last backup. Export one to keep your reflections safe →`}
    </Link>
  )
}
