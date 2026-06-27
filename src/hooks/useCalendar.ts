import { useCallback, useEffect, useState } from 'react'
import { useApp } from '../state/AppContext'
import * as gcal from '../integrations/googleCalendar'
import type { CalendarEvent } from '../integrations/googleCalendar'

export function useCalendar() {
  const { data } = useApp()
  const clientId = data.integrations.google?.clientId
  const [connected, setConnected] = useState(gcal.isConnected())
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!gcal.isConnected()) {
      setConnected(false)
      setEvents([])
      return
    }
    setLoading(true)
    setError(null)
    try {
      const ev = await gcal.listUpcomingEvents(14, 8)
      setEvents(ev)
      setConnected(true)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Failed to load calendar.'
      if (msg === 'not-connected') {
        setConnected(false)
        setEvents([])
      } else {
        setError(msg)
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const connect = useCallback(async () => {
    setError(null)
    try {
      await gcal.connect(clientId ?? '')
      setConnected(true)
      await refresh()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not connect to Google.')
    }
  }, [clientId, refresh])

  const disconnect = useCallback(() => {
    gcal.disconnect()
    setConnected(false)
    setEvents([])
  }, [])

  useEffect(() => {
    if (gcal.isConnected()) refresh()
  }, [refresh])

  return { configured: Boolean(clientId), connected, events, loading, error, connect, disconnect, refresh }
}
