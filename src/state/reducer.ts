import type {
  AppData,
  DomainId,
  DomainState,
  Foundation,
  Goal,
  IntegrationsConfig,
  KeyDate,
  NextAction,
  ReviewEntry,
  ExamenEntry,
} from '../types'

const now = () => new Date().toISOString()

export type Action =
  | { type: 'SET_DATA'; data: AppData }
  | { type: 'RESET'; data: AppData }
  | { type: 'SET_OWNER_NAME'; name: string }
  | { type: 'MARK_BACKUP' }
  | { type: 'UPDATE_FOUNDATION'; patch: Partial<Foundation> }
  | { type: 'UPDATE_INTEGRATIONS'; patch: Partial<IntegrationsConfig> }
  | { type: 'UPDATE_DOMAIN'; domainId: DomainId; patch: Partial<DomainState> }
  | { type: 'ADD_GOAL'; goal: Goal }
  | { type: 'UPDATE_GOAL'; id: string; patch: Partial<Goal> }
  | { type: 'DELETE_GOAL'; id: string }
  | { type: 'ADD_ACTION'; action: NextAction }
  | { type: 'UPDATE_ACTION'; id: string; patch: Partial<NextAction> }
  | { type: 'TOGGLE_ACTION'; id: string }
  | { type: 'DELETE_ACTION'; id: string }
  | { type: 'SAVE_REVIEW'; review: ReviewEntry; touchedDomains: DomainId[] }
  | { type: 'SAVE_EXAMEN'; examen: ExamenEntry }
  | { type: 'ADD_KEYDATE'; keyDate: KeyDate }
  | { type: 'UPDATE_KEYDATE'; id: string; patch: Partial<KeyDate> }
  | { type: 'DELETE_KEYDATE'; id: string }

function touch(data: AppData): AppData {
  return { ...data, meta: { ...data.meta, updatedAt: now() } }
}

export function reducer(state: AppData, action: Action): AppData {
  switch (action.type) {
    case 'SET_DATA':
    case 'RESET':
      return action.data

    case 'SET_OWNER_NAME':
      return touch({ ...state, meta: { ...state.meta, ownerName: action.name } })

    case 'MARK_BACKUP':
      return { ...state, meta: { ...state.meta, lastBackupAt: now() } }

    case 'UPDATE_FOUNDATION':
      return touch({ ...state, foundation: { ...state.foundation, ...action.patch } })

    case 'UPDATE_INTEGRATIONS':
      return touch({ ...state, integrations: { ...state.integrations, ...action.patch } })

    case 'UPDATE_DOMAIN': {
      const prev = state.domains[action.domainId] ?? {}
      return touch({
        ...state,
        domains: { ...state.domains, [action.domainId]: { ...prev, ...action.patch } },
      })
    }

    case 'ADD_GOAL':
      return touch({ ...state, goals: [action.goal, ...state.goals] })

    case 'UPDATE_GOAL':
      return touch({
        ...state,
        goals: state.goals.map((g) =>
          g.id === action.id
            ? {
                ...g,
                ...action.patch,
                updatedAt: now(),
                completedAt: action.patch.status === 'done' ? g.completedAt ?? now() : g.completedAt,
              }
            : g,
        ),
      })

    case 'DELETE_GOAL':
      return touch({ ...state, goals: state.goals.filter((g) => g.id !== action.id) })

    case 'ADD_ACTION':
      return touch({ ...state, actions: [action.action, ...state.actions] })

    case 'UPDATE_ACTION':
      return touch({
        ...state,
        actions: state.actions.map((a) => (a.id === action.id ? { ...a, ...action.patch } : a)),
      })

    case 'TOGGLE_ACTION':
      return touch({
        ...state,
        actions: state.actions.map((a) =>
          a.id === action.id
            ? a.status === 'open'
              ? { ...a, status: 'done', completedAt: now() }
              : { ...a, status: 'open', completedAt: undefined }
            : a,
        ),
      })

    case 'DELETE_ACTION':
      return touch({ ...state, actions: state.actions.filter((a) => a.id !== action.id) })

    case 'SAVE_REVIEW': {
      const exists = state.reviews.some((r) => r.id === action.review.id)
      const reviews = exists
        ? state.reviews.map((r) => (r.id === action.review.id ? action.review : r))
        : [action.review, ...state.reviews]
      const domains = { ...state.domains }
      const ts = now()
      for (const id of action.touchedDomains) {
        domains[id] = { ...(domains[id] ?? {}), lastReviewedAt: ts }
      }
      return touch({ ...state, reviews, domains })
    }

    case 'SAVE_EXAMEN': {
      const exists = state.examenEntries.some((e) => e.id === action.examen.id)
      const examenEntries = exists
        ? state.examenEntries.map((e) => (e.id === action.examen.id ? action.examen : e))
        : [action.examen, ...state.examenEntries]
      return touch({ ...state, examenEntries })
    }

    case 'ADD_KEYDATE':
      return touch({ ...state, keyDates: [...state.keyDates, action.keyDate] })

    case 'UPDATE_KEYDATE':
      return touch({
        ...state,
        keyDates: state.keyDates.map((k) => (k.id === action.id ? { ...k, ...action.patch } : k)),
      })

    case 'DELETE_KEYDATE':
      return touch({ ...state, keyDates: state.keyDates.filter((k) => k.id !== action.id) })

    default:
      return state
  }
}
