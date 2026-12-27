<div align="center">

<img src="./docs/assets/hero-banner.svg" alt="Prajin M — Software & AI Developer Portfolio" width="100%" />

<br />

[Live Portfolio](https://prajindev.vercel.app/) · [Projects](https://prajindev.vercel.app/projects) · [Articles](https://prajindev.vercel.app/articles) · [Resume](https://prajindev.vercel.app/resume) · [LinkedIn](https://www.linkedin.com/in/prajin2k/) · [GitHub](https://github.com/Prajin2k)

[Architecture](./docs/ARCHITECTURE.md) · [API & AI](./docs/API.md) · [SEO](./docs/SEO.md) · [Performance](./docs/PERFORMANCE.md) · [Security](./docs/SECURITY.md) · [Deployment](./docs/DEPLOYMENT.md) · [Testing](./docs/TESTING.md)

<br />

[![CI](https://github.com/Prajin2k/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Prajin2k/Portfolio/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel_Serverless-000000?style=flat-square&logo=vercel&logoColor=white)
![Groq](https://img.shields.io/badge/Groq_LLM-F55036?style=flat-square)
![Upstash Redis](https://img.shields.io/badge/Upstash_Redis-00E9A3?style=flat-square&logo=redis&logoColor=black)

</div>

---

## Engineering Highlights

| Capability | Verified Implementation |
|---|---|
| **Prerendered Public Routes** | `16` canonical routes statically prerendered into `dist/` via `prerender.mjs` |
| **Featured Projects** | `4` interactive case studies (`RepoDecode`, `Nexcript`, `SprintHive`, `Zenvlo CRM`) |
| **Technical Articles** | `2` published DEV Community deep dives integrated on `/articles` |
| **AI Portfolio Assistant** | `POST /api/chat` backed by Groq (`openai/gpt-oss-20b` default) + `dialogue.ts` fallback |
| **Rate Limiting** | Upstash Redis fixed-window (`8 req/min` per HMAC-SHA256-hashed IP, fail-closed on Vercel) |
| **Architecture Diagrams** | Interactive `@xyflow/react` node graphs with guided playback & fullscreen mode |
| **Structured Data & SEO** | Schema.org `Person`, `WebSite`, `ProfilePage`, `SoftwareApplication`, `CollectionPage`, `TechArticle` |
| **Quality & Accessibility** | ESLint, `tsc --noEmit`, `check.mjs` (`axe-core` WCAG 2.0/2.1 AA), `api-check.mjs`, `dialogue-check.mjs` |

---

## Portfolio Overview

This repository powers the production developer portfolio of **Prajin M** (`https://prajindev.vercel.app/`), a B.E. Computer Science and Engineering student at Government College of Technology, Coimbatore (2023–2027) and **Software Developer Intern at Zenvlo**.

The application is engineered as a full-stack React + TypeScript platform featuring lazy-loaded routes, interactive `@xyflow/react` architecture visualizations, a serverless Groq AI assistant with Upstash Redis rate limiting, a custom PDF resume viewer, technical articles, and build-time static HTML prerendering for search engine crawlers.

---

## Product Screenshots

All screenshots below were captured from the live production deployment at `https://prajindev.vercel.app/`.

<table>
  <tr>
    <td width="50%">
      <strong>Homepage (Dark Theme)</strong><br/>
      <img src="./docs/screenshots/home-desktop.png" alt="Portfolio desktop homepage in dark theme" />
    </td>
    <td width="50%">
      <strong>Homepage (Light Theme)</strong><br/>
      <img src="./docs/screenshots/home-light.png" alt="Portfolio desktop homepage in light theme" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>About &amp; Portrait</strong><br/>
      <img src="./docs/screenshots/about.png" alt="About page with Prajin M portrait" />
    </td>
    <td width="50%">
      <strong>Featured Projects</strong><br/>
      <img src="./docs/screenshots/projects.png" alt="Projects showcase page" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Project Case Study (RepoDecode)</strong><br/>
      <img src="./docs/screenshots/project-repodecode.png" alt="RepoDecode case study page" />
    </td>
    <td width="50%">
      <strong>Interactive Architecture Diagram</strong><br/>
      <img src="./docs/screenshots/architecture.png" alt="Interactive React Flow architecture diagram" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Professional Experience</strong><br/>
      <img src="./docs/screenshots/experience.png" alt="Professional experience timeline" />
    </td>
    <td width="50%">
      <strong>Technical Articles</strong><br/>
      <img src="./docs/screenshots/articles.png" alt="Technical articles listing page" />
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
      <img src="./docs/screenshots/ai-assistant.png" alt="Ask Prajin AI assistant live response" />
    </td>
    <td width="50%">
      <strong>Mobile Responsive Homepage</strong><br/>
      <img src="./docs/screenshots/home-mobile.png" alt="Mobile responsive portfolio homepage" width="240" />
    </td>
  </tr>
</table>

*Note: Demonstration GIFs are omitted because `ffmpeg` is not installed in the build/capture environment.*

---

## Core Features

- **16 Prerendered Public Routes:** Unique titles, meta descriptions, canonicals, Open Graph/Twitter metadata, and visible HTML without requiring JavaScript.
- **Interactive Project Showcases:** Screenshot galleries with fullscreen viewing, `@xyflow/react` architecture explorers with step-by-step playback, and a Developer Lab terminal.
- **Ask Prajin AI:** Grounded conversational Q&A via Groq (`api/chat.ts`), Upstash Redis rate limiting, strict `safeLinks` validation, and deterministic local fallback (`dialogue.ts`).
- **Technical Articles & Resume:** Dedicated `/articles` page with `TechArticle` structured data and `/resume` in-browser PDF viewer + download (`react-pdf`).
- **Theme & Accessibility:** Persistent light/dark theme toggle, `Ctrl/Cmd + K` command palette, `prefers-reduced-motion` support, and `axe-core` WCAG 2.0/2.1 AA verification.

---

## Featured Engineering Projects

| Project | Verified Capabilities & Stack | Links |
|---|---|---|
| <img src="./docs/assets/repodecode.svg" alt="RepoDecode logo" width="28" align="absmiddle">&nbsp; **RepoDecode** | AI codebase intelligence platform with GitHub/ZIP/folder ingestion, semantic retrieval (MongoDB Atlas + Gemini Embeddings), Node.js/Express RAG, Groq LLM chat, Monaco Editor, and interactive React Flow dependency visualization. | [Live](https://repodecode.vercel.app/) · [GitHub](https://github.com/Prajin2k/RepoDecode) · [Article](https://dev.to/prajin2k/how-i-built-repodecode-an-ai-powered-codebase-assistant-using-rag-3ej1) |
| <img src="./docs/assets/nexcript.svg" alt="Nexcript logo" width="28" align="absmiddle">&nbsp; **Nexcript** | AI research and document intelligence platform featuring GridFS uploads, PDF.js text extraction, Tesseract OCR, contextual AI chat, summaries, quizzes, flashcards, and JWT user-scoped document history. | [Live](https://nexcript.vercel.app/) · [GitHub](https://github.com/Prajin2k/Nexcript) · [Article](https://dev.to/prajin2k/how-i-built-nexcript-an-ai-powered-research-assistant-with-mern-ocr-and-llms-25jk) |
| <img src="./docs/assets/sprinthive.svg" alt="SprintHive logo" width="28" align="absmiddle">&nbsp; **SprintHive** | Multi-tenant Agile project management SaaS with Kanban boards, sprint planning, 5-role RBAC, real-time Socket.IO collaboration, private Cloudinary attachments, and analytics/PDF reports. | [Live](https://sprinthive.vercel.app/) · [GitHub](https://github.com/Prajin2k/SprintHive) |

---

## Professional Experience

### <picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/zenvlo-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./docs/assets/zenvlo-light.svg"><img alt="Zenvlo logo" src="./docs/assets/zenvlo-light.svg" width="32" align="absmiddle"></picture>&nbsp; Zenvlo — Software Developer Intern

**November 2026 – Present · Remote**

Contributing to **Zenvlo CRM**, a multi-tenant SaaS CRM platform:

- Connected React and TypeScript views to NestJS REST APIs, PostgreSQL migrations (TypeORM), and Redis-backed services.
- Contributed to the CRM assistant (applying tenant-boundary and record-level permission checks), support tickets, Kanban tasks, milestones, PDF quotes, reports, and sales forecasting.
- Added notes, advanced filters, and keyboard shortcuts; fixed validation bugs and tested access rules and workflows with Jest and Playwright.

### BlueKode Academy — Web Development Intern

**April – May 2026 · Coimbatore**

- Built **Nexcript**, a responsive AI research assistant, during full-stack development and generative AI training using React, Express REST APIs, MongoDB, JWT authentication, PDF extraction, OCR, and Groq.

---

## System & AI Architecture

```mermaid
flowchart LR
  Visitor["Visitor / Browser"] --> Edge["Vercel Edge CDN"]
  Crawler["Search Engine Crawler"] --> Edge
  Edge -->|"GET / & 15 subpaths"| Static["16 Prerendered HTML Routes"]
  Edge -->|"POST /api/chat"| API["Vercel Serverless: api/chat.ts"]
  Static --> React["React 19 + React Router 7"]
  React --> Data["profile.ts · articles.ts · architecture.ts · dialogue.ts"]
  React -->|"POST /api/chat"| API
  API -->|"8 req/min/IP HMAC"| Redis["Upstash Redis REST"]
  API -->|"Primary LLM"| Groq["Groq Chat Completions"]
  API -->|"Fallback / Policy"| KB["knowledge.ts + dialogue.ts"]
```

- **Architecture Deep Dive:** [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) (frontend routing, React Flow graphs, AI sequence diagram, article lifecycle).
- **API & AI Contract:** [docs/API.md](./docs/API.md) (`POST /api/chat` schema, stateless context, `dialogue.ts` fallback, `openai/gpt-oss-20b`).
- **SEO & Prerendering:** [docs/SEO.md](./docs/SEO.md) and [docs/PERFORMANCE.md](./docs/PERFORMANCE.md) (16-route coverage table, Schema.org `@graph`, bundle sizes).
- **Security & Rate Limiting:** [docs/SECURITY.md](./docs/SECURITY.md) (server-side env isolation, fixed-window HMAC limiter, fail-closed `503`, `safeLinks` allowlist).

---

## Technology Stack

| Category | Technologies |
|---|---|
| **Languages** | TypeScript, JavaScript, HTML5, CSS3 |
| **Frontend** | React 19, React Router 7, Tailwind CSS v4, Lucide React, React Markdown, React PDF (`pdfjs-dist`), `@xyflow/react` |
| **Animation** | Framer Motion, CSS keyframes & `IntersectionObserver` reveals |
| **Serverless Backend** | Vercel Serverless Functions (`api/chat.ts`, Node.js HTTP) |
| **AI Integration** | Groq Chat Completions API (`openai/gpt-oss-20b` default), deterministic local NLU fallback (`dialogue.ts`) |
| **Security & Rate Limiting** | Upstash Redis REST (`/multi-exec` HMAC-SHA256 IP limiter), fail-closed hosted protection |
| **SEO & Prerendering** | `prerender.mjs` (Playwright), Schema.org JSON-LD, `sitemap.xml` (16 routes + image entry), `robots.txt` |
| **Testing & CI** | ESLint 9, `tsc --noEmit`, Playwright Core, `axe-core`, Node `assert`, GitHub Actions |
| **Deployment** | Vercel (`main` branch auto-deploy) |

---

## Project Structure

```text
Portfolio/
├── .github/workflows/ci.yml     # Automated lint, type-check, build, prerender & SEO CI
├── api/chat.ts                  # Vercel serverless AI endpoint & Upstash Redis rate limiter
├── docs/                        # Modular documentation, hero banner, social preview & screenshots
├── public/                      # Static assets, SVG logos, favicons, og-image, sitemap.xml, robots.txt
├── src/
│   ├── components/              # Assistant, Architecture, CardSequence, Showcase, ResumeReader, etc.
│   ├── data/                    # profile.ts, articles.ts, knowledge.ts, dialogue.ts, seo.ts, architecture.ts
│   ├── hooks/                   # useTheme.ts, useSlide.ts, useReveals.ts
│   ├── layouts/Shell.tsx        # Navigation, palette, theme, SEO sync & Assistant
│   ├── pages/                   # Home, About, Experience, Projects, CaseStudy, Articles, Skills, Education, Lab, Resume, Contact
│   └── routes/index.tsx         # React Router configuration
├── index.html                   # Root HTML, favicon links & Schema.org JSON-LD @graph
├── prerender.mjs                # Post-build Chromium prerenderer for 16 sitemap routes
├── vercel.json                  # Serverless maxDuration & SPA fallback rewrite
└── package.json
```

---

## Getting Started & Deployment

```bash
git clone https://github.com/Prajin2k/Portfolio.git
cd Portfolio
npm ci
cp .env.example .env.local   # Optional locally; required for live Groq inference
npm run dev                  # Vite dev server + local /api/chat middleware
```

For environment variables (`GROQ_API_KEY`, `GROQ_MODEL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`), build/test commands, and Vercel deployment details, see [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) and [docs/TESTING.md](./docs/TESTING.md).

### Known Limitations

- Live AI answers depend on Groq availability and free-tier quotas; when unavailable, the assistant falls back to verified local `dialogue.ts` responses.
- Hosted `/api/chat` fails closed (`503`) when Upstash Redis is unconfigured or unreachable.
- Search indexing timing and displayed site names on `*.vercel.app` subdomains are controlled by Google Search.

---

<div align="center">

**Prajin M**  
Software & AI Developer · Software Developer Intern at Zenvlo  
B.E. Computer Science and Engineering — Government College of Technology, Coimbatore (2023–2027)

[Portfolio](https://prajindev.vercel.app/) · [GitHub](https://github.com/Prajin2k) · [LinkedIn](https://www.linkedin.com/in/prajin2k/)

</div>
