import type { Cadence } from '../types'

// Date helpers. All app dates are stored as ISO strings.

export function todayIso(): string {
  return new Date().toISOString()
}

export function dateOnly(d: Date): string {
  return d.toISOString().slice(0, 10)
}

export function daysBetween(a: Date, b: Date): number {
  const ms = 24 * 60 * 60 * 1000
  const da = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())
  const db = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())
  return Math.round((db - da) / ms)
}

export function daysAgo(iso: string | undefined, ref = new Date()): number | null {
  if (!iso) return null
  return daysBetween(new Date(iso), ref)
}

/** ISO 8601 week number. */
export function isoWeek(d: Date): { year: number; week: number } {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const dayNum = (date.getUTCDay() + 6) % 7 // Mon=0..Sun=6
  date.setUTCDate(date.getUTCDate() - dayNum + 3) // nearest Thursday
  const firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4))
  const firstDayNum = (firstThursday.getUTCDay() + 6) % 7
  firstThursday.setUTCDate(firstThursday.getUTCDate() - firstDayNum + 3)
  const week = 1 + Math.round((date.getTime() - firstThursday.getTime()) / (7 * 24 * 60 * 60 * 1000))
  return { year: date.getUTCFullYear(), week }
}

/** Stable, sortable, human-readable period key for a review of a given cadence. */
export function periodLabel(cadence: Cadence, d = new Date()): string {
  switch (cadence) {
    case 'daily':
      return dateOnly(d)
    case 'weekly': {
      const { year, week } = isoWeek(d)
      return `${year}-W${String(week).padStart(2, '0')}`
    }
    case 'monthly':
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    case 'quarterly':
      return `${d.getFullYear()}-Q${Math.floor(d.getMonth() / 3) + 1}`
    case 'annual':
      return `${d.getFullYear()}`
  }
}

/** Typical interval (in days) a cadence is expected to recur, for "due" nudges. */
export const CADENCE_INTERVAL: Record<Cadence, number> = {
  daily: 1,
  weekly: 7,
  monthly: 30,
  quarterly: 91,
  annual: 365,
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

export function formatRelative(iso: string | undefined): string {
  const d = daysAgo(iso)
  if (d === null) return 'never'
  if (d === 0) return 'today'
  if (d === 1) return 'yesterday'
  if (d < 7) return `${d} days ago`
  if (d < 14) return 'last week'
  if (d < 60) return `${Math.round(d / 7)} weeks ago`
  return `${Math.round(d / 30)} months ago`
}

const ORDINAL = (n: number): string => {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}

/** Next occurrence of a recurring month/day, with days-until and the Nth count. */
export function nextOccurrence(
  month: number,
  day: number,
  originYear: number | undefined,
  ref = new Date(),
): { date: Date; daysUntil: number; nth?: string } {
  const year = ref.getFullYear()
  let occ = new Date(year, month - 1, day)
  const refMidnight = new Date(year, ref.getMonth(), ref.getDate())
  if (occ < refMidnight) occ = new Date(year + 1, month - 1, day)
  const daysUntil = daysBetween(refMidnight, occ)
  let nth: string | undefined
  if (originYear) {
    const n = occ.getFullYear() - originYear
    if (n > 0) nth = ORDINAL(n)
  }
  return { date: occ, daysUntil, nth }
}
