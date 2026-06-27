import { createContext, useContext, useEffect, useReducer, useRef, type ReactNode } from 'react'
import type { AppData } from '../types'
import { storage } from '../data/storage'
import { reducer, type Action } from './reducer'

interface AppContextValue {
  data: AppData
  dispatch: React.Dispatch<Action>
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, dispatch] = useReducer(reducer, undefined as unknown as AppData, () => storage.load())

  // Persist on every change, debounced so rapid typing doesn't thrash storage.
  const timer = useRef<number | null>(null)
  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => storage.save(data), 250)
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [data])

  // Flush immediately when the tab is hidden/closed (important on mobile).
  useEffect(() => {
    const flush = () => storage.save(data)
    window.addEventListener('visibilitychange', flush)
    window.addEventListener('pagehide', flush)
    return () => {
      window.removeEventListener('visibilitychange', flush)
      window.removeEventListener('pagehide', flush)
    }
  }, [data])

  return <AppContext.Provider value={{ data, dispatch }}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
