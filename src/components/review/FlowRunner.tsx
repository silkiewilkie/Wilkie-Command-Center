import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { DomainId, ExamenEntry, FlowDef, FlowStepDef, PromptResponse, ReviewEntry } from '../../types'
import { useApp } from '../../state/AppContext'
import { DOMAINS, getDomain } from '../../content/domains'
import { periodLabel } from '../../lib/dates'
import { uid } from '../../lib/id'
import { loadDraft, saveDraft, clearDraft } from '../../data/storage'
import { VerseBlock, RatingInput } from '../common/ui'
import { ArrowLeftIcon, CheckIcon, ChevronRightIcon } from '../common/Icons'
import { openActions } from '../../state/selectors'

interface DraftState {
  values: Record<string, string>
  ratings: Record<string, number>
  scores: Partial<Record<DomainId, number>>
}

const emptyDraft = (): DraftState => ({ values: {}, ratings: {}, scores: {} })

export function FlowRunner({ flow }: { flow: FlowDef }) {
  const { data, dispatch } = useApp()
  const navigate = useNavigate()

  const period = useMemo(() => periodLabel(flow.cadence), [flow.cadence])
  const draftKey = `flow.${flow.cadence}.${period}`

  // Resume an existing entry for this period if present; else any saved draft.
  const initialDraft = useMemo<DraftState>(() => {
    const existing =
      flow.cadence === 'daily'
        ? data.examenEntries.find((e) => e.date.slice(0, 10) === period)
        : data.reviews.find((r) => r.periodLabel === period)
    if (existing) return entryToDraft(existing)
    return loadDraft<DraftState>(draftKey) ?? emptyDraft()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [draft, setDraft] = useState<DraftState>(initialDraft)
  const [phase, setPhase] = useState<'intro' | 'steps' | 'done'>('intro')
  const [stepIndex, setStepIndex] = useState(0)

  const update = (next: DraftState) => {
    setDraft(next)
    saveDraft(draftKey, next)
  }
  const setValue = (key: string, value: string) => update({ ...draft, values: { ...draft.values, [key]: value } })
  const setRating = (key: string, rating: number) => update({ ...draft, ratings: { ...draft.ratings, [key]: rating } })
  const setScore = (id: DomainId, score: number) => update({ ...draft, scores: { ...draft.scores, [id]: score } })

  const steps = flow.steps
  const step = steps[stepIndex]
  const progress = ((stepIndex + 1) / steps.length) * 100

  function next() {
    if (stepIndex < steps.length - 1) setStepIndex((i) => i + 1)
    else finish()
  }
  function back() {
    if (stepIndex > 0) setStepIndex((i) => i - 1)
    else setPhase('intro')
  }

  function finish() {
    const responses = buildResponses(steps, draft)
    const touched = touchedDomains(steps, draft)
    if (flow.cadence === 'daily') {
      const entry: ExamenEntry = {
        id: uid('examen'),
        date: new Date().toISOString(),
        responses,
        createdAt: new Date().toISOString(),
      }
      dispatch({ type: 'SAVE_EXAMEN', examen: entry })
    } else {
      const entry: ReviewEntry = {
        id: uid('review'),
        cadence: flow.cadence,
        date: new Date().toISOString(),
        periodLabel: period,
        responses,
        domainScores: Object.keys(draft.scores).length ? draft.scores : undefined,
        createdAt: new Date().toISOString(),
      }
      dispatch({ type: 'SAVE_REVIEW', review: entry, touchedDomains: touched })
    }
    clearDraft(draftKey)
    setPhase('done')
  }

  if (phase === 'intro') {
    return (
      <div className="max-w-xl mx-auto">
        <p className="text-sm font-medium text-gold uppercase tracking-wide">{flow.subtitle}</p>
        <h1 className="font-serif text-3xl text-ink mt-2">{flow.title}</h1>
        <p className="mt-4 text-ink-soft leading-relaxed">{flow.intro}</p>
        {flow.introVerse && <VerseBlock verse={flow.introVerse} className="mt-5" />}
        <div className="mt-8 flex gap-3">
          <button className="btn-primary" onClick={() => setPhase('steps')}>
            Begin <ChevronRightIcon className="h-4 w-4" />
          </button>
          <button className="btn-ghost" onClick={() => navigate(-1)}>
            Not now
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'done') {
    return (
      <div className="max-w-xl mx-auto text-center py-10">
        <div className="mx-auto h-14 w-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
          <CheckIcon className="h-7 w-7" />
        </div>
        <h1 className="font-serif text-2xl text-ink mt-5">Saved.</h1>
        <p className="mt-2 text-ink-soft">
          Well done taking the time. “Commit your work to the LORD, and your plans will be established.”
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <button className="btn-primary" onClick={() => navigate('/')}>
            Back to Dashboard
          </button>
          <button className="btn-secondary" onClick={() => navigate('/history')}>
            View in History
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
          <span>{flow.title}</span>
          <span>
            {stepIndex + 1} of {steps.length}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-parchment-deep overflow-hidden">
          <div className="h-full bg-gold transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <StepView
        step={step}
        draft={draft}
        setValue={setValue}
        setRating={setRating}
        setScore={setScore}
        carryActionsCount={openActions(data).length}
      />

      <div className="mt-8 flex items-center justify-between">
        <button className="btn-ghost" onClick={back}>
          <ArrowLeftIcon className="h-4 w-4" /> Back
        </button>
        <button className="btn-primary" onClick={next}>
          {stepIndex === steps.length - 1 ? 'Finish & Save' : 'Next'}
          {stepIndex < steps.length - 1 && <ChevronRightIcon className="h-4 w-4" />}
        </button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------

function StepView({
  step,
  draft,
  setValue,
  setRating,
  setScore,
  carryActionsCount,
}: {
  step: FlowStepDef
  draft: DraftState
  setValue: (k: string, v: string) => void
  setRating: (k: string, n: number) => void
  setScore: (id: DomainId, n: number) => void
  carryActionsCount: number
}) {
  switch (step.kind) {
    case 'prompt':
      return (
        <div>
          <h2 className="font-serif text-xl text-ink leading-snug">{step.text}</h2>
          {step.helper && <p className="mt-2 text-sm text-ink-muted">{step.helper}</p>}
          {step.scripture && <VerseBlock verse={step.scripture} className="mt-4" />}
          {(step.input === 'rating' || step.input === 'text+rating') && (
            <div className="mt-4">
              <RatingInput value={draft.ratings[step.id]} onChange={(n) => setRating(step.id, n)} />
            </div>
          )}
          {step.input !== 'rating' && (
            <textarea
              className="input mt-4 min-h-[140px] font-serif leading-relaxed"
              placeholder="Write freely…"
              value={draft.values[step.id] ?? ''}
              onChange={(e) => setValue(step.id, e.target.value)}
            />
          )}
        </div>
      )

    case 'synthesis':
      return (
        <div>
          <h2 className="font-serif text-xl text-ink leading-snug">{step.label}</h2>
          {step.helper && <p className="mt-2 text-sm text-ink-muted">{step.helper}</p>}
          {step.scripture && <VerseBlock verse={step.scripture} className="mt-4" />}
          <textarea
            className="input mt-4 min-h-[160px] font-serif leading-relaxed"
            placeholder="Write freely…"
            value={draft.values[step.id] ?? ''}
            onChange={(e) => setValue(step.id, e.target.value)}
          />
        </div>
      )

    case 'domainLoop': {
      const domainDefs = (step.domains ?? DOMAINS.map((d) => d.id)).map(getDomain)
      return (
        <div>
          <h2 className="font-serif text-xl text-ink leading-snug">{step.text}</h2>
          {step.helper && <p className="mt-2 text-sm text-ink-muted">{step.helper}</p>}
          <div className="mt-4 space-y-4">
            {domainDefs.map((d) => {
              const key = `${step.id}:${d.id}`
              return (
                <div key={d.id}>
                  <label className="label">{d.shortTitle}</label>
                  <textarea
                    className="input min-h-[64px]"
                    placeholder={d.stewardshipQuestion}
                    value={draft.values[key] ?? ''}
                    onChange={(e) => setValue(key, e.target.value)}
                  />
                </div>
              )
            })}
          </div>
        </div>
      )
    }

    case 'domainScores':
      return (
        <div>
          <h2 className="font-serif text-xl text-ink leading-snug">{step.label}</h2>
          {step.helper && <p className="mt-2 text-sm text-ink-muted">{step.helper}</p>}
          <div className="mt-4 space-y-3">
            {DOMAINS.map((d) => (
              <div key={d.id} className="flex items-center justify-between gap-3">
                <span className="text-sm text-ink-soft">{d.shortTitle}</span>
                <RatingInput value={draft.scores[d.id]} onChange={(n) => setScore(d.id, n)} />
              </div>
            ))}
          </div>
        </div>
      )

    case 'reviewActions':
      return (
        <div>
          <h2 className="font-serif text-xl text-ink leading-snug">{step.label}</h2>
          {step.helper && <p className="mt-2 text-sm text-ink-muted">{step.helper}</p>}
          <p className="mt-4 text-sm text-ink-muted">
            {carryActionsCount > 0
              ? `You have ${carryActionsCount} open action${carryActionsCount === 1 ? '' : 's'}. Review and tend to them on the Dashboard or a Domain page — anything left open simply carries forward.`
              : 'No open actions right now. A clean slate going into the week.'}
          </p>
        </div>
      )
  }
}

// ---------------------------------------------------------------------------

function buildResponses(steps: FlowStepDef[], draft: DraftState): PromptResponse[] {
  const out: PromptResponse[] = []
  for (const step of steps) {
    if (step.kind === 'prompt') {
      const value = draft.values[step.id] ?? ''
      const rating = draft.ratings[step.id]
      if (value.trim() || rating) out.push({ promptId: step.id, promptText: step.text, value, rating })
    } else if (step.kind === 'synthesis') {
      const value = draft.values[step.id] ?? ''
      if (value.trim()) out.push({ promptId: step.id, promptText: step.label, value })
    } else if (step.kind === 'domainLoop') {
      const ids = step.domains ?? DOMAINS.map((d) => d.id)
      for (const id of ids) {
        const key = `${step.id}:${id}`
        const value = draft.values[key] ?? ''
        if (value.trim())
          out.push({ promptId: key, promptText: `${getDomain(id).shortTitle} — ${step.text}`, domainId: id, value })
      }
    }
  }
  return out
}

function touchedDomains(steps: FlowStepDef[], draft: DraftState): DomainId[] {
  const set = new Set<DomainId>()
  for (const step of steps) {
    if (step.kind === 'domainScores') {
      for (const id of Object.keys(draft.scores) as DomainId[]) set.add(id)
    } else if (step.kind === 'domainLoop') {
      const ids = step.domains ?? DOMAINS.map((d) => d.id)
      for (const id of ids) if ((draft.values[`${step.id}:${id}`] ?? '').trim()) set.add(id)
    }
  }
  return [...set]
}

function entryToDraft(entry: ReviewEntry | ExamenEntry): DraftState {
  const d = emptyDraft()
  for (const r of entry.responses) {
    d.values[r.promptId] = r.value
    if (r.rating) d.ratings[r.promptId] = r.rating
  }
  if ('domainScores' in entry && entry.domainScores) d.scores = { ...entry.domainScores }
  return d
}
