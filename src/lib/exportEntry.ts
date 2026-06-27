import type { ExamenEntry, ReviewEntry } from '../types'
import { DOMAIN_BY_ID } from '../content/domains'
import { getFlow } from '../content/flows'
import { formatDate } from './dates'

// Render a saved entry to clean Markdown and trigger a download. Reuses the
// same Blob-download approach as data/exportImport.ts.

export function entryToMarkdown(entry: ReviewEntry | ExamenEntry): string {
  const isReview = 'cadence' in entry
  const title = isReview ? getFlow((entry as ReviewEntry).cadence).title : 'Daily Examen'
  const lines: string[] = []
  lines.push(`# ${title}`)
  lines.push('')
  lines.push(`*${formatDate(entry.date)}*`)
  lines.push('')

  if (isReview) {
    const review = entry as ReviewEntry
    if (review.domainScores && Object.keys(review.domainScores).length) {
      lines.push('## Domain scores')
      lines.push('')
      for (const [id, score] of Object.entries(review.domainScores)) {
        const name = DOMAIN_BY_ID[id as keyof typeof DOMAIN_BY_ID]?.shortTitle ?? id
        lines.push(`- **${name}:** ${score}/5`)
      }
      lines.push('')
    }
  }

  for (const r of entry.responses) {
    lines.push(`## ${r.promptText}`)
    lines.push('')
    if (r.rating) lines.push(`*Rated ${r.rating}/5*`)
    if (r.value) lines.push(r.value)
    lines.push('')
  }

  return lines.join('\n')
}

export function downloadEntryMarkdown(entry: ReviewEntry | ExamenEntry): void {
  const md = entryToMarkdown(entry)
  const kind = 'cadence' in entry ? (entry as ReviewEntry).cadence : 'examen'
  const stamp = entry.date.slice(0, 10)
  const blob = new Blob([md], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `wcc-${kind}-${stamp}.md`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
