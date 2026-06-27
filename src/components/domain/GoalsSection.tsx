import { useState } from 'react'
import type { Cadence, DomainScope, Goal } from '../../types'
import { useApp } from '../../state/AppContext'
import { uid } from '../../lib/id'
import { todayIso, formatDate } from '../../lib/dates'
import { CheckIcon, PlusIcon, TrashIcon } from '../common/Icons'

const HORIZONS: Cadence[] = ['weekly', 'monthly', 'quarterly', 'annual']

export function GoalsSection({ domainId }: { domainId: DomainScope }) {
  const { data, dispatch } = useApp()
  const [title, setTitle] = useState('')
  const [horizon, setHorizon] = useState<Cadence>('quarterly')
  const [adding, setAdding] = useState(false)
  const goals = data.goals.filter((g) => g.domainId === domainId)

  function add() {
    if (!title.trim()) return
    const goal: Goal = {
      id: uid('goal'),
      domainId,
      title: title.trim(),
      horizon,
      status: 'active',
      createdAt: todayIso(),
      updatedAt: todayIso(),
    }
    dispatch({ type: 'ADD_GOAL', goal })
    setTitle('')
    setAdding(false)
  }

  return (
    <div>
      <div className="space-y-2">
        {goals.map((g) => (
          <div key={g.id} className="flex items-center gap-3 rounded-xl bg-parchment-deep/40 px-3 py-2.5">
            <button
              onClick={() => dispatch({ type: 'UPDATE_GOAL', id: g.id, patch: { status: g.status === 'done' ? 'active' : 'done' } })}
              className={`h-6 w-6 shrink-0 rounded-full border flex items-center justify-center ${
                g.status === 'done' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-ink-muted/40 hover:border-gold'
              }`}
              aria-label="Toggle goal complete"
            >
              {g.status === 'done' && <CheckIcon className="h-4 w-4" />}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm ${g.status === 'done' ? 'line-through text-ink-muted' : 'text-ink'}`}>{g.title}</p>
              <p className="text-xs text-ink-muted capitalize">
                {g.horizon}
                {g.targetDate ? ` · ${formatDate(g.targetDate)}` : ''}
                {g.status === 'paused' ? ' · paused' : ''}
              </p>
            </div>
            <button onClick={() => dispatch({ type: 'DELETE_GOAL', id: g.id })} className="text-ink-muted/50 hover:text-rose-600 shrink-0" aria-label="Delete goal">
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        ))}
        {goals.length === 0 && <p className="text-sm text-ink-muted">No goals set yet.</p>}
      </div>

      {adding ? (
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <input
            className="input flex-1"
            placeholder="A God-honoring goal…"
            value={title}
            autoFocus
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <select className="input sm:w-40 capitalize" value={horizon} onChange={(e) => setHorizon(e.target.value as Cadence)}>
            {HORIZONS.map((h) => (
              <option key={h} value={h} className="capitalize">
                {h}
              </option>
            ))}
          </select>
          <button className="btn-primary" onClick={add}>
            Add
          </button>
        </div>
      ) : (
        <button className="btn-ghost mt-3" onClick={() => setAdding(true)}>
          <PlusIcon className="h-4 w-4" /> Add a goal
        </button>
      )}
    </div>
  )
}
