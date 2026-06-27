import type { AppData } from '../types'

// Factory for a fresh, empty app document. Seeded with a couple of known facts
// (owner + anniversary) so the dashboard feels alive on first run. Everything
// here is editable by the user afterward.

export function createDefaultData(nowIso: string): AppData {
  return {
    schemaVersion: 2,
    integrations: {},
    meta: {
      createdAt: nowIso,
      updatedAt: nowIso,
      ownerName: 'Kevin',
    },
    foundation: {
      coreValues: [],
      rolesIdentity: [
        { id: 'role-son', label: 'Son of God', truthInChrist: 'In Christ I am beloved, accepted, and secure — before I do anything.' },
        { id: 'role-husband', label: 'Husband to Taylor' },
        { id: 'role-father', label: 'Father to Willow' },
      ],
    },
    domains: {},
    goals: [],
    actions: [],
    reviews: [],
    examenEntries: [],
    keyDates: [
      { id: 'kd-anniversary', label: 'Wedding Anniversary (Taylor)', month: 4, day: 1, year: 2018, recurring: true, domainId: 'husband' },
    ],
  }
}
