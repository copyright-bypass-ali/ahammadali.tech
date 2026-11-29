# ahammadali.tech

Personal site of **Ahammad Ali (aLi)** — independent developer, AI automation engineer and agentic AI builder from Bangladesh.

Live: https://ahammadali.tech

## Stack

- Next.js 16 (App Router, static export) + React 19 + TypeScript
- Tailwind CSS 4, Lucide icons, self-hosted fonts (Space Grotesk, Inter, IBM Plex Mono)
- Hosted free on Cloudflare Workers static assets (Worker `ahammadali-tech`, `wrangler.jsonc`, `worker.js` redirects `www` to the main domain)

## Edit content

Everything you would normally change lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `src/data/site.ts` | Name, roles, contact numbers, GitHub link, navigation |
| `src/data/projects.ts` | Projects. Add one object and it gets a card and its own page at `/work/<slug>/` |
| `src/data/skills.ts` | Technologies, grouped, and which projects use them |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

Regenerate the favicon PNGs and the social share image (`public/og.png`) after changing the brand:

```bash
node scripts/make-images.mjs   # needs Playwright with Chromium installed
```

## Deploy (Cloudflare Workers Builds)

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Custom domains on the Worker: `ahammadali.tech` and `www.ahammadali.tech`

Every push to `main` rebuilds and redeploys.
