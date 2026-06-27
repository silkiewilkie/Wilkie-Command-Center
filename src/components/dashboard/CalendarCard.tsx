import { Link } from 'react-router-dom'
import { useCalendar } from '../../hooks/useCalendar'
import { SectionTitle } from '../common/ui'
import { CalendarIcon } from '../common/Icons'

function formatEventTime(start: string, allDay: boolean): string {
  const d = new Date(start)
  const day = d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
  if (allDay) return day
  return `${day} · ${d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}`
}

export function CalendarCard() {
  const { configured, connected, events, loading, error, connect } = useCalendar()

  // Not configured at all → stay quiet; the Integrations page invites setup.
  if (!configured) return null

  return (
    <section>
      <SectionTitle>Upcoming schedule</SectionTitle>
      <div className="card p-4">
        {!connected ? (
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-ink-muted">Connect Google Calendar to see your next two weeks.</p>
            <button className="btn-secondary" onClick={connect}>
              <CalendarIcon className="h-4 w-4" /> Connect
            </button>
          </div>
        ) : loading ? (
          <p className="text-sm text-ink-muted">Loading your calendar…</p>
        ) : error ? (
          <p className="text-sm text-rose-600">{error}</p>
        ) : events.length === 0 ? (
          <p className="text-sm text-ink-muted">Nothing on the calendar for the next two weeks.</p>
        ) : (
          <ul className="divide-y divide-parchment-deep">
            {events.map((e) => (
              <li key={e.id} className="flex items-center gap-3 py-2">
                <CalendarIcon className="h-4 w-4 text-blue-400 shrink-0" />
                <span className="flex-1 text-sm text-ink truncate">{e.summary}</span>
                <span className="text-xs text-ink-muted shrink-0">{formatEventTime(e.start, e.allDay)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-2 text-right">
          <Link to="/integrations" className="text-xs text-ink-muted hover:text-ink">
            Calendar settings
          </Link>
        </div>
      </div>
    </section>
  )
}
