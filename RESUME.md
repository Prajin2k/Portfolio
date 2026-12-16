# My Resume · Implementation and verification

The starting point for this page was the portfolio with the completed assistant upgrade. The changes below are relative to that version. The original single-page A4 PDF and every other page, assistant file, theme, navigation and shared animation file were left unchanged during the Resume update.

## Files

- src/pages/Resume.tsx replaces the split layout, iframe and image preview with the centered introduction, three overview entries and lazy viewer.
- src/components/ResumeReader.tsx adds a local PDF.js worker, React-PDF canvas and selectable text layer, resize handling, page count, conditional paging, zoom, width reset, download and modal fullscreen mode.
- src/components/ResumeActions.tsx provides shared PDF actions, loading skeleton and fallback.
- src/styles/resume.css contains the page layout, toolbar, theme integration, mobile sizing and reduced-motion-aware entrance sequence.
- package.json and package-lock.json pin react-pdf 11.1.0 and pdfjs-dist 6.5.438. Vite emits the worker locally. The portable build embeds it.
- check.mjs and offline.mjs now check the new heading and canvas. resume-check.mjs adds production-preview tests. README.md contains the updated instructions. RESUME.md is this report.

## Results

- Production build including TypeScript, lint, portable build and offline smoke checks passed. npm test covered the existing routes, theme, navigation and PDF download.
- Headless Chromium checked 320, 375, 390, 630, 768, 851, 1024, 1280 and 1440 CSS pixels. Every measured fit view had zero horizontal overflow. The canvas preserved the A4 ratio and used two physical pixels per CSS pixel on the test browser. The text layer contained the resume text. The assistant launcher cleared the rightmost toolbar action at each width.
- Confirmed “My Resume.”, cyan punctuation, light and dark appearances, no iframe/embed/object, a local PDF worker, page count, zoom out/in, reset, fullscreen close button and Escape, focus restoration, background scroll lock, return animation and reduced motion. The error path showed both PDF actions when given invalid PDF bytes.
- Open PDF created a separate tab and requested the PDF asset. The returned PDF and downloads from the introduction and fullscreen matched the original bytes. The viewer itself has no browser toolbar. A separate tab uses the visitor’s PDF preferences.
- A temporary two-page fixture verified next and previous navigation. Only the original one-page document ships. Its SHA-256 is 913b0f47b659aa1bc6b9df6b7dc5fe21b34d04e9c833c7b6c723d49c5a718320.
- No console errors or uncaught exceptions during ordinary viewer tests. PDF.js logged TrueType hint warnings (invalid function id 136, undefined function 21). The rendered screenshots were visually inspected. Vite warned about library directives and large chunks, including the lazy-loaded PDF reader. Browser coverage was Chromium with simulated screen sizes. Physical phones, Safari and Firefox were not tested.
- At zoom above 100%, horizontal panning is confined to the viewer. Open fullscreen to read on a phone without the floating launcher. No commit, push or deployment was made.
