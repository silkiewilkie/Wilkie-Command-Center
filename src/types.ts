// ============================================================================
// Wilkie Command Center — data model
//
// Two kinds of data live in this app:
//   1. AUTHORED CONTENT (DomainDef, Prompt, VerseRef, flows) — lives in
//      src/content/*.ts as TypeScript source. Revisable in code; never stored.
//   2. USER DATA (AppData and everything it contains) — lives in localStorage
//      as a single JSON document. Portable via export/import.
//
// Saved responses snapshot their prompt text so old journal entries stay
// readable even after the authored prompts are edited.
// ============================================================================

export type SchemaVersion = 2

// ----------------------------- Cadence --------------------------------------

export type Cadence = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'annual'

export const CADENCES: Cadence[] = ['daily', 'weekly', 'monthly', 'quarterly', 'annual']

// ----------------------------- Domains --------------------------------------

export type DomainId =
  | 'soul'
  | 'husband'
  | 'father'
  | 'extended-family'
  | 'work'
  | 'church'
  | 'finances'
  | 'friendships'
  | 'health'
  | 'rest'
  | 'growth'
  | 'mission'

export type DomainScope = DomainId | 'general'

/** A Scripture reference, with optional full text pasted inline (ESV). */
export interface VerseRef {
  reference: string // "John 15:5"
  text?: string // the verse text, pasted in (no Bible API dependency)
  translation?: string // "ESV"
}

/** Authored definition of a domain (lives in src/content/domains.ts). */
export interface DomainDef {
  id: DomainId
  title: string // "Personal Spiritual Life (Soul)"
  shortTitle: string // "Soul"
  tagline: string // one-line gospel framing
  stewardshipQuestion: string // the searching question for this domain
  description: string // a paragraph of pastoral framing
  accent: string // tailwind-ish accent token used for tiles
  anchorVerses: VerseRef[]
  examenPrompts: string[] // domain-specific reflection prompts
}

/** User-editable state per domain (stored in localStorage). */
export interface DomainState {
  currentFocus?: string // the one thing in this domain right now
  vision?: string // longer-term desired state
  notes?: string
  lastReviewedAt?: string // ISO timestamp — drives freshness indicators
}

// ----------------------------- Foundation -----------------------------------

export interface IdentityRole {
  id: string
  label: string // "Husband to Taylor"
  truthInChrist?: string // gospel identity statement
}

export interface Foundation {
  missionStatement?: string
  coreValues: string[]
  rolesIdentity: IdentityRole[]
  verseOfYear?: VerseRef
  wordOfYear?: string
  year?: number
}

// ----------------------------- Goals & Actions ------------------------------

export type GoalStatus = 'active' | 'done' | 'paused' | 'dropped'

export interface Goal {
  id: string
  domainId: DomainScope
  title: string
  detail?: string
  horizon: Cadence // the time horizon for this goal
  status: GoalStatus
  targetDate?: string // ISO date (optional)
  scriptureAnchor?: VerseRef
  createdAt: string
  updatedAt: string
  completedAt?: string
}

export type ActionStatus = 'open' | 'done'

export interface NextAction {
  id: string
  domainId: DomainScope
  goalId?: string // optional link to a Goal
  title: string
  status: ActionStatus
  dueDate?: string // ISO date
  createdAt: string
  completedAt?: string
}

// ----------------------------- Reviews & Examen -----------------------------

/** A saved answer to one prompt within a flow. Self-describing via promptText. */
export interface PromptResponse {
  promptId: string
  promptText: string // snapshot so history stays readable after edits
  domainId?: DomainScope // present when the prompt is domain-scoped
  value: string
  rating?: number // optional 1-5 self-assessment
}

/** A completed review of a given cadence (weekly / monthly / quarterly / annual). */
export interface ReviewEntry {
  id: string
  cadence: Exclude<Cadence, 'daily'>
  date: string // ISO date the review was done
  periodLabel: string // "2026-W26" | "2026-06" | "2026-Q2" | "2026"
  responses: PromptResponse[]
  domainScores?: Partial<Record<DomainId, number>> // optional 1-5 per domain
  createdAt: string
}

/** Daily examen — its own lighter, higher-volume type (Ignatian/gospel shape). */
export interface ExamenEntry {
  id: string
  date: string // ISO date (one per day expected)
  responses: PromptResponse[]
  createdAt: string
}

// ----------------------------- Key Dates ------------------------------------

export interface KeyDate {
  id: string
  label: string // "Wedding Anniversary"
  month: number // 1-12
  day: number // 1-31
  year?: number // origin year, to compute the "Nth" occurrence
  recurring: boolean
  domainId?: DomainScope
}

// ----------------------------- Root ----------------------------------------

export interface AppMeta {
  createdAt: string
  updatedAt: string
  lastBackupAt?: string
  ownerName?: string
}

export interface AppData {
  schemaVersion: SchemaVersion
  meta: AppMeta
  foundation: Foundation
  domains: Partial<Record<DomainId, DomainState>>
  goals: Goal[]
  actions: NextAction[]
  reviews: ReviewEntry[]
  examenEntries: ExamenEntry[]
  keyDates: KeyDate[]
  integrations: IntegrationsConfig
}

// ----------------------------- Integrations ---------------------------------

// Non-secret configuration only. Secrets are never stored here:
//  - the Google access token lives in sessionStorage (see integrations/googleCalendar)
//  - the ClickUp personal token lives only in the Cloudflare Worker, never the client
export interface IntegrationsConfig {
  google?: {
    clientId?: string
  }
  clickup?: {
    proxyUrl?: string
    defaultListId?: string
    domainListMap?: Partial<Record<DomainId, string>>
  }
}

// ----------------------------- Authored flows -------------------------------

export type FlowStepDef =
  | { kind: 'prompt'; id: string; text: string; helper?: string; scripture?: VerseRef; input: 'text' | 'rating' | 'text+rating' }
  | { kind: 'domainLoop'; id: string; text: string; helper?: string; domains?: DomainId[]; input: 'text' | 'rating' | 'text+rating' }
  | { kind: 'synthesis'; id: string; field: SynthField; label: string; helper?: string; scripture?: VerseRef }
  | { kind: 'domainScores'; id: string; label: string; helper?: string }
  | { kind: 'reviewActions'; id: string; label: string; helper?: string }

export type SynthField = 'gratitude' | 'repentance' | 'consolation' | 'desolation' | 'intention' | 'highlights'

export interface FlowDef {
  cadence: Cadence
  title: string
  subtitle: string
  intro: string
  introVerse?: VerseRef
  steps: FlowStepDef[]
}
