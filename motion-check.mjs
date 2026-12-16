import { preview } from "vite";
const server = await preview({ preview: { host: "127.0.0.1", port: 4188 } });
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME ||
    (await (await import("@sparticuz/chromium")).default.executablePath()),
  args: ["--no-sandbox"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (e) => {
  if (e.type() === "error") errors.push(e.text().slice(0, 150));
});
const base = "http://127.0.0.1:" + server.httpServer.address().port;
p.setDefaultTimeout(6500);
async function move(path, trigger, direction = 1) {
  const old = await p.locator("main").getAttribute("data-path");
  await p.evaluate(() => {
    window.samples = [];
    window.watch = true;
    function sample() {
      const m = document.querySelector("main"),
        t = new DOMMatrix(getComputedStyle(m).transform);
      window.samples.push([
        m.dataset.path,
        Math.round(t.m41),
        t.a,
        document.documentElement.scrollWidth > innerWidth,
      ]);
      if (window.watch) requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  });
  await trigger();
  await p.locator('main[data-path="' + path + '"] h1').waitFor();
  await p.waitForTimeout(460);
  const frames = await p.evaluate(() => {
    window.watch = false;
    return window.samples;
  });
  const exit = frames.filter((f) => f[0] === old).map((f) => -direction * f[1]);
  const enter = frames
    .filter((f) => f[0] === path)
    .map((f) => direction * f[1]);
  console.log(old, path, Math.max(...exit), Math.max(...enter));
  assert.ok(Math.max(...exit) > 4 && Math.max(...enter) > 4);
  assert.ok(!frames.some((f) => f[3]));
  if (path.startsWith("/projects/"))
    assert.ok(frames.some((f) => f[2] < 0.999));
}
try {
  await p.goto(base);
  await p.waitForSelector(".role");
  await p.waitForTimeout(650);
  const header = await p.locator("header").elementHandle();
  const nav = (path) => p.locator('nav a[href="' + path + '"]').click();
  for (const path of ["/about", "/experience", "/projects"])
    await move(path, () => nav(path));
  assert.ok(
    await header.evaluate((el) => el === document.querySelector("header")),
  );
  await p.waitForTimeout(480);
  await p.screenshot({ path: "gallery-new.png", fullPage: true });
  assert.equal(await p.locator(".project .projectActions a").count(), 5);
  assert.equal(await p.locator(".project.p0 .privateRepo").count(), 1);
  assert.equal(await p.locator(".project.p0 .projectActions a").count(), 0);
  assert.equal(
    await p.locator(".project.p3 .projectActions a").getAttribute("href"),
    "https://github.com/Prajin2k/SprintHive",
  );
  assert.ok(
    await p
      .locator(".projectActions a")
      .evaluateAll((as) =>
        as.every(
          (a) =>
            a.target === "_blank" &&
            a.relList.contains("noopener") &&
            a.relList.contains("noreferrer"),
        ),
      ),
  );
  await p
    .context()
    .route("https://**/*", (r) =>
      r.fulfill({ status: 200, body: "Test destination" }),
    );
  for (const a of await p.locator(".projectActions a").all()) {
    const [tab] = await Promise.all([
      p.context().waitForEvent("page"),
      a.click(),
    ]);
    await tab.waitForLoadState();
    assert.equal(await tab.evaluate(() => window.opener), null);
    assert.equal(p.url(), base + "/projects");
    await tab.close();
  }
  const detail = "/projects/ai-codebase-assistant";
  await move(detail, () => p.locator(".project.p1 .art").click());
  await move("/projects", () => p.goBack(), -1);
  await move(detail, () => p.goForward());
  await move("/projects", () => p.getByText("Back to Projects").click(), -1);
  await p.locator(".project.p3").scrollIntoViewIfNeeded();
  await p.waitForSelector(".project.p3");
  await move("/projects/sprint-hive", () => p.locator(".p3 h2 a").click());
  await move("/projects/zenvlo-crm", () =>
    p.getByText(/Next project ·/).click(),
  );
  await p.waitForSelector(".privateRepo");
  await move(
    "/projects/sprint-hive",
    () => p.getByText(/Previous project ·/).click(),
    -1,
  );
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(base + "/projects");
  await p.waitForSelector(".project.p1");
  await p.locator(".project.p1").hover();
  assert.equal(
    await p
      .locator(".project.p1")
      .evaluate((e) => getComputedStyle(e).transform),
    "none",
  );
  await p.locator(".project.p1 .art").click();
  await p.waitForSelector(".detailActions");
  assert.equal(
    await p
      .locator("main")
      .evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m41),
    0,
  );
  assert.deepEqual(errors, []);
  console.log("Motion and project actions passed");
} finally {
  console.log(errors);
  await browser.close();
  server.httpServer.close();
}
