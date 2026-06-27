import { useState } from 'react'
import { useApp } from '../state/AppContext'
import { useCalendar } from '../hooks/useCalendar'
import { PageHeader, SectionTitle } from '../components/common/ui'
import { DOMAINS } from '../content/domains'
import type { DomainId } from '../types'

export function IntegrationsPage() {
  const { data, dispatch } = useApp()
  const g = data.integrations.google
  const c = data.integrations.clickup

  const [clientId, setClientId] = useState(g?.clientId ?? '')
  const [proxyUrl, setProxyUrl] = useState(c?.proxyUrl ?? '')
  const [defaultList, setDefaultList] = useState(c?.defaultListId ?? '')

  const cal = useCalendar()

  const saveGoogle = () => dispatch({ type: 'UPDATE_INTEGRATIONS', patch: { google: { clientId: clientId.trim() } } })
  const saveClickUpBase = () =>
    dispatch({
      type: 'UPDATE_INTEGRATIONS',
      patch: { clickup: { ...c, proxyUrl: proxyUrl.trim(), defaultListId: defaultList.trim() } },
    })
  const saveDomainList = (id: DomainId, listId: string) =>
    dispatch({
      type: 'UPDATE_INTEGRATIONS',
      patch: {
        clickup: { ...c, domainListMap: { ...(c?.domainListMap ?? {}), [id]: listId.trim() || undefined } },
      },
    })

  return (
    <div>
      <PageHeader title="Integrations" subtitle="Connect the tools you already use. Everything here is optional." />

      {/* Google Calendar */}
      <div className="card p-5">
        <div className="flex items-center justify-between">
          <SectionTitle>Google Calendar</SectionTitle>
          <span className={`text-xs font-medium ${cal.connected ? 'text-emerald-600' : 'text-ink-muted'}`}>
            {cal.connected ? 'Connected' : 'Not connected'}
          </span>
        </div>
        <p className="text-sm text-ink-muted mb-3">
          Read-only. Shows your next two weeks on the dashboard. Create a Google OAuth Client ID (Web) and authorize your
          app’s URL as an origin — see the README.
        </p>
        <label className="label">OAuth Client ID</label>
        <input
          className="input"
          placeholder="xxxxxxxx.apps.googleusercontent.com"
          value={clientId}
          onChange={(e) => setClientId(e.target.value)}
          onBlur={saveGoogle}
        />
        {cal.error && <p className="text-sm text-rose-600 mt-2">{cal.error}</p>}
        <div className="mt-3 flex gap-2">
          {cal.connected ? (
            <button className="btn-secondary" onClick={cal.disconnect}>
              Disconnect
            </button>
          ) : (
            <button className="btn-primary" onClick={cal.connect} disabled={!clientId.trim()}>
              Connect Google Calendar
            </button>
          )}
        </div>
      </div>

      {/* ClickUp */}
      <div className="card p-5 mt-4">
        <SectionTitle>ClickUp</SectionTitle>
        <p className="text-sm text-ink-muted mb-3">
          ClickUp can’t be called from a browser, so this uses a small Cloudflare Worker that holds your personal token
          securely. Deploy the worker in <code>worker/</code> (see README), then paste its URL below.
        </p>
        <label className="label">Worker URL</label>
        <input
          className="input"
          placeholder="https://wcc-clickup-proxy.your-name.workers.dev"
          value={proxyUrl}
          onChange={(e) => setProxyUrl(e.target.value)}
          onBlur={saveClickUpBase}
        />
        <label className="label mt-3">Default list ID (optional)</label>
        <input
          className="input"
          placeholder="901234567"
          value={defaultList}
          onChange={(e) => setDefaultList(e.target.value)}
          onBlur={saveClickUpBase}
        />

        {proxyUrl.trim() && (
          <div className="mt-4">
            <p className="text-sm font-medium text-ink-soft mb-2">Map a ClickUp list to each domain (optional)</p>
            <div className="space-y-2">
              {DOMAINS.map((d) => (
                <div key={d.id} className="flex items-center gap-3">
                  <span className="text-sm text-ink-soft w-24 shrink-0">{d.shortTitle}</span>
                  <input
                    className="input"
                    placeholder="ClickUp list ID"
                    defaultValue={c?.domainListMap?.[d.id] ?? ''}
                    onBlur={(e) => saveDomainList(d.id, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-ink-muted mt-4">
        Privacy: your Google access token is kept only in this browser session; your ClickUp token never leaves the
        Worker. None of your personal data is uploaded by this app.
      </p>
    </div>
  )
}
