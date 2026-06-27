import { useParams, Navigate } from 'react-router-dom'
import { FlowRunner } from '../components/review/FlowRunner'
import { getFlow } from '../content/flows'
import type { Cadence } from '../types'

const VALID: Cadence[] = ['weekly', 'monthly', 'quarterly', 'annual']

export function ReviewPage() {
  const { cadence } = useParams<{ cadence: string }>()
  if (!cadence || !VALID.includes(cadence as Cadence)) return <Navigate to="/" replace />
  return <FlowRunner flow={getFlow(cadence as Cadence)} />
}
