// Offline transport fixture. No calls to Groq or Redis.
import { preview } from "vite";
import { chromium } from "playwright-core";
import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";
const sentinel = randomUUID();
Object.assign(process.env, {
  GROQ_API_KEY: sentinel,
  GROQ_MODEL: "openai/gpt-oss-20b",
  UPSTASH_REDIS_REST_TOKEN: "",
  UPSTASH_REDIS_REST_URL: "",
  VERCEL: "0",
});
const server = await preview({ preview: { host: "127.0.0.1", port: 4417 } });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME ||
    (await (await import("@sparticuz/chromium")).default.executablePath()),
  args: ["--no-sandbox"],
});
const orig = globalThis.fetch;
const turns = [],
  errors = [];
globalThis.fetch = async (url, options) => {
  if (!String(url).startsWith("https://api.groq.com/"))
    throw Error("Unexpected service");
  const body = JSON.parse(options.body);
  const turn = JSON.parse(body.messages[1].content);
  turns.push(turn);
  assert.equal(options.headers.Authorization, "Bearer " + sentinel);
  assert.equal(body.model, "openai/gpt-oss-20b");
  assert.equal(body.include_reasoning, false);
  if (turns.length === 4) return new Response(null, { status: 401 });
  if (turns.length === 5) return new Response(null, { status: 429 });
  if (turns.length === 6) throw Error("Network failure");
  if (turns.length === 7)
    return Response.json({
      choices: [
        { message: { content: "Portfolio facts · AI is not configured." } },
      ],
    });
  const replies = [
    "1. **Nexcript**\n2. **RepoDecode**\n3. Sprint Hive",
    "[RepoDecode](https://repodecode.vercel.app) explores code.",
    "**RepoDecode** uses React Flow.",
  ];
  return Response.json({
    choices: [{ message: { content: replies[turns.length - 1] } }],
  });
};
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.setDefaultTimeout(6000);
  await page.goto("http://127.0.0.1:" + server.httpServer.address().port);
  await page
    .getByRole("button", { name: "Ask Prajin AI", exact: true })
    .click();
  for (const q of [
    "What are the projects hr done",
    "Explain the second one",
    "What technologies are used in it?",
    "who is he?",
    "Backend?",
    "Explain Nexcript",
    "What databases does he use?",
  ]) {
    const input = page.getByLabel("Portfolio question");
    await input.fill(q);
    const request = page.waitForResponse((r) => r.url().endsWith("/api/chat"));
    await input.press("Enter");
    const body = await (await request).json();
    assert.ok(!JSON.stringify(body).includes(sentinel));
    assert.equal(body.source, turns.length >= 4 ? "portfolio" : "groq");
    await page.waitForFunction(
      (n) =>
        document.querySelectorAll(".bubble:not(.visitor)").length === n &&
        !document.querySelector(".thinking"),
      turns.length,
    );
    assert.equal(await page.locator(".notice").count(), 0);
    assert.ok(!("code" in body));
    const text = await page.locator(".bubble").last().innerText();
    assert.doesNotMatch(
      text,
      /portfolio facts|AI is not configured|temporarily unavailable|fallback|provider_limit|invalid_key|network failure/i,
    );
    if (turns.length >= 4)
      assert.match(
        text,
        [/Prajin/, /NestJS/, /OCR/, /PostgreSQL/][turns.length - 4],
      );
  }
  assert.match(turns[1].focus[0], /RepoDecode/);
  assert.match(turns[2].focus[0], /RepoDecode/);
  assert.equal(
    await page.locator(".bubble a").first().getAttribute("rel"),
    "noopener noreferrer",
  );
  assert.deepEqual(errors, []);
  console.log(
    "Simulated Groq browser transport, ordered context, clean Markdown, secure links 401, 429, network failure and status suppression passed. No console errors.",
  );
} finally {
  globalThis.fetch = orig;
  await browser.close();
  server.httpServer.close();
}
