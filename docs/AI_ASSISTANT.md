# AI Assistant Architecture (`Ask Prajin AI`)

The portfolio includes an integrated conversational assistant (`src/components/Assistant.tsx`) backed by a Vercel serverless endpoint (`api/chat.ts`) and a deterministic local knowledge-base resolver (`src/data/dialogue.ts`, `src/data/knowledge.ts`).

## Request & Fallback Sequence

```mermaid
sequenceDiagram
  actor User
  participant UI as Assistant.tsx
  participant Local as dialogue.ts (Local Resolver)
  participant API as api/chat.ts (Serverless)
  participant Redis as Upstash Redis
  participant Groq as Groq API

  User->>UI: Submits question
  UI->>Local: resolve(question, last 4 user anchors)
  Local-->>UI: Fallback candidate + focus/topic
  UI->>API: POST /api/chat { question, history }
  API->>API: Validate origin, JSON, length (1-500), blocked()
  alt Blocked / prompt injection / out-of-scope
    API-->>UI: 200 { source: "policy", answer: refusal }
  else Valid portfolio query
    API->>Redis: INCR + EXPIRE (8 req/min/IP HMAC)
    alt Missing/invalid key, rate limit, timeout, or unsafe output
      API-->>UI: 200/429/503 { source: "portfolio", answer: resolved.answer }
    else Provider succeeds & passes output checks
      API->>Groq: POST /openai/v1/chat/completions
      Groq-->>API: Model response
      API-->>UI: 200 { source: "groq", answer }
    end
  end
  UI-->>User: Render safe Markdown (source: groq/policy or local fallback)
```

## Implementation Details

- **API Contract (`POST /api/chat`)**:
  - Accepts `application/json` same-site requests (`sec-fetch-site !== "cross-site"`, max body `8192` bytes).
  - Validates `question` (`1–500` chars) and `history` (up to `4` prior user entries, `1–500` chars each).
  - Returns `{ source: "groq" | "portfolio" | "policy", answer: string }` (or `{ error }` on `400`/`403`/`405`).
- **Groq Integration**:
  - Uses `GROQ_MODEL` (defaulting to `openai/gpt-oss-20b` with `reasoning_effort: "low"`, `include_reasoning: false`, `temperature: 0.15`, `max_completion_tokens: 512`, `12s` timeout).
  - Automatically retries once with `openai/gpt-oss-20b` if an overridden model returns HTTP `400` or `404`.
  - System prompt grounds all answers in `JSON.stringify(facts)` from `src/data/knowledge.ts`, including the confirmed `availabilityProfile`.
- **Natural Language & Multi-Turn Context (`src/data/dialogue.ts` + `Assistant.tsx`)**:
  - `normalize()` handles Unicode NFKC, punctuation, compound aliases (`repo decode`, `nex cript`, `sprint hive`), common shorthand/typos (`knowlege`, `experince`, `hr done`, `wat`, `abt`), and single-edit typo matching against domain vocabulary.
  - `Assistant.tsx` records `projectOrder(data.answer)` (e.g., `"Projects in order: ..."`) as the message anchor so ordinal and pronoun follow-ups (`"Explain the second one."`, `"What technologies are used in it?"`, `"Give me its GitHub link."`) resolve accurately across turns without storing untrusted prose as facts.
- **Rate Limiting (`allowed()` in `api/chat.ts`)**:
  - Fixed 1-minute window (`8` requests per minute per HMAC-SHA256-hashed client IP).
  - Uses Upstash Redis (`/multi-exec` `INCR` + `EXPIRE 120`, `2.5s` timeout) when configured, and fails closed (`503` `limiter_unavailable`) on Vercel (`VERCEL === "1"`) if Redis is missing or unreachable. Falls back to an in-memory map in local development.
- **Security & Output Validation**:
  - Strips surrounding quotes from env vars (`cleanEnv`).
  - Rejects empty answers, answers > `3500` chars, leaked keys/tokens, internal status strings (`containsStatus()`), `<think>`/`<|channel|>` tags, and any URL outside `safeLinks` (`profile.ts` allowlist).
  - Frontend renders responses via `react-markdown` with `skipHtml` and an explicit `allowedElements` + `safeLinks` anchor check.
  - Visitor-facing responses never expose internal error codes (`missing_key`, `provider_limit`, `limiter_unavailable`); diagnostics are logged server-side only via `[portfolio chat] <code>`.
