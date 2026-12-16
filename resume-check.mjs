import { preview } from "vite";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const server = await preview({ preview: { host: "127.0.0.1", port: 4413 } });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME ||
    (await (await import("@sparticuz/chromium")).default.executablePath()),
  args: ["--no-sandbox"],
});
const base = "http://127.0.0.1:" + server.httpServer.address().port;
const orig = readFileSync("src/assets/Prajin_M_Resume.pdf");
const errors = [],
  workers = [];
const p = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
p.setDefaultTimeout(8500);
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
  if (["error", "warning"].includes(m.type()))
    console.log(m.type(), m.text().slice(0, 170));
});
p.on("worker", (w) => workers.push(w.url()));
p.on("pageerror", (e) => {
  console.log(e.message);
  errors.push(e.message);
});
const wait = (n) => p.waitForTimeout(n);
const button = (name, target = p) =>
  target.getByRole("button", { name, exact: true });
const canvas = ".cvReader canvas";
const ready = async (prefix = "") => {
  await p.waitForSelector(prefix + '.cvStage canvas:not([style*="hidden"])');
  await p.waitForSelector(prefix + ".textLayer span");
  await wait(350);
};
const shot = (name) =>
  p.screenshot({ path: "Resume-" + name + ".png", fullPage: true });
try {
  await p.goto(base + "/resume");
  await ready();
  await wait(1000);
  await shot("Desktop");
  console.log(
    workers,
    await p.locator("h1").innerText(),
    await p
      .locator(".textLayer")
      .innerText()
      .then((t) => t.slice(0, 30)),
  );
  assert.ok(workers.some((w) => w.includes("pdf.worker")));
  assert.equal(await p.locator("h1").innerText(), "My Resume.");
  assert.equal(await p.locator("iframe,embed,object").count(), 0);
  assert.match(await p.locator(".textLayer").innerText(), /Prajin/i);
  assert.match(await p.locator(".cvPages").innerText(), /Page 1 of 1/);
  for (const width of [1440, 1280, 1024, 851, 768, 630, 390, 375, 320]) {
    await p.setViewportSize({ width, height: width < 500 ? 844 : 1000 });
    await wait(850);
    const dims = await p.evaluate(() => {
      const stage = document.querySelector(".cvStage"),
        can = stage.querySelector("canvas");
      const ai = document.querySelector(".askLaunch").getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        stage: stage.scrollWidth - stage.clientWidth,
        width: can.clientWidth,
        ratio: can.height / can.width,
        density: can.width / can.clientWidth,
        gap:
          ai.left -
          document.querySelector(".cvTools a").getBoundingClientRect().right,
      };
    });
    console.log(width, dims);
    assert.ok(
      dims.gap >= 0 &&
        dims.overflow <= 0 &&
        dims.stage <= 1 &&
        dims.width > 240 &&
        Math.abs(dims.ratio - 1.414) < 0.01 &&
        dims.density >= 1.95,
    );
    if (width === 390) await shot("Mobile");
  }
  for (const width of [390, 1440]) {
    await p.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
    await wait(400);
    await button("Zoom in").click();
    await wait(400);
    assert.equal(await p.locator("output").innerText(), "125%");
    assert.ok(
      await p
        .locator(".cvStage")
        .evaluate((el) => el.scrollWidth > el.clientWidth),
    );
    await button("Zoom out").click();
    await button("Zoom out").click();
    assert.equal(await p.locator("output").innerText(), "75%");
    await button("Fit to width").click();
    await wait(300);
    assert.equal(await p.locator("output").innerText(), "100%");
    await button("Fullscreen preview").click();
    const d = p.locator("dialog.cvDialog");
    await ready("dialog ");
    assert.equal(
      await p.evaluate(() => document.activeElement.getAttribute("aria-label")),
      "Close fullscreen",
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.style.overflow),
      "hidden",
    );
    await button("Zoom in", d).click();
    await wait(400);
    assert.equal(await d.locator("output").innerText(), "125%");
    const [download] = await Promise.all([
      p.waitForEvent("download"),
      d.getByLabel("Download PDF").click(),
    ]);
    assert.deepEqual(readFileSync(await download.path()), orig);
    if (width === 390) await button("Close fullscreen", d).click();
    else await p.keyboard.press("Escape");
    await d.waitFor({ state: "hidden" });
    assert.equal(
      await p.evaluate(() => document.activeElement.getAttribute("aria-label")),
      "Fullscreen preview",
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.style.overflow),
      "",
    );
    console.log("controls OK", width);
  }
  await button("Toggle theme").click();
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await wait(600);
  await shot("Light");
  const [file] = await Promise.all([
    p.waitForEvent("download"),
    p.getByText("Download Resume").click(),
  ]);
  assert.deepEqual(readFileSync(await file.path()), orig);
  const open = p.getByText("Open PDF");
  const href = await open.getAttribute("href");
  assert.deepEqual(
    await (await p.request.get(new URL(href, base).href)).body(),
    orig,
  );
  const [popup] = await Promise.all([p.waitForEvent("popup"), open.click()]);
  console.log("Open PDF", popup.url());
  await popup.close();
  await p.locator('header a[href="/"]').first().click();
  await p.waitForSelector(".hero");
  await p.locator('header a[href="/resume"]').click();
  await p.waitForSelector(".cvIntro h1");
  console.log(
    "replay",
    await p
      .locator(".cvIntro h1")
      .evaluate((e) => getComputedStyle(e).animationName),
  );
  await ready();
  await p.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(
    await p
      .locator(".cvIntro h1")
      .evaluate((e) => getComputedStyle(e).animationName),
    "none",
  );
  assert.deepEqual(errors, []);
  console.log("normal errors", errors);
  const fail = await browser.newPage();
  await fail.route("**/*.pdf", (r) =>
    r.fulfill({ contentType: "application/pdf", body: "bad pdf" }),
  );
  await fail.goto(base + "/resume");
  await fail.waitForSelector(".cvFailure", { timeout: 8000 });
  assert.equal(await fail.locator(".cvFailure a").count(), 2);
  console.log("error actions present");
} finally {
  await browser.close();
  server.httpServer.close();
}
