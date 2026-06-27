import { useRef, useState } from 'react'
import { useApp } from '../state/AppContext'
import { PageHeader, SectionTitle } from '../components/common/ui'
import { exportData, importDataFromFile } from '../data/exportImport'
import { storage } from '../data/storage'
import { createDefaultData } from '../data/defaults'
import { todayIso, formatRelative } from '../lib/dates'

export function DataPage() {
  const { data, dispatch } = useApp()
  const fileRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState(data.meta.ownerName ?? '')
  const [message, setMessage] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  function handleExport() {
    exportData(data)
    dispatch({ type: 'MARK_BACKUP' })
    setMessage('Backup downloaded.')
  }

  async function handleImport(file: File) {
    try {
      const imported = await importDataFromFile(file)
      dispatch({ type: 'SET_DATA', data: imported })
      setMessage('Backup restored successfully.')
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not import that file.')
    }
  }

  function handleReset() {
    const fresh = createDefaultData(todayIso())
    storage.clear()
    dispatch({ type: 'RESET', data: fresh })
    setConfirmReset(false)
    setMessage('All data has been reset.')
  }

  const counts = {
    examen: data.examenEntries.length,
    reviews: data.reviews.length,
    goals: data.goals.length,
    actions: data.actions.length,
  }

  return (
    <div>
      <PageHeader title="Data & Backup" subtitle="Your reflections live in this browser. Keep them safe." />

      {message && <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800">{message}</div>}

      <div className="card p-5">
        <SectionTitle>Your name</SectionTitle>
        <div className="flex gap-2">
          <input className="input flex-1" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          <button className="btn-secondary" onClick={() => dispatch({ type: 'SET_OWNER_NAME', name: name.trim() })}>
            Save
          </button>
        </div>
      </div>

      <div className="card p-5 mt-4">
        <SectionTitle>Backup & restore</SectionTitle>
        <p className="text-sm text-ink-muted mb-3">
          Last backup: {formatRelative(data.meta.lastBackupAt)}. Export regularly — clearing your browser would otherwise
          erase everything.
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={handleExport}>
            Export backup (.json)
          </button>
          <button className="btn-secondary" onClick={() => fileRef.current?.click()}>
            Import backup
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleImport(file)
              e.target.value = ''
            }}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          <Stat label="Examens" value={counts.examen} />
          <Stat label="Reviews" value={counts.reviews} />
          <Stat label="Goals" value={counts.goals} />
          <Stat label="Actions" value={counts.actions} />
        </div>
      </div>

      <div className="card p-5 mt-4 border-rose-200">
        <SectionTitle>Danger zone</SectionTitle>
        <p className="text-sm text-ink-muted mb-3">This permanently erases all your data in this browser. Export a backup first.</p>
        {confirmReset ? (
          <div className="flex gap-2">
            <button className="btn bg-rose-600 text-white hover:bg-rose-700" onClick={handleReset}>
              Yes, erase everything
            </button>
            <button className="btn-ghost" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          </div>
        ) : (
          <button className="btn-secondary text-rose-700" onClick={() => setConfirmReset(true)}>
            Reset all data
          </button>
        )}
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-parchment-deep/50 py-3">
      <p className="font-serif text-2xl text-ink">{value}</p>
      <p className="text-xs text-ink-muted">{label}</p>
    </div>
  )
}
