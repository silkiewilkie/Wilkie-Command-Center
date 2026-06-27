// Stable unique IDs via the native crypto API (no uuid dependency).
export function uid(prefix = ''): string {
  const id = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2)
  return prefix ? `${prefix}-${id}` : id
}
