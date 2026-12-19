<div align="center">

<img src="./docs/assets/portfolio-logo.svg" alt="Prajin M logo" width="64" height="64" />

# Prajin M

### Software & AI Developer

**Building scalable software, intelligent applications and meaningful digital experiences.**

[![Live Portfolio](https://img.shields.io/badge/Portfolio-prajindev.vercel.app-22D3EE?style=flat-square&logo=vercel&logoColor=white)](https://prajindev.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Prajin_M-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/prajin2k/)
[![GitHub](https://img.shields.io/badge/GitHub-Prajin2k-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Prajin2k)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel_Serverless-000000?style=flat-square&logo=vercel&logoColor=white)
![Groq](https://img.shields.io/badge/Groq_LLM-F55036?style=flat-square)
![Upstash Redis](https://img.shields.io/badge/Upstash_Redis-00E9A3?style=flat-square&logo=redis&logoColor=black)

[Live Website](https://prajindev.vercel.app/) · [Architecture](./docs/ARCHITECTURE.md) · [AI Assistant](./docs/AI_ASSISTANT.md) · [SEO](./docs/SEO.md) · [Testing](./docs/TESTING.md)

</div>

---

## Portfolio Overview

This repository powers the production developer portfolio of **Prajin M** (`https://prajindev.vercel.app/`), a Computer Science and Engineering student at Government College of Technology, Coimbatore (2023–2027) and **Software Developer Intern at Zenvlo**.

Rather than a static personal page, the platform is engineered as a full-stack web application combining:

- **Interactive Case Studies & Developer Lab:** Project showcases with screenshot galleries, `@xyflow/react` architecture diagrams, and an interactive portfolio terminal.
- **Ask Prajin AI Assistant:** A Vercel serverless conversational endpoint (`/api/chat`) powered by Groq LLM inference, Upstash Redis rate limiting, and a deterministic local knowledge-base fallback.
- **Technical SEO & Prerendering:** Build-time static HTML prerendering across 15 public routes, route-specific canonicals, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and Google Search Console ownership verification.
- **Custom PDF Resume Viewer:** Lazy-loaded in-browser resume reader and PDF download powered by `react-pdf`.

---

## Core Features

- **Responsive Multi-Route UI:** 15 indexable routes with lazy-loaded pages, slide transitions, scroll reveals, and a `Ctrl/Cmd + K` command palette.
- **Light & Dark Themes:** Persistent theme switching across all views, diagrams, and branded assets.
- **Animated Interactions:** Homepage role typewriter, staggered viewport-triggered project cards (`framer-motion`), and interactive pointer-tilt cards.
- **Dedicated Project & Experience Pages:** Deep-dive case studies for RepoDecode, Nexcript, SprintHive, and Zenvlo CRM, plus internship timelines for Zenvlo and BlueKode Academy.
- **AI Portfolio Assistant:** Context-aware multi-turn Q&A with typo normalization, ordinal project resolution, strict link allowlisting, and automatic local fallback when the LLM provider is unavailable.
- **Accessibility & Performance:** Verified with `axe-core` WCAG 2.0/2.1 AA checks, reduced-motion support, and code-split bundles.

---

## Featured Projects

| Project | Summary & Architecture | Links |
|---|---|---|
| <img src="./docs/assets/repodecode.svg" alt="RepoDecode logo" width="28" align="absmiddle">&nbsp; **RepoDecode** | AI-powered codebase intelligence platform featuring GitHub/ZIP/folder ingestion, interactive React Flow dependency graphs, Monaco Editor integration, and semantic RAG chat (`React Flow → Node.js / Express → MongoDB Atlas + Gemini Embeddings → Groq LLM`). | [Live Demo](https://repodecode.vercel.app/) · [GitHub](https://github.com/Prajin2k/RepoDecode) |
| <img src="./docs/assets/nexcript.svg" alt="Nexcript logo" width="28" align="absmiddle">&nbsp; **Nexcript** | AI-powered research and document intelligence assistant with magic-byte validated GridFS uploads, PDF.js extraction, Tesseract OCR, summaries, flashcards, MCQ quizzes, and contextual document chat (`React → Express 5 → GridFS + PDF.js / OCR → Groq LLM`). | [Live Demo](https://nexcript.vercel.app/) · [GitHub](https://github.com/Prajin2k/Nexcript) |
| <img src="./docs/assets/sprinthive.svg" alt="SprintHive logo" width="28" align="absmiddle">&nbsp; **SprintHive** | Full-stack Agile project management SaaS with multi-tenant workspaces, Kanban boards, sprint planning, bug tracking, 5-role RBAC, real-time Socket.IO sync, analytics/PDF reports, and private Cloudinary attachments. | [Live Demo](https://sprinthive.vercel.app/) · [GitHub](https://github.com/Prajin2k/SprintHive) |

---

## Professional Experience

### <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/zenvlo-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./docs/assets/zenvlo-light.svg"><img alt="Zenvlo logo" src="./docs/assets/zenvlo-light.svg" width="32" align="absmiddle"></picture>&nbsp; Zenvlo — Software Developer Intern

**November 2026 – Present · Remote**

Contributing to **Zenvlo CRM**, a multi-tenant SaaS CRM platform uniting sales, customer support, and project delivery:

- Connected React and TypeScript views to NestJS REST APIs, PostgreSQL migrations (TypeORM), and Redis-backed services.
- Contributed to the CRM AI assistant (applying tenant-boundary and record-level permission checks), support tickets, Kanban tasks, milestones, PDF quotes, reports, and weighted sales forecasting.
- Added notes, advanced filters, and keyboard shortcuts; fixed validation bugs and tested access rules and workflows with Jest and Playwright.

### BlueKode Academy — Web Development Intern

**April – May 2026 · Coimbatore**

- Built **Nexcript**, a responsive AI research assistant, during full-stack development and generative AI training using React, Express REST APIs, MongoDB, JWT authentication, PDF extraction, OCR, and Groq.

---

## Application Screenshots

All screenshots below were captured from the live production deployment at `https://prajindev.vercel.app/`.

<table>
  <tr>
    <td width="50%">
      <strong>Homepage (Desktop)</strong><br/>
      <img src="./docs/screenshots/home-desktop.png" alt="Portfolio desktop homepage" />
    </td>
    <td width="50%">
      <strong>Projects Showcase</strong><br/>
      <img src="./docs/screenshots/projects.png" alt="Projects showcase page" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Project Case Study (RepoDecode)</strong><br/>
      <img src="./docs/screenshots/project-repodecode.png" alt="RepoDecode project case study page" />
    </td>
    <td width="50%">
      <strong>Professional Experience</strong><br/>
      <img src="./docs/screenshots/experience.png" alt="Professional experience timeline" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Technical Skills</strong><br/>
      <img src="./docs/screenshots/skills.png" alt="Technical skills page" />
    </td>
    <td width="50%">
      <strong>Resume Viewer &amp; Download</strong><br/>
      <img src="./docs/screenshots/resume.png" alt="Resume preview and download page" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Ask Prajin AI Assistant</strong><br/>
      <img src="./docs/screenshots/ai-assistant.png" alt="Ask Prajin AI assistant answering technical skills" />
    </td>
    <td width="50%">
      <strong>Mobile Responsive Homepage</strong><br/>
      <img src="./docs/screenshots/home-mobile.png" alt="Mobile responsive portfolio homepage" width="260" />
    </td>
  </tr>
</table>

---

## System Architecture

```mermaid
flowchart LR
  Visitor["Visitor / Recruiter"] --> Edge["Vercel Edge CDN"]
  Crawler["Search Engine Crawler"] --> Edge
  Edge -->|"GET / & 14 subpaths"| Static["Prerendered HTML (dist/)"]
  Edge -->|"POST /api/chat"| API["Vercel Serverless: api/chat.ts"]
  Static --> React["React 19 + React Router 7 SPA"]
  React --> Data["src/data/profile.ts + dialogue.ts"]
  React -->|"POST /api/chat"| API
  API -->|"8 req/min/IP HMAC"| Redis["Upstash Redis REST"]
  API -->|"Primary LLM"| Groq["Groq Chat Completions"]
  API -->|"Fallback / Policy"| KB["src/data/knowledge.ts + dialogue.ts"]
```

For component organization, state management, and routing details, see [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

---

## Technology Stack

| Category | Technologies |
|---|---|
| **Languages** | TypeScript, JavaScript, HTML5, CSS3 |
| **Frontend** | React 19, React Router 7, Tailwind CSS v4, Lucide React, React Markdown, React PDF (`pdfjs-dist`), `@xyflow/react` |
| **Animation** | Framer Motion, CSS keyframes & IntersectionObserver reveals |
| **Serverless Backend** | Vercel Serverless Functions (`api/chat.ts`, Node.js HTTP) |
| **AI Integration** | Groq Chat Completions API (`openai/gpt-oss-20b` default), deterministic local NLU fallback (`dialogue.ts`) |
| **Security & Rate Limiting** | Upstash Redis REST (`/multi-exec` HMAC-hashed IP limiter), fail-closed hosted protection, `safeLinks` allowlist, prompt-injection filtering |
| **SEO** | Static prerendering (`prerender.mjs` + Playwright), Schema.org JSON-LD (`Person`, `WebSite`, `ProfilePage`, `SoftwareApplication`), `sitemap.xml`, `robots.txt` |
| **Testing & Quality** | ESLint 9, TypeScript (`tsc`), Playwright Core, `axe-core`, Node `assert` (`api-check.mjs`, `dialogue-check.mjs`, `groq-ui-check.mjs`) |
| **Deployment** | Vercel (GitHub `main` auto-deploy) |

---

## AI Assistant & SEO Overview

- **AI Assistant ([docs/AI_ASSISTANT.md](./docs/AI_ASSISTANT.md)):** Submits user questions and up to 4 sanitized prior anchors to `POST /api/chat`. When `GROQ_API_KEY` is configured and within Upstash/Groq limits, Groq generates grounded Markdown from `facts`; on missing keys, timeouts, or rate limits, the endpoint returns verified answers from `dialogue.ts` without exposing internal error codes.
- **SEO & Discoverability ([docs/SEO.md](./docs/SEO.md)):** Serves 15 statically prerendered routes with unique titles, descriptions, canonical URLs, Open Graph/Twitter cards, geometric `P` favicons, and Google Search Console ownership verification (`public/google677a61f04be6063b.html`).

---

## Project Directory Structure

```text
Portfolio/
├── api/
│   └── chat.ts                  # Vercel serverless AI endpoint, Upstash rate limiter & Groq client
├── docs/
│   ├── ARCHITECTURE.md          # System, routing, and component architecture
│   ├── AI_ASSISTANT.md          # Chat API contract, NLU context & fallback design
│   ├── SEO.md                   # Metadata, JSON-LD, prerendering & GSC setup
│   ├── TESTING.md               # Validation scripts & verified evidence
│   ├── assets/                  # Official SVG logos for README rendering
│   └── screenshots/             # Production WebP/PNG screenshots
├── public/
│   ├── logos/                   # Official project & Zenvlo SVG logos
│   ├── favicon.* / apple-touch-icon.png
│   ├── og-image.png             # 1200x630 social preview image
│   ├── google677a61f04be6063b.html
│   ├── robots.txt
│   └── sitemap.xml              # 15 canonical public routes
├── src/
│   ├── components/              # Assistant, Architecture, CardSequence, Showcase, ResumeReader, etc.
│   ├── data/                    # profile.ts, knowledge.ts, dialogue.ts, seo.ts, architecture.ts
│   ├── hooks/                   # useTheme.ts, useSlide.ts, useReveals.ts
│   ├── layouts/Shell.tsx        # Navigation, command palette, theme, SEO sync & Assistant
│   ├── pages/                   # Home, About, Experience, Projects, CaseStudy, Skills, Education, Lab, Resume, Contact
│   └── routes/index.tsx         # React Router configuration
├── index.html                   # Root HTML, favicon links & Schema.org JSON-LD @graph
├── prerender.mjs                # Post-build Chromium prerenderer for 15 sitemap routes
├── vite.config.ts               # Vite build + local /api/chat dev/preview middleware
├── vercel.json                  # Serverless maxDuration & SPA fallback rewrite
└── package.json
```

---

## Local Development

**Prerequisites:** Node.js 22+ and npm.

1. **Clone and install dependencies:**
   ```bash
   git clone https://github.com/Prajin2k/Portfolio.git
   cd Portfolio
   npm ci
   ```
2. **Configure environment variables (optional for local UI; required for live Groq):**
   ```bash
   cp .env.example .env.local
   ```
3. **Start the development server (includes `/api/chat` middleware):**
   ```bash
   npm run dev
   ```
4. **Lint, type-check, build (with prerendering), and preview:**
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   npm run preview
   ```

### Environment Variables

All variables below are **server-side only** (never prefix with `VITE_`). When `GROQ_API_KEY` is omitted locally, `/api/chat` logs `missing_key` on the server and responds with verified local knowledge-base answers.

| Variable | Required | Purpose |
|---|---|---|
| `GROQ_API_KEY` | Required for live LLM | Groq API bearer token for `/api/chat` |
| `GROQ_MODEL` | Optional | Groq model ID (defaults to `openai/gpt-oss-20b` in `api/chat.ts`) |
| `UPSTASH_REDIS_REST_URL` | Required on Vercel | Upstash Redis REST endpoint for 8 req/min IP rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Required on Vercel | Upstash Redis REST bearer token |

---

## Testing, Deployment & Limitations

- **Testing & Accessibility:** Verified with `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm run test` (`check.mjs` across 16 routes + `axe-core`), `api-check.mjs`, `dialogue-check.mjs`, `groq-ui-check.mjs`, and `npm run check:groq`. See [docs/TESTING.md](./docs/TESTING.md).
- **Deployment:** Auto-deploys from `main` on Vercel (`https://prajindev.vercel.app/`), serving prerendered static routes alongside the `api/chat.ts` serverless function (`maxDuration: 20`).
- **Known Limitations:** Live AI responses depend on Groq availability and free-tier rate limits; hosted `/api/chat` fails closed (`503`) if Upstash Redis is unreachable; Google controls search indexing timing and site-name selection on `*.vercel.app` subdomains.

---

<div align="center">

**Prajin M**  
Software & AI Developer · Software Developer Intern at Zenvlo  
B.E. Computer Science and Engineering — GCT, Coimbatore

[Portfolio](https://prajindev.vercel.app/) · [GitHub](https://github.com/Prajin2k) · [LinkedIn](https://www.linkedin.com/in/prajin2k/)

</div>
