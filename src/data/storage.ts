import type { AppData } from '../types'
import { createDefaultData } from './defaults'
import { migrate } from './migrations'

// Single source of truth for persistence. All reads/writes go through this
// adapter so the backend can later be swapped (IndexedDB, file, Drive) without
// touching app code.

const STORAGE_KEY = 'wcc.v1'

export interface StorageAdapter {
  load(): AppData
  save(data: AppData): void
  clear(): void
}

class LocalStorageAdapter implements StorageAdapter {
  load(): AppData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return createDefaultData(new Date().toISOString())
      const parsed = JSON.parse(raw)
      return migrate(parsed)
    } catch (err) {
      console.error('Failed to load app data; starting fresh.', err)
      return createDefaultData(new Date().toISOString())
    }
  }

  save(data: AppData): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (err) {
      console.error('Failed to save app data.', err)
    }
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY)
  }
}

export const storage: StorageAdapter = new LocalStorageAdapter()

// ---- In-progress flow drafts (separate from the main document) -------------

const DRAFT_PREFIX = 'wcc.draft.'

export function loadDraft<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(DRAFT_PREFIX + key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function saveDraft<T>(key: string, value: T): void {
  try {
    localStorage.setItem(DRAFT_PREFIX + key, JSON.stringify(value))
  } catch {
    /* ignore quota errors for drafts */
  }
}

export function clearDraft(key: string): void {
  localStorage.removeItem(DRAFT_PREFIX + key)
}
