import { useParams, Navigate, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useApp } from '../state/AppContext'
import { DOMAIN_BY_ID, accentOf } from '../content/domains'
import type { DomainId } from '../types'
import { PageHeader, SectionTitle, VerseBlock } from '../components/common/ui'
import { GoalsSection } from '../components/domain/GoalsSection'
import { ActionsSection } from '../components/domain/ActionsSection'
import { ClickUpTasks } from '../components/domain/ClickUpTasks'
import { Sparkline } from '../components/charts/Sparkline'
import { domainScoreSeries } from '../state/selectors'
import { formatRelative } from '../lib/dates'
import { SunIcon } from '../components/common/Icons'

export function DomainDetailPage() {
  const { domainId } = useParams<{ domainId: string }>()
  const { data, dispatch } = useApp()
  const def = domainId ? DOMAIN_BY_ID[domainId as DomainId] : undefined

  const st = def ? data.domains[def.id] : undefined
  const [focus, setFocus] = useState(st?.currentFocus ?? '')
  const [vision, setVision] = useState(st?.vision ?? '')

  useEffect(() => {
    setFocus(st?.currentFocus ?? '')
    setVision(st?.vision ?? '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [domainId])

  if (!def) return <Navigate to="/domains" replace />
  const accent = accentOf(def.accent)
  const series = domainScoreSeries(data, def.id)

  const saveFocus = () => dispatch({ type: 'UPDATE_DOMAIN', domainId: def.id, patch: { currentFocus: focus.trim() } })
  const saveVision = () => dispatch({ type: 'UPDATE_DOMAIN', domainId: def.id, patch: { vision: vision.trim() } })

  return (
    <div>
      <Link to="/domains" className="text-sm text-ink-muted hover:text-ink">
        ← All domains
      </Link>
      <div className="mt-3">
        <PageHeader title={def.title} subtitle={def.tagline} />
      </div>

      <p className="text-ink-soft leading-relaxed">{def.description}</p>

      <div className={`mt-4 rounded-xl border px-4 py-3 ${accent.tile}`}>
        <p className={`text-xs font-semibold uppercase tracking-wide ${accent.text}`}>The searching question</p>
        <p className="font-serif text-lg text-ink mt-1">{def.stewardshipQuestion}</p>
      </div>

      <div className="mt-4 space-y-3">
        {def.anchorVerses.map((v) => (
          <VerseBlock key={v.reference} verse={v} />
        ))}
      </div>

      {/* Focus + vision */}
      <div className="card p-5 mt-6">
        <div className="flex items-center justify-between">
          <SectionTitle>Current focus & vision</SectionTitle>
          <span className="text-xs text-ink-muted">Reflected {formatRelative(st?.lastReviewedAt)}</span>
        </div>
        <label className="label mt-1">The one thing right now</label>
        <textarea
          className="input min-h-[60px]"
          placeholder="What is God calling you to attend to in this domain right now?"
          value={focus}
          onChange={(e) => setFocus(e.target.value)}
          onBlur={saveFocus}
        />
        <label className="label mt-3">Longer-term vision</label>
        <textarea
          className="input min-h-[60px]"
          placeholder="What does faithfulness in this domain look like a year or two from now?"
          value={vision}
          onChange={(e) => setVision(e.target.value)}
          onBlur={saveVision}
        />
      </div>

      {/* Trend */}
      {series.length > 0 && (
        <div className="card p-5 mt-4">
          <div className="flex items-center justify-between">
            <SectionTitle>Score trend</SectionTitle>
            <Link to="/trends" className="text-sm text-gold hover:underline">
              All trends
            </Link>
          </div>
          <Sparkline series={series} width={280} height={56} />
        </div>
      )}

      {/* Goals */}
      <div className="card p-5 mt-4">
        <SectionTitle>Goals</SectionTitle>
        <GoalsSection domainId={def.id} />
      </div>

      {/* Actions */}
      <div className="card p-5 mt-4">
        <SectionTitle>Next actions</SectionTitle>
        <ActionsSection domainId={def.id} />
      </div>

      {/* ClickUp tasks (only when configured) */}
      <ClickUpTasks domainId={def.id} />

      {/* Reflection prompts */}
      <div className="card p-5 mt-4">
        <div className="flex items-center justify-between">
          <SectionTitle>Reflection prompts</SectionTitle>
          <Link to="/examen" className="btn-ghost text-sm">
            <SunIcon className="h-4 w-4" /> Examen
          </Link>
        </div>
        <ul className="space-y-2.5">
          {def.examenPrompts.map((p, i) => (
            <li key={i} className="flex gap-3 text-ink-soft">
              <span className={`mt-1 h-1.5 w-1.5 rounded-full shrink-0 ${accent.dot}`} />
              <span className="font-serif leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
