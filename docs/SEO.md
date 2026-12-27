# SEO & Search Discoverability Architecture

## Route-Level SEO Coverage (16 Prerendered Routes)

All 16 routes in `public/sitemap.xml` are statically prerendered into `dist/` by `prerender.mjs` (using Playwright with `reducedMotion: "reduce"`) and synchronized dynamically on client navigation by `Shell.tsx` (`src/data/seo.ts`). Unmatched routes render `NotFound` with `robots="noindex, nofollow"`.

| Route | Page Purpose | Title & Meta Desc | Canonical URL | Structured Data | Prerendered & Sitemap |
|---|---|---|---|---|---|
| `/` | Homepage & hero | Unique | `https://prajindev.vercel.app/` | `Person`, `WebSite`, `ProfilePage`, `SoftwareApplication` | Yes (`index, follow`) |
| `/about` | Bio & portrait | Unique | `https://prajindev.vercel.app/about` | Root `@graph` + `<image:image>` | Yes (`index, follow`) |
| `/experience` | Internship timeline | Unique | `https://prajindev.vercel.app/experience` | Root `@graph` | Yes (`index, follow`) |
| `/experience/zenvlo` | Zenvlo CRM internship | Unique | `https://prajindev.vercel.app/experience/zenvlo` | Root `@graph` | Yes (`index, follow`) |
| `/experience/bluekode` | BlueKode internship | Unique | `https://prajindev.vercel.app/experience/bluekode` | Root `@graph` | Yes (`index, follow`) |
| `/projects` | Projects showcase | Unique | `https://prajindev.vercel.app/projects` | Root `@graph` | Yes (`index, follow`) |
| `/projects/ai-codebase-assistant` | RepoDecode case study | Unique | `https://prajindev.vercel.app/projects/ai-codebase-assistant` | Root `@graph` | Yes (`index, follow`) |
| `/projects/ai-research-assistant` | Nexcript case study | Unique | `https://prajindev.vercel.app/projects/ai-research-assistant` | Root `@graph` | Yes (`index, follow`) |
| `/projects/sprint-hive` | SprintHive case study | Unique | `https://prajindev.vercel.app/projects/sprint-hive` | Root `@graph` | Yes (`index, follow`) |
| `/projects/zenvlo-crm` | Zenvlo CRM case study | Unique | `https://prajindev.vercel.app/projects/zenvlo-crm` | Root `@graph` | Yes (`index, follow`) |
| `/articles` | Technical articles | Unique | `https://prajindev.vercel.app/articles` | Root `@graph` + `CollectionPage` / `TechArticle` | Yes (`index, follow`) |
| `/skills` | Technical skills | Unique | `https://prajindev.vercel.app/skills` | Root `@graph` | Yes (`index, follow`) |
| `/education` | GCT Coimbatore education | Unique | `https://prajindev.vercel.app/education` | Root `@graph` | Yes (`index, follow`) |
| `/lab` | Interactive Developer Lab | Unique | `https://prajindev.vercel.app/lab` | Root `@graph` | Yes (`index, follow`) |
| `/resume` | Resume preview & PDF | Unique | `https://prajindev.vercel.app/resume` | Root `@graph` | Yes (`index, follow`) |
| `/contact` | Contact & links | Unique | `https://prajindev.vercel.app/contact` | Root `@graph` | Yes (`index, follow`) |

## Structured Data & Site Name Signals

- **Root JSON-LD (`index.html`)**:
  - `Person` (`#person`): `name: "Prajin M"`, `alternateName: "Prajin"`, `image: "https://prajindev.vercel.app/images/prajin-m-software-developer.webp"`, `worksFor: "Zenvlo"`, `affiliation: "Government College of Technology, Coimbatore"`, `sameAs` (`GitHub`, `LinkedIn`).
  - `WebSite` (`#website`): `name: "Prajin M"`, `alternateName: ["Prajin", "prajindev.vercel.app"]`, `url: "https://prajindev.vercel.app/"`.
  - `ProfilePage` (`#profilepage`) and 3 `SoftwareApplication` nodes (`RepoDecode`, `Nexcript`, `Sprint Hive`).
- **Open Graph & Icons**: `og:site_name: "Prajin M"`, `og:image` (`1200×630` `public/og-image.png`), `twitter:card: summary_large_image`, and geometric `P` favicons (`favicon.svg`, `favicon.ico`, `favicon-96x96.png`, `favicon-192x192.png`, `favicon-512x512.png`, `apple-touch-icon.png`).
- **Crawler & Verification Files**: `public/sitemap.xml` (16 URLs + `/about` `<image:image>`), `public/robots.txt`, and `public/google677a61f04be6063b.html`.

## Rendering Model & Search Engine Limitations

- The portfolio uses **build-time static prerendering** (not runtime SSR) combined with client-side React mounting (`createRoot()`).
- Technical SEO signals do not guarantee Google indexing, rankings, or site-name display; Google independently selects the displayed site name on `*.vercel.app` subdomains.
