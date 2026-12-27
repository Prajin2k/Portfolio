# Developer Onboarding & Deployment

## Prerequisites

- **Node.js**: 22+ (tested on Node `v22.18.0`)
- **Package Manager**: `npm` (uses `package-lock.json`)

## Local Setup & Commands

```bash
git clone https://github.com/Prajin2k/Portfolio.git
cd Portfolio
npm ci
cp .env.example .env.local   # Optional for local UI; required for live Groq
```

| Command | Description |
|---|---|
| `npm run dev` | Starts Vite dev server with local `/api/chat` middleware |
| `npm run lint` | Runs `eslint src` |
| `npx tsc --noEmit` | Runs TypeScript type checking |
| `npm run build` | Runs `tsc && vite build && node prerender.mjs` (16 prerendered routes) |
| `npm run preview` | Serves `dist/` locally with `/api/chat` middleware |
| `npm run test` | Runs Playwright + `axe-core` suite (`check.mjs`) |
| `npm run check:groq` | Tests live `/api/chat` Groq integration |

- **Running without external credentials**: The entire portfolio UI, architecture diagrams, resume viewer, and AI assistant (`source: "portfolio"` local knowledge-base fallback) work locally with empty `.env.local` values.

## Environment Variables (Server-Side Only)

| Variable | Local | Vercel | Purpose |
|---|---|---|---|
| `GROQ_API_KEY` | Optional | Required for live AI | Groq API key |
| `GROQ_MODEL` | Optional | Optional | Defaults to `openai/gpt-oss-20b` |
| `UPSTASH_REDIS_REST_URL` | Optional | Required | Upstash Redis REST URL (`https://*.upstash.io`) |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Required | Upstash Redis REST token |

## Vercel Production Deployment

- **Git Integration**: Pushing to `main` triggers automatic Vercel builds (`npm run build`).
- **Routing (`vercel.json`)**:
  - `api/chat.ts` runs as a serverless function (`maxDuration: 20`).
  - Static prerendered files (`dist/<route>/index.html`) and `public/` assets are served directly; unmatched non-API paths rewrite to `/index.html`.
- **Limitations**: Hosted `/api/chat` requires valid Upstash Redis credentials (fails closed with `503` otherwise) and is subject to Groq rate limits.
