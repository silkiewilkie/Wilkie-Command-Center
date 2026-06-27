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

## Maintaining the content

The pastoral content is plain data, easy to revise:

- `src/content/domains.ts` — the 12 domains, their framing, verses, and prompts
- `src/content/flows.ts` — the step-by-step review/examen flows
- `src/content/scripture.ts` — the Scripture (ESV) used throughout
