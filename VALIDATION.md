# Prajin M · Portfolio implementation and verification

## Scope

The baseline was Prajin-Portfolio-Animated-Source.zip. The existing route structure, branding, typewriter, cards, navigation, contact flow, Developer Lab, résumé and project destinations are preserved. No commit, push or deployment was made.

### Public case studies

Nine WebP images are included. Three came from [RepoDecode](https://repodecode.vercel.app) (landing, public explanation demo and sign-in), two from [Nexcript](https://nexcript.vercel.app) (sign-in and registration), and four from the [Sprint Hive README](https://github.com/Prajin2k/SprintHive) (landing, dashboard, projects and analytics). Authenticated workspaces were excluded by choice. Zenvlo has a private repository indicator, a conceptual diagram and no screenshots. No Sprint Hive deployment URL was supplied or added.

The galleries support captions, lazy loading, arrows, swipe and fullscreen. The case studies organize the existing project information, challenges and lessons. Architecture views use React Flow with selectable nodes, technology details, pan, zoom, fit, reset, fullscreen and guided steps. Simulations run locally. They do not send real project requests. Public code was reviewed for [RepoDecode](https://github.com/Prajin2k/CodeBase_assistant), [Nexcript](https://github.com/Prajin2k/Ai_Research_Assistant) and Sprint Hive. Both live sites opened to public screens. External account ownership, sign-in and message delivery were outside these tests. LinkedIn previously blocked automated verification. Its configured path is /in/prajin2k/.

### Ask Prajin AI

The shared shell mounts chat on every route. The server passes public portfolio facts to Groq with a bounded question history. The UI restricts Markdown elements and link destinations. The application does not write conversations to a database. A 500-character question limit, four earlier questions, 8 KiB payload check, 320 output tokens, 12-second provider timeout and eight model attempts per minute per client bound usage. Shared Redis counters are required for hosted model calls. A missing key, unavailable service or exhausted quota produces labeled portfolio facts. There is no confirmed availability or certification list in the supplied data.

## Verification

- Local Vite development server and POST /api/chat returned the expected fallback. ESLint, strict TypeScript, production build and portable build passed. Vite reported a main bundle above its 500 kB warning threshold and ignored library-level use-client directives. A server-only test sentinel did not appear in dist or portable.
- Chromium production preview covered 15 routes and a missing route in two themes at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 pixels. Automated axe checks ran at desktop size. These checks do not establish full accessibility conformance.
- Navigation and motion checks covered project actions, browser history, page slides, typewriter cycling, stagger, scroll effects, reduced motion and mobile. Regression checks covered the lab, theme, contact and résumé download. The standalone HTML also passed its offline smoke test.
- Showcase checks exercised screenshots and fullscreen sizing, node selection, zoom, pan, reset, fit, expansion, automatic and manual flow controls, chat suggestions, factual replies, minimize, clear, refusal and availability handling. Synthetic touch events exercised swipe at 768, 375 and 320 pixels. The evidence ZIP shows the public demo, architecture simulation, fallback response and mobile assistant.
- Handler tests used controlled provider and Redis responses for successful transport, quota errors, timeout, leak filtering, local and hosted throttling and fail-closed behavior. Sample unrelated and injection prompts were rejected. These examples do not guarantee resistance to every prompt.
- Pending credentials and approval: live Groq generation and factual accuracy, actual quota behavior, hosted Upstash and Vercel routing. See README.md for configuration and local commands. Test in a private preview before public release. Keep real credentials outside source and browser builds.

## File inventory

Modified files relative to the animated source

- src/layouts/Shell.tsx, src/pages/CaseStudy.tsx
- package.json, package-lock.json, tsconfig.json, vite.config.ts, vercel.json
- .gitignore, .vercelignore, README.md, VALIDATION.md

Added files

- api/chat.ts, .env.example, api-check.mjs, showcase-check.mjs
- src/components/Architecture.tsx, src/components/Assistant.tsx, src/components/Showcase.tsx
- src/data/architecture.ts, src/data/knowledge.ts
- src/styles/assistant.css, src/styles/showcase.css
- src/assets/showcase/ containing repodecode.webp, repofeatures.webp, repodecodelogin.webp, nexcript.webp, nexcriptregister.webp, sprintlanding.webp, sprintdashboard.webp, sprintprojects.webp and sprintanalytics.webp

The source ZIP excludes generated builds, dependencies installed by npm, real environment files and QA images. Screenshots are provided separately.
