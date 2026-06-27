import type { AppData, Cadence, DomainId, Goal, KeyDate, NextAction } from '../types'
import { CADENCE_INTERVAL, daysAgo, nextOccurrence } from '../lib/dates'
import { DOMAINS } from '../content/domains'

// Pure derived reads for the dashboard and elsewhere. No stored aggregates —
// always computed from AppData so they're never stale.

export type Freshness = 'fresh' | 'aging' | 'stale' | 'never'

export function domainFreshness(lastReviewedAt: string | undefined): Freshness {
  const d = daysAgo(lastReviewedAt)
  if (d === null) return 'never'
  if (d <= 14) return 'fresh'
  if (d <= 30) return 'aging'
  return 'stale'
}

export interface DomainStatus {
  id: DomainId
  freshness: Freshness
  daysSince: number | null
  currentFocus?: string
}

export function domainStatuses(data: AppData): DomainStatus[] {
  return DOMAINS.map((def) => {
    const st = data.domains[def.id]
    return {
      id: def.id,
      freshness: domainFreshness(st?.lastReviewedAt),
      daysSince: daysAgo(st?.lastReviewedAt),
      currentFocus: st?.currentFocus,
    }
  })
}

export function openActions(data: AppData): NextAction[] {
  return data.actions
    .filter((a) => a.status === 'open')
    .sort((a, b) => {
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate)
      if (a.dueDate) return -1
      if (b.dueDate) return 1
      return b.createdAt.localeCompare(a.createdAt)
    })
}

export function isOverdue(a: NextAction, ref = new Date()): boolean {
  if (!a.dueDate || a.status === 'done') return false
  return new Date(a.dueDate) < new Date(ref.getFullYear(), ref.getMonth(), ref.getDate())
}

export function activeGoals(data: AppData): Goal[] {
  return data.goals.filter((g) => g.status === 'active')
}

export function goalsForDomain(data: AppData, domainId: DomainId): Goal[] {
  return data.goals.filter((g) => g.domainId === domainId)
}

export function actionsForDomain(data: AppData, domainId: DomainId): NextAction[] {
  return data.actions.filter((a) => a.domainId === domainId)
}

export function lastReviewByCadence(data: AppData, cadence: Exclude<Cadence, 'daily'>) {
  return data.reviews
    .filter((r) => r.cadence === cadence)
    .sort((a, b) => b.date.localeCompare(a.date))[0]
}

export function todaysExamen(data: AppData, ref = new Date()) {
  const today = ref.toISOString().slice(0, 10)
  return data.examenEntries.find((e) => e.date.slice(0, 10) === today)
}

export interface CadenceDue {
  cadence: Cadence
  daysSince: number | null
  due: boolean
}

export function cadenceDueList(data: AppData): CadenceDue[] {
  const result: CadenceDue[] = []

  // Daily
  const examen = todaysExamen(data)
  const lastExamen = data.examenEntries.map((e) => e.date).sort().slice(-1)[0]
  result.push({
    cadence: 'daily',
    daysSince: examen ? 0 : daysAgo(lastExamen),
    due: !examen,
  })

  for (const cadence of ['weekly', 'monthly', 'quarterly', 'annual'] as const) {
    const last = lastReviewByCadence(data, cadence)
    const ds = daysAgo(last?.date)
    result.push({
      cadence,
      daysSince: ds,
      due: ds === null || ds >= CADENCE_INTERVAL[cadence],
    })
  }
  return result
}

export interface UpcomingDate {
  keyDate: KeyDate
  date: Date
  daysUntil: number
  nth?: string
}

export function upcomingDates(data: AppData, horizonDays = 90): UpcomingDate[] {
  return data.keyDates
    .map((kd) => {
      const { date, daysUntil, nth } = nextOccurrence(kd.month, kd.day, kd.year)
      return { keyDate: kd, date, daysUntil, nth }
    })
    .filter((u) => u.daysUntil <= horizonDays)
    .sort((a, b) => a.daysUntil - b.daysUntil)
}

export interface ScorePoint {
  date: string // ISO date of the review
  score: number // 1-5
  periodLabel: string
}

/** Time-ordered series of a domain's 1-5 scores across all reviews. */
export function domainScoreSeries(data: AppData, domainId: DomainId): ScorePoint[] {
  return data.reviews
    .filter((r) => r.domainScores && typeof r.domainScores[domainId] === 'number')
    .map((r) => ({ date: r.date, score: r.domainScores![domainId] as number, periodLabel: r.periodLabel }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export interface DomainTrend {
  id: DomainId
  series: ScorePoint[]
  latest: number | null
  previous: number | null
  direction: 'up' | 'down' | 'flat' | null
  average: number | null
}

export function domainTrend(data: AppData, domainId: DomainId): DomainTrend {
  const series = domainScoreSeries(data, domainId)
  const latest = series.length ? series[series.length - 1].score : null
  const previous = series.length > 1 ? series[series.length - 2].score : null
  let direction: DomainTrend['direction'] = null
  if (latest !== null && previous !== null) {
    direction = latest > previous ? 'up' : latest < previous ? 'down' : 'flat'
  }
  const average = series.length ? series.reduce((s, p) => s + p.score, 0) / series.length : null
  return { id: domainId, series, latest, previous, direction, average }
}

export function allDomainTrends(data: AppData): DomainTrend[] {
  return DOMAINS.map((d) => domainTrend(data, d.id))
}

/** Has the user written anything meaningful into the Foundation yet? */
export function foundationStarted(data: AppData): boolean {
  const f = data.foundation
  return Boolean(f.missionStatement || f.wordOfYear || f.verseOfYear || f.coreValues.length)
}
