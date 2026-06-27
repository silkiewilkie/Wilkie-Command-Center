import type { AppData } from '../types'

// Versioned migrations. When the schema changes, bump CURRENT_VERSION and add a
// migration step keyed by the version you are migrating FROM. Each step takes the
// old document and returns the next version's shape.

export const CURRENT_VERSION = 2

type Migration = (data: any) => any

const migrations: Record<number, Migration> = {
  // v1 → v2: introduce the integrations config block.
  1: (data) => ({ ...data, schemaVersion: 2, integrations: data.integrations ?? {} }),
}

/** Bring a possibly-old document up to the current schema version. */
export function migrate(data: any): AppData {
  let current = data
  while (typeof current?.schemaVersion === 'number' && current.schemaVersion < CURRENT_VERSION) {
    const step = migrations[current.schemaVersion]
    if (!step) break
    current = step(current)
  }
  return current as AppData
}
