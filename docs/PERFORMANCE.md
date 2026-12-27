# Prerendering & Performance Architecture

## Build & Prerendering Pipeline

```bash
npm run build   # tsc && vite build && node prerender.mjs
```

1. **`tsc`**: Type-checks `src/` and `api/`.
2. **`vite build`**: Bundles the React 19 + TypeScript application into `dist/` with route-level code splitting via `import.meta.glob("../pages/*.tsx")` and `React.lazy()`.
3. **`node prerender.mjs`**: Reads all **16** canonical URLs from `public/sitemap.xml`, launches headless Chromium against `vite preview` with `reducedMotion: "reduce"`, waits for `main h1` readiness, strips transient `.assistant`/hidden inline styles, and writes static HTML into `dist/` (`dist/index.html` plus `dist/<route>/index.html` for all 15 subpaths).

## Verified Build Output (Latest Local Build at `fea29fd`)

| Metric / Asset | Measured Value |
|---|---|
| **Build Duration** | `17.41s` (`tsc && vite build && node prerender.mjs`) |
| **Prerendered HTML Routes** | `16` (`/` + 15 subpaths from `public/sitemap.xml`) |
| **Root `dist/index.html`** | `7.77 kB` (`1.95 kB` gzip) |
| **Main CSS (`index-*.css`)** | `38.03 kB` (`9.98 kB` gzip) |
| **Main JS (`index-*.js`)** | `577.33 kB` (`198.83 kB` gzip) |
| **Lazy `ResumeReader` Chunk** | `658.87 kB` (`199.75 kB` gzip) + `1,271.92 kB` `pdf.worker.min.mjs` (loaded only on `/resume`) |
| **Lazy `react-markdown` Chunk** | `120.82 kB` (`37.09 kB` gzip, loaded with Assistant) |
| **Self-Hosted Font** | `@fontsource-variable/inter` (`48.37 kB` WOFF2) |
| **Profile Portrait (`prajin-m-software-developer.webp`)** | `36,480` bytes (`800×800` WebP, `decoding="async"`, `width`/`height` set) |
| **Official SVG Logos (`public/logos/`)** | `473`–`1,616` bytes each |

## Rendering & Optimization Details

- **Immediate First Paint**: `AnimatePresence` uses `initial={false}` and above-the-fold `.hero` elements use `@keyframes ascendVisible` (`opacity: 1` from `t=0`) so mobile and desktop hero content is never hidden behind `opacity: 0` delays.
- **Lazy Loading**: Secondary routes, `ResumeReader` (`react-pdf`), `react-markdown`, and gallery images use lazy loading/code splitting.
- **Limitations**: `lighthouse` CLI was not installed locally, so Core Web Vitals (LCP/FCP/CLS/TBT) scores are not claimed here; accessibility (`axe-core` WCAG 2.0/2.1 AA) and mobile `0` horizontal overflow are verified in `check.mjs`.
