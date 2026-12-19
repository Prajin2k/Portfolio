# Testing & Verification

The repository includes static checks, API handler unit/transport tests, local and live Groq verification, and Playwright browser suites.

## Available Commands

| Command | Script | Purpose |
|---|---|---|
| `npm run lint` | `eslint src` | Lints TypeScript/React source files |
| `npx tsc --noEmit` | TypeScript compiler | Type-checks `src/` and `api/` |
| `npm run build` | `tsc && vite build && node prerender.mjs` | Builds production bundle and prerenders 15 routes |
| `npm run test` | `node check.mjs` | Visits all 16 routes in Chromium, runs `axe-core` WCAG 2.0/2.1 AA checks, verifies galleries, Lab `@xyflow/react` connections, theme toggle, mobile layout, and resume download |
| `node api-check.mjs` | `api-check.mjs` | Tests `/api/chat` input validation, refusal/injection handling, availability policy, simulated Groq errors/timeouts, leak suppression, local rate limits, hosted fail-closed `503`, and simulated Upstash Redis limits |
| `node groq-ui-check.mjs` | `groq-ui-check.mjs` | Tests Assistant UI in Chromium with intercepted Groq `200`, `401`, `429`, network failures, and status-text suppression |
| `node dialogue-check.mjs` | `dialogue-check.mjs` | Exercises 142 dialogue cases (typos, synonyms, availability, project ordinals, follow-ups, refusals, mobile minimize/clear) |
| `npm run check:groq` | `node groq-check.mjs` | Sends a live multi-turn request through Vite `/api/chat` middleware to Groq |

## Reused & Latest Verification Evidence

- **Full Browser & Accessibility Suite (`npm run test` / `check.mjs`)**: Passed across all 16 routes with `0` `axe-core` WCAG 2.0/2.1 AA violations (`[]`), verified gallery, Lab diagram, theme toggle, mobile responsiveness, and resume download (run on the latest application code at commit `b480c67`).
- **API & Dialogue Suites (`api-check.mjs`, `dialogue-check.mjs`)**: `api-check.mjs` passed all assertions; `dialogue-check.mjs` passed `142/142` fallback cases with `0` console errors (run at commit `a785d9c`; `dialogue.ts` and `api/chat.ts` have not changed since).
- **Lint, Type-Check & Production Build (`npm run lint`, `npx tsc --noEmit`, `npm run build`)**: Passed with `0` errors and `0` warnings in `tsc`/`eslint`, prerendering all 15 sitemap routes into `dist/` (run at commit `0a1a431`).
- **Live Production Verification (`https://prajindev.vercel.app/`)**: Verified raw HTML for `WebSite` JSON-LD, `og:site_name: "Prajin M"`, canonical URLs, `/logos/*.svg`, `/favicon.*`, `/robots.txt`, `/sitemap.xml`, and `/google677a61f04be6063b.html` all returning HTTP `200` (run after commit `0a1a431`).

## Known Verification Limitations

- `lighthouse` CLI was not installed in the local environment; accessibility is verified via `axe-core` in `check.mjs`.
- Automated browser tests run in Chromium; Safari/WebKit was not tested locally.
- Live Groq verification depends on valid `GROQ_API_KEY` and `UPSTASH_REDIS_REST_*` environment variables and provider rate limits.
