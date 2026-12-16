# Ask Prajin AI conversation upgrade

## What failed

The saved Showcase release used a shared keyword gate in knowledge.ts. Its rule() checked the current question before the server called Groq. Unrecognized phrases were rejected. The first matching lookup() branch answered only one subject. All hiring questions took the availability branch. The API filtered up to four earlier questions through the same gate and only the provider saw the survivors. Local, offline and outage paths ignored them entirely.

I ran the original lookup against representative questions. “Who is Prajin?” and “What kind of developer is he?” returned basic identity, degree and contact details in that ZIP. I could reproduce outright refusal for “About” and “Explain about him”. A different deployed version or provider response could behave differently.

## What changed

- src/data/dialogue.ts (new) normalizes contractions, informal references and common spelling errors, including one-edit matches for selected domain terms. It resolves portfolio topics, multiple sections, named entities, project order, follow-ups and uncertain references. It separates unsupported facts, ambiguity and refusal. It uses the same rules in the browser and on the server.
- src/data/knowledge.ts reuses profile.ts and expands provider context with project features, problems, challenges and stacks. No unverified certifications or availability were added.
- src/components/Assistant.tsx keeps a compact project reference with applicable chat turns. The server receives the question and up to four previous questions or project references. Minimize retains context. Clear and close remove it. No chat is persisted by the app. Rendering, CSS and navigation are unchanged.
- api/chat.ts reconstructs context and supplies the current question, resolved focus and retrieved public answer to Groq. Raw prior prompts and visitor-supplied assistant responses are not forwarded to the model. Selected direct answers, sensitive requests, unavailable facts and clarification paths stay local to the handler. The model remains optional. Existing server-only keys, quota protection, timeout, token and input limits remain in place.
- api-check.mjs adds a controlled model request check for project focus and rejected history. dialogue-check.mjs (new) drives the chat UI. README.md covers testing. ASSISTANT.md and dialogue-results.json are new documentation and evidence.

## Before and after

| Input | Previous saved fallback | Updated fallback in Chromium |
|---|---|---|
| About | Rejected | Introduces Prajin, GCT, full-stack work, both internships and two AI projects |
| Explain about him | Rejected | Gives the same professional overview |
| Why should we hire him? | Stated that availability was unknown | Cites permission tests, CRM delivery, code retrieval and OCR |
| Which one uses RAG? | Generic biography | Identifies RepoDecode as the clearest example and distinguishes Nexcript document retrieval |
| Give me its GitHub link | Generic biography | After the RAG discussion returns https://github.com/Prajin2k/CodeBase_assistant |

## Verification and limitations

Chromium ran against the production preview without a provider key. All 110 prompts passed expected text or destination checks. The browser also passed mobile minimize/reopen, clearing context and an empty API response fallback. No browser console errors, uncaught page exceptions or HTTP error responses were observed during this run. The complete transcripts and assertions follow. The checks look for expected evidence and do not score every sentence.

npm ci, npm run lint, npm run build (including TypeScript), npm run portable and node offline.mjs passed. Vite warned about bundle size and ignored library use-client directives. The offline smoke test covered navigation, light mode, reduced motion, command palette, gallery and résumé. The complete questionnaire ran on the local server.

node api-check.mjs passed validation, example injection and unrelated questions, availability, provider request structure, simulated response, key leak suppression, timeout, quota, local limits and simulated hosted Redis limits. No live Groq key was available. Live generation quality, actual hosted rate limiting and deployed behavior remain unverified. The deterministic resolver can still misunderstand unusual wording, unsupported combinations, long interruptions or indirect references. Prompt filters are not a guarantee against all attacks. Real model answers may differ. No new dependency or service was added. No commit, push or deployment was made.
