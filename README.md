# Prajin M · Developer portfolio

React, TypeScript, React Router, Vite, Tailwind, Framer Motion, Lucide and React Flow. The production build uses clean URLs and lazy page imports. The public portfolio and facts fallback work without credentials.

## Run locally

Install Node.js 22.12+ and npm. Open a terminal in the folder containing package.json.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use Ctrl+K or Cmd+K to find a page or action, arrows to select, Enter to run and Esc to close. Type help in either terminal and use Up and Down for history.

## Check and build

```sh
npm run lint
npm run build
npm test
npm run preview
```

Build runs strict TypeScript checks and creates dist/. Preview serves that folder. The test script starts its own local server. It uses a bundled headless Chromium on Linux x64. On Windows PowerShell, set the installed browser path before testing.

```powershell
$env:CHROME = "C:\Program Files\Google\Chrome\Application\chrome.exe"
npm test
```

On macOS or other platforms set CHROME to a compatible Chromium executable. The test harness disables the Chromium sandbox for container compatibility. Run it only on trusted local builds in an isolated development environment. It writes hero.png and mobile.png to the current directory.

For an optional offline review copy run npm run portable. Open portable/index.html in a browser. Only this file-based version uses hash URLs to avoid requiring a web server. Use the complete source for Vercel so the server function is included.

## Route map

| URL | Content |
| --- | --- |
| / | Introduction, terminal and work previews |
| /about | Background and development approach |
| /experience | Internship timeline |
| /experience/zenvlo | Nine interactive contributions |
| /experience/bluekode | MERN and AI training |
| /projects | Search and combined filters |
| /projects/ai-codebase-assistant | RepoDecode — AI Codebase Assistant |
| /projects/ai-research-assistant | Nexcript — AI Research Assistant |
| /projects/zenvlo-crm | Company contribution overview |
| /projects/sprint-hive | Project planning |
| /skills?skill=NestJS | Technology explorer with experience links |
| /education | Degree and learning interests |
| /lab | Terminal, REST simulation and illustrative architecture |
| /resume | PDF preview and download |
| /contact | Email draft and copy controls |
| Other paths | Custom missing page |

## Customize

- Edit src/data/profile.ts for core content, navigation, skills, project metadata and experience. RepoDecode and Nexcript use explicit slugs to preserve deep links. Other slugs derive from lowercase titles with spaces replaced by hyphens. Keep project order aligned with flows, lessons, skills usage indexes and references in page components. Update check.mjs if routes change.
- Page-specific text lives in src/pages. Update route registration in src/routes/index.tsx, page descriptions in src/layouts/Shell.tsx and static social metadata in index.html. The metadata is updated in the browser. Social crawlers without JavaScript see the default head. Add canonical URLs and a sitemap when a production domain is chosen.
- Edit theme variables in src/styles/site.css. The canvas in src/components/Terrain.tsx draws the landscape. Theme preference stays in browser storage.
- Replace src/assets/Prajin_M_Resume.pdf to update the viewer and both download links. React-PDF renders the PDF directly on desktop and mobile. The old preview image is unused. Review the résumé phone number, email and academic details before public hosting. No certificates, company source code or internal screenshots are included.
- Contact validates input and launches a mailto draft using the visitor's email application. No delivery is claimed. Clipboard access requires a secure context or localhost. The lab simulates one task in memory. It never contacts a real API.

## Vercel

Import the extracted project folder into your own repository, then import that repository into Vercel. Select the directory containing package.json as root, use the Vite preset, Node 22, npm ci, npm run build and output dist. Keep vercel.json at the root for direct visits to nested routes. Configure the server settings below for live chat. Review a private preview before public deployment. Refresh /experience/zenvlo and /projects/ai-codebase-assistant and check /resume. The résumé and website both use /in/prajin2k/.

## Assets

The supplied résumé PDF includes a clickable LinkedIn profile. Inter is bundled locally via Fontsource. Lucide and Simple Icons supply interface and technology icons. Brand marks belong to their respective owners. Project art is illustrative.

## December 2026 refinements

The public identity is Software & AI Developer. Employment details remain in the Experience pages and updated résumé. The motion rules at the end of src/styles/site.css work with src/hooks/useReveals.ts. The observer animates visible page content once and disconnects on teardown. Reduced motion keeps content visible without the decorative animation. Run npm run portable followed by node offline.mjs to check the standalone HTML. The offline check writes light.png.

