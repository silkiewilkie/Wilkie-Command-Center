# Wilkie Command Center

A personal life-stewardship dashboard — built to help you lead every domain of
your life with **intentionality, humility, and boldness**, and to be the man God
created you to be.

> “Whatever you do, work heartily, as for the Lord and not for men.” — Colossians 3:23

## What it does

- **12 domains of stewardship** — Soul, Husband, Father, Extended Family, Work,
  Church, Finances, Friendships, Health, Rest, Personal Growth, and Mission —
  each with gospel framing, anchor Scripture (ESV), and reflection prompts.
- **Guided review rhythms** — Daily Examen, Weekly, Monthly, Quarterly, and
  Annual reviews as step-by-step prompted flows that save dated journal entries.
- **Goals & next actions** per domain.
- **An at-a-glance dashboard** — domain freshness, upcoming key dates (with a
  countdown to your anniversary), open actions, your verse/word of the year, and
  gentle nudges when a review is due.
- **A Foundation page** — mission, core values, identity in Christ, and your
  verse/word for the year.

## Your data

Everything is stored privately in your browser (`localStorage`) — nothing is ever
uploaded. Use **Data & Backup** to export a JSON backup regularly, and import it
on another device or after clearing your browser.

## Running it locally

```bash
npm install
npm run dev        # open the printed URL
npm run build      # produce the static site in dist/
npm run preview    # preview the production build
```

## Deploying (GitHub Pages)

Pushing to the deploy branch builds and publishes via GitHub Actions
(`.github/workflows/deploy.yml`). In the repo: **Settings → Pages → Build and
deployment → GitHub Actions**. Keep the repository **private** so the authored
content stays private; your personal data never leaves your browser regardless.

The Vite `base` is set to `/Wilkie-Command-Center/` to match the Pages subpath.
Change it in `vite.config.ts` if you use a custom domain.

## Integrations (optional)

Everything below is optional — the app is fully usable without any of it. Your
personal data never leaves your browser; integrations only pull in outside data.

### Trends & printable export (no setup)

- **Trends** charts your 1–5 domain scores over time, drawn from your reviews.
- On any saved entry (History → an entry) you can **Print** (use your browser's
  "Save as PDF") or **Download Markdown** to keep or share a review.

### Google Calendar (read-only, no backend)

Shows your next two weeks on the dashboard. Runs entirely in your browser.

1. In the [Google Cloud Console](https://console.cloud.google.com/), create a
   project, enable the **Google Calendar API**, and configure the OAuth consent
   screen (External; add yourself as a test user).
2. Create an **OAuth client ID** of type **Web application**. Under *Authorized
   JavaScript origins* add your app's origin, e.g. `https://silkiewilkie.github.io`
   (and `http://localhost:5173` for local dev).
3. Copy the Client ID into **Integrations → Google Calendar** in the app and
   click **Connect**.

The access token is stored only in your browser session; nothing is uploaded.

### ClickUp (via a small Cloudflare Worker)

ClickUp's API can't be called from a browser (no CORS), so a tiny free Worker
fronts it and holds your token securely.

1. Get a ClickUp **personal token** (ClickUp → Settings → Apps → API Token,
   starts with `pk_`).
2. Deploy the worker:
   ```bash
   cd worker
   npx wrangler deploy
   npx wrangler secret put CLICKUP_TOKEN     # paste your pk_... token
   ```
   Set `ALLOWED_ORIGIN` in `worker/wrangler.toml` to your app's origin first.
3. In **Integrations → ClickUp**, paste the Worker URL, an optional default
   list ID, and (optionally) map a ClickUp list ID to each domain. You can then
   see a domain's ClickUp tasks and push local next-actions to ClickUp.

Find a list ID from its ClickUp URL (`.../li/<listId>`) or the ClickUp API.

## Maintaining the content

The pastoral content is plain data, easy to revise:

- `src/content/domains.ts` — the 12 domains, their framing, verses, and prompts
- `src/content/flows.ts` — the step-by-step review/examen flows
- `src/content/scripture.ts` — the Scripture (ESV) used throughout
