import type { AppData } from '../types'
import { migrate } from './migrations'

// JSON backup: the exported file IS the backup. Import validates loosely and
// migrates to the current schema.

export function exportData(data: AppData): void {
  const stamp = new Date().toISOString().slice(0, 10)
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `wilkie-command-center-${stamp}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export async function importDataFromFile(file: File): Promise<AppData> {
  const text = await file.text()
  const parsed = JSON.parse(text)
  if (typeof parsed !== 'object' || parsed === null || typeof parsed.schemaVersion !== 'number') {
    throw new Error('This file does not look like a Command Center backup.')
  }
  return migrate(parsed)
}