## Production handoff

- Use the project root as extracted. Dependencies are pinned in package-lock.json and installed locally, including the testing and build tools. This package omits generated bundles, machine-specific dependencies and QA screenshots.
- The case studies link to [RepoDecode](https://repodecode.vercel.app) and [Nexcript](https://nexcript.vercel.app). Both keep their original portfolio URLs.
- Vercel serves existing static assets directly and rewrites client routes to index.html. Keep the api directory alongside src.
- Before sharing publicly, review the updated résumé because the phone number and email are visible in the PDF and its mobile preview. The web profile links to https://www.linkedin.com/in/prajin2k/ as confirmed.
- To test the optional local HTML version, run npm run portable before node offline.mjs. Standard Vercel deployment only requires npm run build.

## Project links and motion

Edit the projects array in src/data/profile.ts. The url field is a repository, demo is an optional public deployment, and privateRepo suppresses GitHub links. Keep the slug stable to preserve bookmarks. The same actions render on the home previews, gallery and detail pages.

Run npm run build followed by node motion-check.mjs for the additional Chromium navigation checks. The test samples transforms during route transitions, checks the sticky header, and intercepts external tabs to test isolation without relying on third-party availability. For the portable preview use npm run portable and node offline.mjs. See VALIDATION.md for the release review.

## Animation verification

After npm run build, run node animation-check.mjs. This checks title mutations and deletion, page revisits, project staggering and replay, deferred cards, viewport effects, mobile direct loads and reduced motion against a local preview. See VALIDATION.md for results. To adjust the role cycle edit src/components/Typewriter.tsx and the titles in src/data/profile.ts. Card timings are in src/components/CardSequence.tsx.

## Ask Prajin AI
 
See GROQ.md for setup. Run npm run check:groq after adding your key to verify a live response.

Use Node 22.12+ and run `npm ci` in the extracted root. For live answers copy .env.example to .env.local (PowerShell `Copy-Item .env.example .env.local`). Set GROQ_API_KEY there and optionally change GROQ_MODEL to a supported Groq chat model. Restart `npm run dev` after changes. Vite runs the site and POST /api/chat on one origin. For a production build run `npm run build`, then `npm run preview`. Ask about RepoDecode and verify the response source in the network inspector. The downloadable HTML always uses portfolio facts when opened from disk.

Use server-only settings. Never prefix secrets with VITE_ or commit .env.local. For Vercel, after approval, import the full project with the settings above. In Project Settings → Environment Variables set GROQ_API_KEY, optionally GROQ_MODEL, and both UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN from an Upstash Redis database with read/write access. Enable automatic system variables so VERCEL=1. Scope to Preview and Production as needed. Create a new preview after changing variables. Before promoting it, refresh nested routes and verify chat, provider usage, Redis counters and fallback on that preview.

Local development uses in-memory counters unless both Redis values are configured. Hosted live replies require Redis. Each client gets eight model attempts per minute. The app stores chat in component memory and sends the current question and up to four prior questions or project names to the server. The server reconstructs the focus locally. Groq receives the current question, resolved topic, public facts and up to four filtered prior questions or project references capped at 160 characters each. Redis stores short-lived counters keyed by a hash of the client address. Review provider retention terms and configure account spending limits before enabling public access.

## Maintaining the showcases

Edit src/components/Showcase.tsx for captions, src/assets/showcase for public WebP images, src/data/architecture.ts for simulation steps and src/data/knowledge.ts for assistant facts. Keep private materials out of all four. Run `node api-check.mjs` for isolated handler tests. After building, run `node showcase-check.mjs` without live credentials to test fallback and create browser screenshots in evidence/.

## Conversation regression tests

Run npm ci and npm run build. With no Groq key configured, run node dialogue-check.mjs for Chromium checks against a local production preview. Set CHROME to your installed browser binary on Windows. Results overwrite dialogue-results.json. Run node api-check.mjs for simulated provider and rate limit tests. See GROQ.md for the current report and ASSISTANT.md for the previous upgrade. VALIDATION.md records the prior showcase release.

## Resume verification

Run npm run build followed by node resume-check.mjs to exercise the production viewer in Chromium. The worker is served from the build assets or embedded in the optional portable HTML. The displayed percentage is relative to the fitted document width. The default 100% fits the page. See RESUME.md for results.
