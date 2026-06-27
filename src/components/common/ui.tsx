import type { ReactNode } from 'react'
import type { VerseRef } from '../../types'

// Small shared presentational primitives.

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <header className="mb-6 flex items-start justify-between gap-4">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl text-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-ink-muted text-sm sm:text-base">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="font-serif text-lg text-ink mb-3">{children}</h2>
}

export function VerseBlock({ verse, className = '' }: { verse: VerseRef; className?: string }) {
  return (
    <figure className={`rounded-xl bg-parchment-deep/70 border-l-4 border-gold px-4 py-3 ${className}`}>
      {verse.text && <blockquote className="font-serif text-ink leading-relaxed">“{verse.text}”</blockquote>}
      <figcaption className="mt-1.5 text-sm text-gold font-medium">
        {verse.reference}
        {verse.translation ? ` · ${verse.translation}` : ''}
      </figcaption>
    </figure>
  )
}

export function EmptyState({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="text-center py-10 px-4">
      <p className="text-ink-soft font-medium">{title}</p>
      {hint && <p className="mt-1 text-sm text-ink-muted">{hint}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  )
}

export function RatingInput({ value, onChange }: { value?: number; onChange: (n: number) => void }) {
  return (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-label={`Rate ${n}`}
          className={`h-11 w-11 rounded-xl border text-sm font-semibold transition-colors ${
            value === n
              ? 'bg-ink text-parchment border-ink'
              : 'bg-white text-ink-soft border-parchment-deep hover:border-gold'
          }`}
        >
          {n}
        </button>
      ))}
    </div>
  )
}
