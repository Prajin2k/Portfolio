# Security & Rate-Limiting Architecture

## Server-Side Credential Isolation

- All provider credentials (`GROQ_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) are read exclusively on the server in `api/chat.ts` and `vite.config.ts` (`loadEnv(mode, process.cwd(), ["GROQ_", "UPSTASH_"])`).
- None are prefixed with `VITE_`, ensuring they are never embedded in the client production bundle (`dist/assets/*.js`).
- `cleanEnv()` strips accidental surrounding quotes/whitespace from environment variables.

## Request Validation & Origin Protection (`api/chat.ts`)

- **Method & Origin**: Rejects non-`POST` (`405`), `sec-fetch-site === "cross-site"`, and non-`application/json` requests (`403`).
- **Payload Limits**: Enforces a `8192`-byte body limit, `1–500` character `question` length, and up to `4` `history` entries (`1–500` chars each).
- **Prompt-Injection & Scope Filtering (`blocked()`)**: Filters instruction-override attempts, secret/system-prompt extraction, and out-of-scope queries locally before calling Groq.

## Rate Limiting (`allowed()` in `api/chat.ts`)

- **Algorithm**: Fixed **1-minute window** (`Math.floor(Date.now() / 60000)`), allowing **8 requests per minute** per client IP.
- **Key Generation**: Client IP (`x-vercel-forwarded-for` / `x-real-ip` on Vercel, `req.socket.remoteAddress` locally) is hashed with `HMAC-SHA256` (`createHmac("sha256", token || "local")`, truncated to 28 hex chars) under key `prajin:<windowId>:<hmac>` with a `120s` TTL.
- **Upstash Redis Execution**: Sends `[["INCR", key], ["EXPIRE", key, 120]]` to `/multi-exec` (`https://*.upstash.io`, `2.5s` timeout, `redirect: "error"`).
- **Failure Behavior**: **Fails closed** (`503` `limiter_unavailable`) on Vercel (`VERCEL === "1"`) if Redis is missing or unreachable; falls back to an in-memory `Map` only in unconfigured local development.

## Output Validation, Headers & Safe Rendering

- **HTTP Headers**: `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, and `Retry-After: 60` on `429`.
- **Output Checks**: Rejects empty answers, answers > `3500` chars, leaked `GROQ_API_KEY` or `UPSTASH_REDIS_REST_TOKEN`, internal status strings (`containsStatus()`), `<think>`/`<|channel|>` tags, and any URL not present in `safeLinks` (`src/data/knowledge.ts`).
- **Client Rendering (`Assistant.tsx`)**: Renders Markdown via `react-markdown` with `skipHtml`, `unwrapDisallowed`, strict `allowedElements`, and `rel="noopener noreferrer"` on allowlisted links.
- **Diagnostic Privacy**: Logs only category codes (`[portfolio chat] <code>`) server-side—never visitor questions, provider payloads, or secrets.
