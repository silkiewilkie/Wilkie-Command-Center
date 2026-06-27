import { useState } from 'react'
import { useApp } from '../state/AppContext'
import { PageHeader, SectionTitle, VerseBlock } from '../components/common/ui'
import { PlusIcon, TrashIcon } from '../components/common/Icons'
import { uid } from '../lib/id'
import type { IdentityRole } from '../types'

export function FoundationPage() {
  const { data, dispatch } = useApp()
  const f = data.foundation

  const [mission, setMission] = useState(f.missionStatement ?? '')
  const [word, setWord] = useState(f.wordOfYear ?? '')
  const [year, setYear] = useState(String(f.year ?? new Date().getFullYear()))
  const [verseRef, setVerseRef] = useState(f.verseOfYear?.reference ?? '')
  const [verseText, setVerseText] = useState(f.verseOfYear?.text ?? '')
  const [newValue, setNewValue] = useState('')

  const saveMission = () => dispatch({ type: 'UPDATE_FOUNDATION', patch: { missionStatement: mission.trim() } })
  const saveWord = () => dispatch({ type: 'UPDATE_FOUNDATION', patch: { wordOfYear: word.trim(), year: Number(year) || undefined } })
  const saveVerse = () =>
    dispatch({
      type: 'UPDATE_FOUNDATION',
      patch: {
        verseOfYear: verseRef.trim()
          ? { reference: verseRef.trim(), text: verseText.trim() || undefined, translation: 'ESV' }
          : undefined,
      },
    })

  function addValue() {
    if (!newValue.trim()) return
    dispatch({ type: 'UPDATE_FOUNDATION', patch: { coreValues: [...f.coreValues, newValue.trim()] } })
    setNewValue('')
  }
  function removeValue(i: number) {
    dispatch({ type: 'UPDATE_FOUNDATION', patch: { coreValues: f.coreValues.filter((_, idx) => idx !== i) } })
  }

  function addRole() {
    const role: IdentityRole = { id: uid('role'), label: '' }
    dispatch({ type: 'UPDATE_FOUNDATION', patch: { rolesIdentity: [...f.rolesIdentity, role] } })
  }
  function updateRole(id: string, patch: Partial<IdentityRole>) {
    dispatch({
      type: 'UPDATE_FOUNDATION',
      patch: { rolesIdentity: f.rolesIdentity.map((r) => (r.id === id ? { ...r, ...patch } : r)) },
    })
  }
  function removeRole(id: string) {
    dispatch({ type: 'UPDATE_FOUNDATION', patch: { rolesIdentity: f.rolesIdentity.filter((r) => r.id !== id) } })
  }

  return (
    <div>
      <PageHeader title="Foundation" subtitle="The bedrock you build every domain upon. Fill it in over time." />

      {/* Mission */}
      <div className="card p-5">
        <SectionTitle>Life mission</SectionTitle>
        <p className="text-sm text-ink-muted mb-3">Why has God put you here? What is the aim of your one life?</p>
        <textarea
          className="input min-h-[100px] font-serif leading-relaxed"
          placeholder="To glorify God by…"
          value={mission}
          onChange={(e) => setMission(e.target.value)}
          onBlur={saveMission}
        />
      </div>

      {/* Verse + word of the year */}
      <div className="card p-5 mt-4">
        <SectionTitle>Verse & word for the year</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-1">
            <label className="label">Word of the year</label>
            <input className="input" placeholder="e.g. Abide" value={word} onChange={(e) => setWord(e.target.value)} onBlur={saveWord} />
          </div>
          <div className="sm:col-span-1">
            <label className="label">Year</label>
            <input className="input" value={year} onChange={(e) => setYear(e.target.value)} onBlur={saveWord} />
          </div>
        </div>
        <div className="mt-3">
          <label className="label">Verse reference</label>
          <input className="input" placeholder="e.g. John 15:5" value={verseRef} onChange={(e) => setVerseRef(e.target.value)} onBlur={saveVerse} />
        </div>
        <div className="mt-3">
          <label className="label">Verse text (optional)</label>
          <textarea className="input min-h-[80px] font-serif" placeholder="Paste the verse text…" value={verseText} onChange={(e) => setVerseText(e.target.value)} onBlur={saveVerse} />
        </div>
        {f.verseOfYear?.text && <VerseBlock verse={f.verseOfYear} className="mt-3" />}
      </div>

      {/* Core values */}
      <div className="card p-5 mt-4">
        <SectionTitle>Core values</SectionTitle>
        <div className="flex flex-wrap gap-2 mb-3">
          {f.coreValues.map((val, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 rounded-full bg-parchment-deep px-3 py-1.5 text-sm text-ink">
              {val}
              <button onClick={() => removeValue(i)} className="text-ink-muted hover:text-rose-600" aria-label="Remove value">
                ×
              </button>
            </span>
          ))}
          {f.coreValues.length === 0 && <p className="text-sm text-ink-muted">No values added yet.</p>}
        </div>
        <div className="flex gap-2">
          <input
            className="input flex-1"
            placeholder="A value to live by…"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addValue()}
          />
          <button className="btn-secondary" onClick={addValue}>
            <PlusIcon className="h-4 w-4" /> Add
          </button>
        </div>
      </div>

      {/* Roles & identity */}
      <div className="card p-5 mt-4">
        <SectionTitle>Roles & identity in Christ</SectionTitle>
        <p className="text-sm text-ink-muted mb-3">Who has God made you to be? Name the role, then the truth that anchors it.</p>
        <div className="space-y-3">
          {f.rolesIdentity.map((r) => (
            <div key={r.id} className="rounded-xl bg-parchment-deep/40 p-3">
              <div className="flex gap-2">
                <input
                  className="input flex-1"
                  placeholder="Role, e.g. Husband to Taylor"
                  value={r.label}
                  onChange={(e) => updateRole(r.id, { label: e.target.value })}
                />
                <button onClick={() => removeRole(r.id)} className="text-ink-muted/60 hover:text-rose-600 px-1" aria-label="Remove role">
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
              <input
                className="input mt-2"
                placeholder="The truth in Christ that anchors this role…"
                value={r.truthInChrist ?? ''}
                onChange={(e) => updateRole(r.id, { truthInChrist: e.target.value })}
              />
            </div>
          ))}
        </div>
        <button className="btn-ghost mt-3" onClick={addRole}>
          <PlusIcon className="h-4 w-4" /> Add a role
        </button>
      </div>

      <KeyDatesSection />
    </div>
  )
}

