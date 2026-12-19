# SEO & Discoverability Architecture

The portfolio combines route-specific metadata, build-time static prerendering, JSON-LD structured data, and standard crawler files (`sitemap.xml`, `robots.txt`) for `https://prajindev.vercel.app/`.

## Route Metadata & Prerendering

- **Metadata Registry (`src/data/seo.ts` + `src/layouts/Shell.tsx`)**:
  - Defines unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `og:description`, `og:url`, `twitter:title`, `twitter:description`, and `twitter:url` for all 15 indexable routes.
  - Sets `<meta name="robots" content="noindex, nofollow">` on unmatched routes (`NotFound`).
- **Build-Time Static Prerendering (`prerender.mjs`)**:
  - Runs automatically after `vite build` as part of `npm run build`.
  - Reads all 15 URLs from `public/sitemap.xml`, visits each route in headless Chromium against `vite preview`, strips transient `.assistant`/hidden inline styles, injects the rendered HTML into `<div id="root">`, and writes route-specific `title`, `description`, `canonical`, `og:*`, and `twitter:*` tags into `dist/<route>/index.html`.
  - Ensures crawlers and link scrapers receive complete HTML and route-specific metadata in the initial HTTP response without waiting for client-side JavaScript.

## Structured Data (`index.html`)

A single JSON-LD `@graph` block (`@context: https://schema.org`) is embedded in `index.html` and inherited by all prerendered routes:

- **`Person` (`@id: https://prajindev.vercel.app/#person`)**: `name: "Prajin M"`, `alternateName: "Prajin"`, `jobTitle: "Software & AI Developer"`, `worksFor: Zenvlo CRM`, `sameAs` (`GitHub` + `LinkedIn`), `knowsAbout`, and `address` (`Tenkasi, Tamil Nadu, IN`).
- **`WebSite` (`@id: https://prajindev.vercel.app/#website`)**: `name: "Prajin M"`, `alternateName: ["Prajin", "prajindev.vercel.app"]`, `url: "https://prajindev.vercel.app/"`, `author` linked to `#person`.
- **`ProfilePage` (`@id: https://prajindev.vercel.app/#profilepage`)**: Linked to `#website` and `mainEntity: #person`.
- **`SoftwareApplication`**: Entries for `RepoDecode — AI Codebase Assistant`, `Nexcript — AI Research Assistant`, and `Sprint Hive`, authored by `#person`.

## Crawler, Social & Verification Assets

- `public/sitemap.xml`: Lists all 15 canonical URLs under `https://prajindev.vercel.app/`.
- `public/robots.txt`: Allows `/`, disallows `/api/`, and references `https://prajindev.vercel.app/sitemap.xml`.
- `public/og-image.png`: `1200×630` Open Graph and Twitter summary card image.
- `public/favicon.svg`, `favicon.ico`, `favicon-96x96.png`, `favicon-192x192.png`, `favicon-512x512.png`, `apple-touch-icon.png`: Geometric `P` brand icon suite.
- `public/google677a61f04be6063b.html`: Google Search Console HTML ownership verification file.

## Technical SEO vs. Search Engine Behavior

While all site-name, canonical, structured-data, and prerendering signals are present in the initial HTML, Google Search controls indexing schedules, search rankings, and displayed site names (e.g., whether a `*.vercel.app` subdomain displays `Prajin M` or `Vercel` on a given query).
