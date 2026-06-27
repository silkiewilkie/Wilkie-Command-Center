// ClickUp client — talks to the Cloudflare Worker proxy (see worker/).
// The proxy injects the personal token and adds CORS, so the browser never
// sees the token and never calls ClickUp directly.

export interface ClickUpTask {
  id: string
  name: string
  status: string
  url?: string
  done: boolean
}

function base(proxyUrl: string): string {
  return proxyUrl.replace(/\/$/, '')
}

export async function fetchTasks(proxyUrl: string, listId: string): Promise<ClickUpTask[]> {
  const res = await fetch(`${base(proxyUrl)}/list/${listId}/task`)
  if (!res.ok) throw new Error(`ClickUp request failed (${res.status}).`)
  const data = await res.json()
  return (data.tasks ?? []).map((t: any) => ({
    id: t.id,
    name: t.name,
    status: t.status?.status ?? '',
    url: t.url,
    done: (t.status?.type ?? '') === 'closed' || (t.status?.type ?? '') === 'done',
  }))
}

export async function createTask(
  proxyUrl: string,
  listId: string,
  name: string,
  description?: string,
): Promise<ClickUpTask> {
  const res = await fetch(`${base(proxyUrl)}/list/${listId}/task`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description }),
  })
  if (!res.ok) throw new Error(`Could not create ClickUp task (${res.status}).`)
  const t = await res.json()
  return { id: t.id, name: t.name, status: t.status?.status ?? '', url: t.url, done: false }
}