function KeyDatesSection() {
  const { data, dispatch } = useApp()
  const [label, setLabel] = useState('')
  const [month, setMonth] = useState('1')
  const [day, setDay] = useState('1')
  const [yearVal, setYearVal] = useState('')

  function add() {
    if (!label.trim()) return
    dispatch({
      type: 'ADD_KEYDATE',
      keyDate: {
        id: uid('kd'),
        label: label.trim(),
        month: Number(month),
        day: Number(day),
        year: yearVal ? Number(yearVal) : undefined,
        recurring: true,
      },
    })
    setLabel('')
    setYearVal('')
  }

  return (
    <div className="card p-5 mt-4">
      <SectionTitle>Key dates</SectionTitle>
      <p className="text-sm text-ink-muted mb-3">Anniversaries and birthdays that should never sneak up on you.</p>
      <div className="space-y-2 mb-3">
        {data.keyDates.map((kd) => (
          <div key={kd.id} className="flex items-center gap-3 rounded-xl bg-parchment-deep/40 px-3 py-2">
            <span className="text-sm text-ink flex-1">{kd.label}</span>
            <span className="text-xs text-ink-muted">
              {kd.month}/{kd.day}
              {kd.year ? `/${kd.year}` : ''}
            </span>
            <button onClick={() => dispatch({ type: 'DELETE_KEYDATE', id: kd.id })} className="text-ink-muted/50 hover:text-rose-600" aria-label="Delete date">
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        ))}
        {data.keyDates.length === 0 && <p className="text-sm text-ink-muted">No key dates yet.</p>}
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input className="input flex-1" placeholder="e.g. Willow's Birthday" value={label} onChange={(e) => setLabel(e.target.value)} />
        <div className="flex gap-2">
          <input className="input w-16" type="number" min={1} max={12} value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Month" />
          <input className="input w-16" type="number" min={1} max={31} value={day} onChange={(e) => setDay(e.target.value)} aria-label="Day" />
          <input className="input w-24" type="number" placeholder="Year" value={yearVal} onChange={(e) => setYearVal(e.target.value)} aria-label="Origin year" />
          <button className="btn-secondary" onClick={add}>
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
