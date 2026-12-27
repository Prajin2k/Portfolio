import { preview } from "vite";
import { existsSync } from "node:fs";
const server = await preview({ preview: { host: "127.0.0.1", port: 4299 } });
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const localChrome = [
  process.env.CHROME,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].find((p) => p && existsSync(p));
const browser = await chromium.launch({
  executablePath:
    localChrome ||
    (await (await import("@sparticuz/chromium")).default.executablePath()),
  args: ["--no-sandbox"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (e) => {
  if (e.type() === "error") errors.push(e.text().slice(0, 150));
});
p.setDefaultTimeout(4500);
const base = "http://127.0.0.1:" + server.httpServer.address().port + "";
const visit = async (path) => {
  await p.goto(base + path);
  await p.waitForSelector("h1");
  await p.waitForTimeout(path === "/" ? 3100 : 1600);
};
const paths = [
  "/",
  "/projects",
  "/projects/ai-codebase-assistant",
  "/projects/ai-research-assistant",
  "/projects/sprint-hive",
  "/projects/zenvlo-crm",
  "/articles",
  "/experience",
  "/experience/bluekode",
  "/experience/zenvlo",
  "/education",
  "/about",
  "/skills",
  "/lab",
  "/resume",
  "/contact",
  "/missing",
];
try {
  for (const path of paths) {
    await visit(path);
    assert.equal(
      await p.evaluate(
        () =>
          document.body.innerText.includes("//") ||
          [...document.querySelectorAll("small")].some((s) =>
            getComputedStyle(s, "::before").content.includes("//"),
          ),
      ),
      false,
    );
    if (path === "/")
      assert.ok(
        (await p.locator(".badge").innerText()).includes(
          "Software & AI Developer",
        ),
      );
    if (path === "/experience")
      assert.ok(
        (await p.locator("main").innerText()).includes(
          "Software Developer Intern",
        ),
      );
    if (path === "/")
      assert.equal(
        await p
          .locator("footer a")
          .filter({ hasText: "LinkedIn" })
          .getAttribute("href"),
        "https://www.linkedin.com/in/prajin2k/",
      );
    if (path === "/contact")
      assert.equal(
        await p.locator("main a[href^='mailto:']").getAttribute("href"),
        "mailto:prajin2k@gmail.com",
      );
    if (path.startsWith("/projects/ai-")) {
      const repo = path.includes("codebase");
      assert.equal(
        await p
          .locator("main .projectActions a[href*=vercel]")
          .getAttribute("href"),
        repo ? "https://repodecode.vercel.app" : "https://nexcript.vercel.app",
      );
      assert.equal(
        await p
          .locator("main .projectActions a[href*=github]")
          .getAttribute("href"),
        "https://github.com/Prajin2k/" +
          (repo ? "RepoDecode" : "Nexcript"),
      );
    }
    if (path === "/") await p.screenshot({ path: "hero.png" });
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const violations = await p.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
          },
        })
      ).violations.map((v) => [v.id, v.nodes[0].target]),
    );
    console.log(
      path,
      await p.locator("h1").innerText(),
      JSON.stringify(violations),
    );
    assert.ok(!(await p.locator("h1").getByText("Page unavailable").count()));
    for (const href of await p
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((a) => a.pathname))) {
      if (href.startsWith("/assets/"))
        assert.ok((await p.request.get(base + href)).ok(), href);
      else assert.ok(paths.includes(href), href);
    }
    if (violations.length) errors.push([path, violations]);
    for (const light of [true, false]) {
      await p.getByLabel("Toggle theme").click();
      await p.waitForFunction(
        (value) =>
          document.documentElement.classList.contains("light") === value,
        light,
      );
      for (const width of [1920, 1440, 1280, 1024, 768, 390, 375, 320]) {
        await p.setViewportSize({ width, height: 850 });
        await p.waitForTimeout(90);
        if (
          await p.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          )
        )
          errors.push("overflow " + path + width);
        const issue = await p.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              "h1,h2,h3,p,small,button,.btn,.role,.signature,.badge",
            ),
          )
            .find((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 3)
            ?.outerHTML.slice(0, 90),
        );
        if (issue) errors.push([path, width, light, issue]);
        if (path === "/" && width === 375 && !light)
          await p.screenshot({ path: "mobile.png" });
      }
    }
    await p.setViewportSize({ width: 1440, height: 900 });
  }
  //END
  const click = async (t) => p.getByText(t, { exact: true }).first().click();
  const heading = async (t) => p.locator("h1").filter({ hasText: t }).waitFor();
  await visit("/");
  await click("View Projects");
  await heading("Projects");
  await click("Developer Tools");
  await p.waitForTimeout(350);
  assert.equal(await p.locator(".project").count(), 1);
  await p.getByLabel("Technology").selectOption("React.js");
  await p.getByLabel("Search projects").fill("code");
  await click("RepoDecode — AI Codebase Intelligence");
  await heading("AI Codebase Intelligence");
  await p.reload();
  await heading("AI Codebase Intelligence");
  await p.goBack();
  await heading("Projects");
  await p.goForward();
  await heading("AI Codebase Intelligence");
  console.log("gallery and history OK");
  await p.keyboard.press("Control+k");
  await p.getByLabel("Search commands").fill("lab");
  await p.keyboard.press("Enter");
  await heading("Playground");
  const terminal = p.getByLabel("Terminal command");
  await terminal.fill("help");
  await terminal.press("Enter");
  await terminal.press("ArrowUp");
  assert.equal(await terminal.inputValue(), "help");
  await terminal.fill("clear");
  await terminal.press("Enter");
  await p.waitForTimeout(150);
  assert.equal(await p.locator(".entry").count(), 0);
  for (const [method, code] of [
    ["GET", "200"],
    ["PATCH", "200"],
    ["DELETE", "204"],
    ["POST", "201"],
  ]) {
    await click(method);
    await click("Run request");
    assert.match(await p.locator("pre").innerText(), new RegExp(code));
  }
  await p.getByRole("button", { name: "Redis", exact: true }).last().click();
  await terminal.fill("skills");
  await terminal.press("Enter");
  await heading("Skills");
  await click("NestJS");
  await click("Zenvlo CRM internship");
  await heading("Zenvlo CRM");
  await click("Sales forecasting");
  await p.getByText(/weighted forecasts/).waitFor();
  console.log("lab and connections OK");
  await p.getByLabel("Toggle theme").click();
  await p.reload();
  await p.waitForSelector("html.light");
  await p.setViewportSize({ width: 380, height: 820 });
  await p.getByLabel("Menu", { exact: true }).click();
  await p.locator("nav").getByText("Contact").click();
  await heading("Let’s talk");
  assert.equal(
    await p.locator(".contact").evaluate((f) => f.checkValidity()),
    false,
  );
  for (const [n, v] of Object.entries({
    Name: "Test",
    Email: "test@example.org",
    Subject: "Hello",
    Message: "Test",
  }))
    await p.locator('[name="' + n + '"]').fill(v);
  await click("Open email draft ↗");
  await p.getByText(/Send the draft/).waitFor();
  await p.locator('header a[href="/resume"]').click();
  await heading("My Resume.");
  const [file] = await Promise.all([
    p.waitForEvent("download"),
    click("Download Resume"),
  ]);
  const { readFileSync } = await import("node:fs");
  assert.ok(
    readFileSync(await file.path()).equals(
      readFileSync("src/assets/Prajin_M_Resume.pdf"),
    ),
  );
  assert.equal(file.suggestedFilename(), "Prajin_M_Resume.pdf");
  console.log("theme mobile contact download OK");
  assert.deepEqual(errors, []);
} finally {
  console.log(errors);
  await browser.close();
  server.httpServer.close();
}
