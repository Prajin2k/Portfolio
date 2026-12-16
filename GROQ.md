# Ask Prajin AI · Groq setup and verification

**Live Groq verification is pending.** The project ships with an empty key in .env.example. The current server had no GROQ_API_KEY. The development middleware returned missing_key in the server log and npm run check:groq exited unsuccessfully as expected. Credentials on the owner’s device and Vercel were not inspected.

## Root cause and changes

The visitor notice came from two paths in the React component. The browser prefilled each reply with an outage label before the request and set the same label for every server knowledge-base response. A disconnected browser, standalone file, missing key, quota error or provider failure could therefore display the same message. Both labels and the technical loading text have been removed. The assistant uses a neutral typing indicator and renders the verified answer directly. It never labels a local response as model-generated.

Skills were stored as space-separated tokens with hyphens inside multiword names. The old formatter replaced hyphens first and lost the boundaries. The formatter now splits items first and uses English list punctuation. The six headings use verified data from src/data/profile.ts. Testing and tools share a heading in the general answer. Short category questions have focused answers. Employment contributions are bulleted. Project links continue to use the existing allowlist.

The server still calls Groq when configured. It logs a sanitized diagnostic category without conversation text, provider error bodies or secrets. Missing-key logs are throttled. A handled provider failure with a valid portfolio answer returns a successful response with source portfolio. The API still enforces the local rate limit, validates requests and fails closed if hosted request protection is unavailable. The browser uses the same local resolver when the service is unreachable or returns malformed data. Full model output is checked for status text before display.

The existing Vite middleware runs POST /api/chat during development and preview. Vercel routes /api/chat to api/chat.ts and rewrites non-API routes to the SPA. A standalone HTML file or static-only deployment has no model backend. The earlier model default was llama-3.3-70b-versatile. Groq now lists it as Enterprise. This update defaults to openai/gpt-oss-20b through Groq, which is listed in Groq’s published rate limits. Existing explicit model overrides still take precedence.

## Windows PowerShell

Install Node 22.13+ or Node 24. Extract the source ZIP and open PowerShell in the folder containing package.json.

~~~powershell
npm ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
notepad .env.local
~~~

Generate a key at https://console.groq.com/keys. In the file set GROQ_API_KEY to your real key and GROQ_MODEL to openai/gpt-oss-20b. Keep the two Upstash values blank locally unless using shared counters. Check for an old model or key in your shell if edits appear ineffective. Save the file, then run

~~~powershell
npm run check:groq
npm run dev
~~~

The check makes one provider request through temporary Vite middleware. It exits unsuccessfully on fallback. Review the answer for RepoDecode and its technology stack. Use the URL printed by Vite. Restart Vite after editing environment files. No extra backend, proxy or Vercel CLI is required. Run npm run build and npm run preview for production preview.

## Vercel after approval

Use the complete project root. In Settings → Environment Variables configure GROQ_API_KEY, GROQ_MODEL, UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for the intended environments. Retrieve both REST values from the Upstash Redis Connect tab. Keep automatic Vercel system variables enabled. The existing hosted limiter requires read/write Redis and fails closed without it. Create a fresh deployment after configuration when ready. Never prefix secrets with VITE_. Never commit .env or .env.local.

## Diagnostics

Look in your local terminal or Vercel function logs for the [portfolio chat] category below. The JSON source field distinguishes groq, portfolio and policy for testing. Error codes and technical notices stay out of the response text.

| Code | Check |
|---|---|
| missing_key | Set GROQ_API_KEY on the backend and restart or redeploy after approval. |
| invalid_key | Correct a placeholder, malformed key or provider 401. |
| access_denied | Check Groq permissions. |
| model_or_request | Verify model access and request compatibility. |
| local_limit / provider_limit | Wait for the limiter or Groq quota to reset. |
| limiter_unavailable | Check both Upstash REST values and connectivity. |
| timeout / network / provider_error | Check backend connectivity and provider status. |
| unsafe_or_empty_answer | A response was empty or failed output checks. |

## Files changed relative to Prajin-Portfolio-Groq-Source.zip

- src/components/Assistant.tsx removes the status label and uses the resolved local answer on failure.
- src/data/knowledge.ts formats skills and work examples and identifies unwanted status text.
- src/data/dialogue.ts narrows category and unavailable-information queries and formats project stacks.
- api/chat.ts handles service errors and server logging and prompts Groq to use focused Markdown.
- api-check.mjs, groq-check.mjs, groq-ui-check.mjs, dialogue-check.mjs and showcase-check.mjs update the verification scripts.
- dialogue-results.json contains the browser transcripts. GROQ.md is this report.

No portfolio page, theme, CSS, navigation, PDF, project asset, animation, dependency or private environment file changed. Nothing was committed, pushed or deployed.

## Verification

- Chromium production preview with no API key exercised 126 question turns including introductions, incomplete questions, typing mistakes, category formatting, unavailable facts, comparisons, safety and follow-ups. Assertions checked required fragments and rejected technical notices. The suite also covered mobile minimize, reset and an empty response. See dialogue-results.json for each transcript.
- Chromium with an intercepted provider tested successful model-shaped replies, ordered project references, Markdown links, HTTP 401, HTTP 429, network failure and a model response containing a technical disclaimer. No visitor notices or browser console errors were observed. This was a simulation, not a live model call.
- Handler tests covered malformed input, blocked prompts, timeouts, quota, local limits, missing hosted protection, simulated Redis and secret filtering. No live Redis or Vercel verification was performed.
- The standalone HTML showed six headings in the mobile skills answer with no technical labels, horizontal overflow or browser console errors. The offline smoke test, lint, TypeScript, production and portable builds passed. A build-time sentinel was absent from both client outputs. Vite emitted nonblocking library-directive and chunk-size warnings.
- These tests verify application behavior, not the accuracy of a live provider. Run npm run check:groq with a genuine key before relying on live model output.
