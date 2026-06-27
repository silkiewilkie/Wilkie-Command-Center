// Cloudflare Worker — ClickUp CORS/token proxy for Wilkie Command Center.
//
// ClickUp's API does not allow browser (cross-origin) calls, so this tiny
// server-to-server proxy fronts it. It holds your ClickUp PERSONAL TOKEN as a
// secret (never exposed to the browser) and adds CORS headers locked to your
// app's origin.
//
// Endpoints (all relative to the Worker URL):
//   GET  /list/:listId/task        -> list tasks in a ClickUp list
//   POST /list/:listId/task        -> create a task  { name, description? }
//
// Deploy:
//   1. cd worker && npx wrangler deploy
//   2. npx wrangler secret put CLICKUP_TOKEN     (paste your pk_... token)
//   3. set ALLOWED_ORIGIN in wrangler.toml to your GitHub Pages origin
//      e.g. https://silkiewilkie.github.io

const CLICKUP_BASE = 'https://api.clickup.com/api/v2'

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

export default {
  async fetch(request, env) {
    const allowed = env.ALLOWED_ORIGIN || '*'
    const reqOrigin = request.headers.get('Origin') || ''
    const origin = allowed === '*' ? '*' : reqOrigin === allowed ? allowed : allowed

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) })
    }

    // Reject unknown origins (defense in depth; CORS already blocks browsers).
    if (allowed !== '*' && reqOrigin && reqOrigin !== allowed) {
      return json({ error: 'Origin not allowed' }, 403, origin)
    }

    if (!env.CLICKUP_TOKEN) {
      return json({ error: 'Worker missing CLICKUP_TOKEN secret' }, 500, origin)
    }

    const url = new URL(request.url)
    const match = url.pathname.match(/^\/list\/([^/]+)\/task$/)
    if (!match) return json({ error: 'Not found' }, 404, origin)
    const listId = match[1]

    const headers = {
      Authorization: env.CLICKUP_TOKEN,
      'Content-Type': 'application/json',
    }

    try {
      if (request.method === 'GET') {
        const res = await fetch(`${CLICKUP_BASE}/list/${listId}/task?archived=false&subtasks=false`, { headers })
        const body = await res.json()
        return json(body, res.status, origin)
      }
      if (request.method === 'POST') {
        const payload = await request.json()
        const res = await fetch(`${CLICKUP_BASE}/list/${listId}/task`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ name: payload.name, description: payload.description || '' }),
        })
        const body = await res.json()
        return json(body, res.status, origin)
      }
      return json({ error: 'Method not allowed' }, 405, origin)
    } catch (err) {
      return json({ error: String(err) }, 502, origin)
    }
  },
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
  })
}
