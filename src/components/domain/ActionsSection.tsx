import { useState } from 'react'
import type { DomainId, DomainScope, NextAction } from '../../types'
import { useApp } from '../../state/AppContext'
import { isOverdue } from '../../state/selectors'
import { uid } from '../../lib/id'
import { todayIso, formatDate } from '../../lib/dates'
import { createTask } from '../../integrations/clickup'
import { CheckIcon, PlusIcon, TrashIcon, LinkIcon } from '../common/Icons'

export function ActionRow({ action }: { action: NextAction }) {
  const { data, dispatch } = useApp()
  const overdue = isOverdue(action)

  const cfg = data.integrations.clickup
  const listId =
    action.domainId !== 'general' ? cfg?.domainListMap?.[action.domainId as DomainId] || cfg?.defaultListId : cfg?.defaultListId
  const canSend = Boolean(cfg?.proxyUrl && listId)
  const [sending, setSending] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function sendToClickUp() {
    if (!cfg?.proxyUrl || !listId) return
    setSending('sending')
    try {
      await createTask(cfg.proxyUrl, listId, action.title)
      setSending('sent')
    } catch {
      setSending('error')
    }
  }

  return (
    <div className="flex items-center gap-3 py-2">
      <button
        onClick={() => dispatch({ type: 'TOGGLE_ACTION', id: action.id })}
        className={`h-6 w-6 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
          action.status === 'done' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-ink-muted/40 hover:border-gold'
        }`}
        aria-label={action.status === 'done' ? 'Mark open' : 'Mark done'}
      >
        {action.status === 'done' && <CheckIcon className="h-4 w-4" />}
      </button>
      <div className="flex-1 min-w-0">
        <p className={`text-sm ${action.status === 'done' ? 'line-through text-ink-muted' : 'text-ink'}`}>{action.title}</p>
        {action.dueDate && (
          <p className={`text-xs ${overdue ? 'text-rose-600 font-medium' : 'text-ink-muted'}`}>
            {overdue ? 'Overdue · ' : 'Due '}
            {formatDate(action.dueDate)}
          </p>
        )}
      </div>
      {canSend && (
        <button
          onClick={sendToClickUp}
          disabled={sending === 'sending' || sending === 'sent'}
          className={`shrink-0 text-xs ${sending === 'sent' ? 'text-emerald-600' : sending === 'error' ? 'text-rose-600' : 'text-ink-muted/60 hover:text-ink'}`}
          title="Send to ClickUp"
        >
          {sending === 'sent' ? '✓ Sent' : sending === 'sending' ? '…' : <LinkIcon className="h-4 w-4" />}
        </button>
      )}
      <button
        onClick={() => dispatch({ type: 'DELETE_ACTION', id: action.id })}
        className="text-ink-muted/50 hover:text-rose-600 shrink-0"
        aria-label="Delete action"
      >
        <TrashIcon className="h-4 w-4" />
      </button>
    </div>
  )
}

export function ActionsSection({ domainId }: { domainId: DomainScope }) {
  const { data, dispatch } = useApp()
  const [title, setTitle] = useState('')
  const [due, setDue] = useState('')
  const actions = data.actions.filter((a) => a.domainId === domainId).sort((a, b) => Number(a.status === 'done') - Number(b.status === 'done'))

  function add() {
    if (!title.trim()) return
    const action: NextAction = {
      id: uid('act'),
      domainId,
      title: title.trim(),
      status: 'open',
      dueDate: due || undefined,
      createdAt: todayIso(),
    }
    dispatch({ type: 'ADD_ACTION', action })
    setTitle('')
    setDue('')
  }

  return (
    <div>
      <div className="divide-y divide-parchment-deep">
        {actions.map((a) => (
          <ActionRow key={a.id} action={a} />
        ))}
        {actions.length === 0 && <p className="text-sm text-ink-muted py-2">No next actions yet.</p>}
      </div>
      <div className="mt-3 flex flex-col sm:flex-row gap-2">
        <input
          className="input flex-1"
          placeholder="A concrete next step…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
        />
        <input className="input sm:w-40" type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        <button className="btn-secondary" onClick={add}>
          <PlusIcon className="h-4 w-4" /> Add
        </button>
      </div>
    </div>
  )
}
