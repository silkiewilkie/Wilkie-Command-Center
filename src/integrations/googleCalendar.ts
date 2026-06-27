// Client-side Google Calendar (read-only) via Google Identity Services.
// No backend: the access token is obtained in the browser and kept only in
// sessionStorage. The Calendar REST API is CORS-enabled for bearer tokens.

const GIS_SRC = 'https://accounts.google.com/gsi/client'
const SCOPE = 'https://www.googleapis.com/auth/calendar.readonly'
const TOKEN_KEY = 'wcc.google.token'

export interface CalendarEvent {
  id: string
  summary: string
  start: string // ISO datetime or date
  allDay: boolean
  htmlLink?: string
}

interface StoredToken {
  accessToken: string
  expiresAt: number // epoch ms
}

// ---- GIS script loading -----------------------------------------------------

let gisPromise: Promise<void> | null = null

function loadGis(): Promise<void> {
  if (gisPromise) return gisPromise
  gisPromise = new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${GIS_SRC}"]`)) {
      resolve()
      return
    }
    const s = document.createElement('script')
    s.src = GIS_SRC
    s.async = true
    s.defer = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('Failed to load Google Identity Services.'))
    document.head.appendChild(s)
  })
  return gisPromise
}

// ---- Token storage ----------------------------------------------------------

function readToken(): StoredToken | null {
  try {
    const raw = sessionStorage.getItem(TOKEN_KEY)
    if (!raw) return null
    const t = JSON.parse(raw) as StoredToken
    if (t.expiresAt <= Date.now()) return null
    return t
  } catch {
    return null
  }
}

function writeToken(t: StoredToken) {
  sessionStorage.setItem(TOKEN_KEY, JSON.stringify(t))
}

export function isConnected(): boolean {
  return readToken() !== null
}

export function disconnect(): void {
  sessionStorage.removeItem(TOKEN_KEY)
}

// ---- Auth -------------------------------------------------------------------

/** Request an access token (opens Google's consent popup as needed). */
export async function connect(clientId: string): Promise<void> {
  if (!clientId) throw new Error('Add your Google OAuth Client ID first.')
  await loadGis()
  const google = (window as any).google
  if (!google?.accounts?.oauth2) throw new Error('Google Identity Services unavailable.')

  await new Promise<void>((resolve, reject) => {
    const client = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPE,
      callback: (resp: any) => {
        if (resp.error) {
          reject(new Error(resp.error_description || resp.error))
          return
        }
        const expiresAt = Date.now() + (Number(resp.expires_in) || 3600) * 1000 - 60_000
        writeToken({ accessToken: resp.access_token, expiresAt })
        resolve()
      },
    })
    client.requestAccessToken({ prompt: readToken() ? '' : 'consent' })
  })
}

// ---- Calendar data ----------------------------------------------------------

export async function listUpcomingEvents(maxDays = 14, maxResults = 10): Promise<CalendarEvent[]> {
  const token = readToken()
  if (!token) throw new Error('not-connected')

  const timeMin = new Date().toISOString()
  const timeMax = new Date(Date.now() + maxDays * 24 * 60 * 60 * 1000).toISOString()
  const params = new URLSearchParams({
    timeMin,
    timeMax,
    singleEvents: 'true',
    orderBy: 'startTime',
    maxResults: String(maxResults),
  })
  const res = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events?${params}`, {
    headers: { Authorization: `Bearer ${token.accessToken}` },
  })
  if (res.status === 401) {
    disconnect()
    throw new Error('not-connected')
  }
  if (!res.ok) throw new Error(`Calendar request failed (${res.status}).`)
  const data = await res.json()
  return (data.items ?? []).map((e: any) => ({
    id: e.id,
    summary: e.summary || '(no title)',
    start: e.start?.dateTime || e.start?.date,
    allDay: !e.start?.dateTime,
    htmlLink: e.htmlLink,
  }))
}
