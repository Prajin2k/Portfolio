import { preview } from "vite";
const server = await preview({ preview: { host: "127.0.0.1", port: 4274 } });
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME ||
    (await (await import("@sparticuz/chromium")).default.executablePath()),
  args: ["--no-sandbox"],
});
const base = "http://127.0.0.1:" + server.httpServer.address().port;
const p = await browser.newPage({
  viewport: { width: 1360, height: 850 },
  reducedMotion: "no-preference",
});
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (e) => {
  if (e.type() === "error") errors.push(e.text());
});
p.setDefaultTimeout(9000);
async function typeTest() {
  await p.waitForSelector(".typed", { state: "attached" });
  await p.evaluate(() => {
    const n = document.querySelector(".typed");
    window.ticks = [];
    function record() {
      window.ticks.push([
        n.textContent,
        Math.round(performance.now()),
        document.querySelector(".intro p").getBoundingClientRect().top,
      ]);
    }
    record();
    new MutationObserver(record).observe(n, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  });
  await p.waitForFunction(
    () =>
      document.querySelector(".typed").textContent === "Full-Stack Developer",
  );
  const ticks = await p.evaluate(() => window.ticks);
  const title = "Software & AI Developer";
  const end = ticks.findIndex(([v]) => v === title);
  console.log("typing", ticks[0], ticks[end], ticks[end + 1], ticks.at(-1));
  assert.ok(end > 0);
  assert.equal(ticks[end + title.length][0], "");
  assert.ok(ticks[end + 1][1] - ticks[end][1] >= 1750);
  for (let j = 1; j < ticks.length; j++)
    assert.equal(Math.abs(ticks[j][0].length - ticks[j - 1][0].length), 1);
  assert.ok(
    Math.max(...ticks.slice(end).map((a) => a[2])) -
      Math.min(...ticks.slice(end).map((a) => a[2])) <
      1,
  );
}
async function gallery(visit, restored = false) {
  await p.evaluate(() => {
    window.timeline = [];
    window.watching = true;
    function sample() {
      const c = [
        ...document.querySelectorAll('main[data-path="/projects"] .cardSlot'),
      ];
      if (c.length)
        window.timeline.push([
          performance.now(),
          ...c.map((e) => {
            const style = getComputedStyle(e),
              m = new DOMMatrix(style.transform);
            return [+style.opacity, m.m41, m.m42];
          }),
        ]);
      if (window.watching) requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  });
  await visit();
  await p.waitForSelector('main[data-path="/projects"] .cardSlot');
  await p.waitForTimeout(1350);
  const frames = await p.evaluate(() => {
    window.watching = false;
    return window.timeline;
  });
  const a = frames.find((f) => f[1][0] > 0.01),
    b = frames.find((f) => f[2][0] > 0.01);
  console.log(
    "first frame",
    frames[0],
    "stagger",
    b?.[0] - a?.[0],
    "last frame",
    frames.at(-1),
  );
  assert.ok(b[0] - a[0] > 85);
  assert.ok(frames.some((f) => f[1][1] < -5 && f[2][1] > 5));
  if (!restored) assert.ok(frames.at(-1)[3][0] < 0.01);
  await p.locator(".project.p3").scrollIntoViewIfNeeded();
  await p.waitForFunction(
    () =>
      getComputedStyle(document.querySelectorAll(".cardSlot")[3]).opacity ===
      "1",
  );
}
try {
  await p.goto(base);
  await typeTest();
  await gallery(() => p.locator('nav a[href="/projects"]').click());
  await p.locator(".p1 h2 a").click();
  await p.waitForSelector(".detailActions.revealed");
  await p.waitForTimeout(550);
  await gallery(() => p.goBack(), true);
  await p.locator('nav a[href="/"]').click();
  await p.waitForSelector(".typed", { state: "attached" });
  await p.waitForFunction(
    () => document.querySelector(".typed").textContent === "Soft",
  );
  await p.reload();
  await p.waitForFunction(
    () => document.querySelector(".typed").textContent === "Soft",
  );
  for (const route of ["about", "experience", "skills", "education", "lab"]) {
    await p.goto(base + "/" + route);
    await p.waitForSelector("h1");
    await p.evaluate(() =>
      scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await p.waitForTimeout(320);
    const animations = await p.evaluate(() =>
      [...document.querySelectorAll("main .revealed")].map(
        (n) => getComputedStyle(n).animationName,
      ),
    );
    console.log(route, animations.slice(0, 6));
    assert.ok(animations.some((n) => n !== "none"));
  }
  for (const width of [768, 375, 320]) {
    await p.setViewportSize({ width, height: 780 });
    await p.goto(base + "/projects");
    await p.waitForSelector(".cardSlot");
    const offset = await p
      .locator(".cardSlot")
      .first()
      .evaluate((n) => new DOMMatrix(getComputedStyle(n).transform).m42);
    assert.ok(offset > 0, "Direct visit must start below the resting position");
    console.log(
      "mobile",
      width,
      await p
        .locator(".cardSlot")
        .first()
        .evaluate((n) => getComputedStyle(n).transform),
    );
    await p.waitForFunction(
      () =>
        getComputedStyle(document.querySelector(".cardSlot")).opacity === "1",
    );
    assert.ok(
      await p.evaluate(
        () => innerWidth >= document.documentElement.scrollWidth,
      ),
    );
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(base);
  await p.waitForSelector(".typed");
  assert.equal(
    await p.locator(".typed").textContent(),
    "Software & AI Developer",
  );
  await p.goto(base + "/projects");
  await p.waitForSelector(".cardSlot");
  assert.ok(
    await p
      .locator(".cardSlot")
      .evaluateAll((ns) =>
        ns.every((n) => getComputedStyle(n).opacity === "1"),
      ),
  );
  assert.deepEqual(errors, []);
  console.log("animation checks passed");
} finally {
  console.log(errors);
  await browser.close();
  server.httpServer.close();
}
