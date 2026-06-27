import { FlowRunner } from '../components/review/FlowRunner'
import { getFlow } from '../content/flows'

export function ExamenPage() {
  return <FlowRunner flow={getFlow('daily')} />
}
