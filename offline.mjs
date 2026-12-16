import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const b = await chromium.launch({
  executablePath:
    process.env.CHROME ||
    (await (await import("@sparticuz/chromium")).default.executablePath()),
  args: ["--no-sandbox"],
});
try {
  const p = await b.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1280, height: 850 },
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  p.setDefaultTimeout(5500);
  await p.goto(pathToFileURL("portable/index.html").href);
  await p.waitForSelector("h1");
  assert.match(await p.title(), /Software & AI Developer/);
  assert.equal(
    await p.locator("h1 b").evaluate((n) => getComputedStyle(n).animationName),
    "none",
  );
  const input = p.getByLabel("Terminal command");
  await input.fill("whoami");
  await input.press("Enter");
  assert.match(
    await p.locator(".entry").last().innerText(),
    /Software & AI Developer/,
  );
  await p.keyboard.press("Control+k");
  await p.waitForSelector("dialog");
  await p.keyboard.press("Escape");
  await p.waitForSelector("dialog", { state: "hidden" });
  await p.getByLabel("Toggle theme").click();
  await p.waitForTimeout(400);
  await p.screenshot({ path: "light.png" });
  await p.getByText("View Projects").click();
  await p.waitForSelector("input[type=search]");
  assert.equal(await p.locator(".project").count(), 4);
  await p.locator('header a[href="#/resume"]').click();
  await p.waitForSelector(".cvReader canvas");
  const [file] = await Promise.all([
    p.waitForEvent("download"),
    p.getByText("Download Resume").click(),
  ]);
  assert.equal(file.suggestedFilename(), "Prajin_M_Resume.pdf");
  assert.deepEqual(errors, []);
  console.log(
    "Offline HTML, reduced motion, whoami, palette Escape, light mode, project gallery and PDF download passed",
  );
} finally {
  await b.close();
}
