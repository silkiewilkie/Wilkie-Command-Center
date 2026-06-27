import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { DomainId } from '../../types'
import { useApp } from '../../state/AppContext'
import { fetchTasks, type ClickUpTask } from '../../integrations/clickup'
import { SectionTitle } from '../common/ui'
import { RefreshIcon, CheckIcon, LinkIcon } from '../common/Icons'

export function ClickUpTasks({ domainId }: { domainId: DomainId }) {
  const { data } = useApp()
  const cfg = data.integrations.clickup
  const listId = cfg?.domainListMap?.[domainId] || cfg?.defaultListId
  const proxyUrl = cfg?.proxyUrl

  const [tasks, setTasks] = useState<ClickUpTask[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!proxyUrl || !listId) return
    setLoading(true)
    setError(null)
    try {
      setTasks(await fetchTasks(proxyUrl, listId))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load ClickUp tasks.')
    } finally {
      setLoading(false)
    }
  }, [proxyUrl, listId])

  useEffect(() => {
    load()
  }, [load])

  // No ClickUp list mapped to this domain → render nothing.
  if (!proxyUrl || !listId) return null

  return (
    <div className="card p-5 mt-4">
      <div className="flex items-center justify-between">
        <SectionTitle>ClickUp tasks</SectionTitle>
        <button className="btn-ghost text-sm" onClick={load} disabled={loading}>
          <RefreshIcon className="h-4 w-4" /> {loading ? 'Loading…' : 'Refresh'}
        </button>
      </div>
      {error ? (
        <p className="text-sm text-rose-600">
          {error}{' '}
          <Link to="/integrations" className="underline">
            Check settings
          </Link>
        </p>
      ) : tasks.length === 0 && !loading ? (
        <p className="text-sm text-ink-muted">No tasks in this list.</p>
      ) : (
        <ul className="divide-y divide-parchment-deep">
          {tasks.map((t) => (
            <li key={t.id} className="flex items-center gap-3 py-2">
              <span
                className={`h-5 w-5 shrink-0 rounded-md border flex items-center justify-center ${
                  t.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-ink-muted/40'
                }`}
              >
                {t.done && <CheckIcon className="h-3.5 w-3.5" />}
              </span>
              <span className={`flex-1 text-sm ${t.done ? 'line-through text-ink-muted' : 'text-ink'}`}>{t.name}</span>
              {t.url && (
                <a href={t.url} target="_blank" rel="noreferrer" className="text-ink-muted/60 hover:text-ink" title="Open in ClickUp">
                  <LinkIcon className="h-4 w-4" />
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
