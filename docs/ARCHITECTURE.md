# System Architecture

This portfolio is a React 19 + TypeScript application built with Vite, statically prerendered for **16** public routes at build time, and paired with a Vercel serverless API (`/api/chat`) for the **Ask Prajin AI** assistant.

## Overall System Architecture

```mermaid
flowchart LR
  Visitor["Visitor / Browser"] --> Edge["Vercel Edge CDN"]
  Crawler["Search Engine Crawler"] --> Edge
  Edge -->|"GET / & 15 subpaths"| Prerender["16 Prerendered HTML Routes + Static Assets"]
  Edge -->|"POST /api/chat"| API["Vercel Serverless: api/chat.ts"]
  Prerender --> App["React 19 + React Router 7 SPA"]
  App -->|"Portfolio, Project & Article Data"| Data["profile.ts, articles.ts, architecture.ts, dialogue.ts"]
  App -->|"Interactive Graphs"| Flow["@xyflow/react (Architecture.tsx)"]
  App -->|"POST /api/chat"| API
  API -->|"8 req/min/IP HMAC"| Redis["Upstash Redis REST"]
  API -->|"Primary LLM"| Groq["Groq Chat Completions"]
  API -->|"Fallback / Policy"| KB["knowledge.ts + dialogue.ts"]
```

## Frontend Architecture

- **Routing (`src/routes/index.tsx`)**: Uses `createBrowserRouter` on HTTP(S) and `createHashRouter` on `file:`. `Home` and `NotFound` are eagerly loaded; `About`, `Articles`, `Skills`, `Education`, `Lab`, `Resume`, `Contact`, `Experience`, `Zenvlo`, `BlueKode`, `Projects`, and `CaseStudy` are lazy-loaded via `import.meta.glob("../pages/*.tsx")`.
- **Shell & State (`src/layouts/Shell.tsx`)**: Manages navigation, `Ctrl/Cmd + K` command palette (`Commands` context), theme persistence (`useTheme.ts`), route slide transitions (`useSlide.ts`, `AnimatePresence initial={false}`), scroll reveals (`useReveals.ts`), SEO tag syncing (`seo.ts`), and `Assistant.tsx`.
- **Content & Rendering**:
  - `src/data/profile.ts`: Personal info, roles, internship details (`Zenvlo`, `BlueKode Academy`), projects (`Zenvlo CRM`, `RepoDecode`, `Nexcript`, `SprintHive`), skills, and workflows.
  - `src/pages/About.tsx`: Displays the `800×800` WebP portrait (`prajin-m-software-developer.webp`) and engineering timeline.
  - `src/pages/CaseStudy.tsx` & `src/components/Showcase.tsx`: Project details, screenshot galleries, and `ProjectActions`.
  - `src/components/ResumeReader.tsx`: Lazy-loaded PDF viewer (`react-pdf` + `pdfjs-dist`).

## Interactive Architecture Visualization (`Architecture.tsx` + `src/data/architecture.ts`)

- Powered by `@xyflow/react` (`ReactFlow`, `Background`, `MarkerType`) using static, project-specific `maps` (`parts`, `steps`, `edges`) for all 4 projects (`Zenvlo CRM`, `RepoDecode`, `Nexcript`, `SprintHive`).
- Supports node selection, neighbor highlighting, guided step-by-step playback (`Play`/`Pause`), zoom in/out, fit view, reset, and fullscreen modal expansion (`Expanded`).

## Ask Prajin AI Lifecycle

```mermaid
sequenceDiagram
  actor Visitor
  participant UI as Assistant.tsx
  participant Local as dialogue.ts
  participant API as api/chat.ts
  participant Redis as Upstash Redis
  participant Groq as Groq API

  Visitor->>UI: Enter question
  UI->>Local: resolve(question, last 4 anchors)
  Local-->>UI: Fallback answer + topic/focus
  UI->>API: POST /api/chat { question, history }
  API->>API: Validate origin, JSON, length, blocked()
  alt Blocked / injection / out-of-scope
    API-->>UI: 200 { source: "policy", answer }
  else Valid query
    API->>Redis: INCR + EXPIRE (8 req/min/IP HMAC)
    API->>Groq: POST /openai/v1/chat/completions (facts + context)
    alt Provider OK & output passes validation
      Groq-->>API: Model Markdown
      API-->>UI: 200 { source: "groq", answer }
    else Missing key, limit, timeout, or unsafe output
      API-->>UI: 200/429/503 { source: "portfolio", answer: resolved.answer }
    end
  end
  UI-->>Visitor: Render safe Markdown
```

## Technical Article Lifecycle

- **Source (`src/data/articles.ts`)**: Stores typed `TechnicalArticle` entries (currently 2 DEV Community articles for Nexcript and RepoDecode) sorted reverse-chronologically by `publishedIso`, with `getArticleForProject(projectSlug)` linking articles to project case studies.
- **Listing & SEO (`src/pages/Articles.tsx`)**: Renders article cards with cover images (`public/images/articles/*.webp`), metadata, tags, external links, and embedded `CollectionPage` + `TechArticle` JSON-LD. `/articles` is included in `public/sitemap.xml` and prerendered into `dist/articles/index.html`.
