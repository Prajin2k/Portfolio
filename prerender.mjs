import { preview } from "vite";
import { chromium } from "playwright-core";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const distDir = join(process.cwd(), "dist");
const template = readFileSync(join(distDir, "index.html"), "utf8");
const sitemap = readFileSync(join(process.cwd(), "public", "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>https:\/\/prajindev\.vercel\.app([^<]*)<\/loc>/g)].map(
  (m) => m[1] || "/",
);

function findChrome() {
  if (process.env.CHROME && existsSync(process.env.CHROME)) return process.env.CHROME;
  for (const p of [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  ]) {
    if (existsSync(p)) return p;
  }
  return null;
}

const localChrome = findChrome();
const sparticuz = localChrome ? null : (await import("@sparticuz/chromium")).default;
const executablePath = localChrome ?? (await sparticuz.executablePath());

const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const base = "http://127.0.0.1:" + server.httpServer.address().port;
const browser = await chromium.launch({
  executablePath,
  args: sparticuz ? sparticuz.args : ["--no-sandbox"],
});

function escapeAttr(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeHtml(s) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: "load" });
    await page.waitForSelector("main h1", { timeout: 8000 });
    await page.waitForFunction(() => {
      const h1 = document.querySelector("main h1");
      return Boolean(h1 && h1.textContent && h1.textContent.trim().length > 0);
    });
    await page.waitForTimeout(150);

    const data = await page.evaluate(() => {
      const root = document.getElementById("root");
      const clone = root.cloneNode(true);
      clone.querySelectorAll('script:not([type="application/ld+json"]), style, canvas, .assistant').forEach((el) => el.remove());
      clone.querySelectorAll("[style]").forEach((el) => {
        if (el.style.opacity === "0") el.style.opacity = "1";
        if (el.style.transform) el.style.transform = "";
      });
      return {
        title: document.title,
        desc: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
        robots: document.querySelector('meta[name="robots"]')?.getAttribute("content") || "index, follow",
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
        h1: document.querySelector("main h1")?.textContent?.trim() || "",
        bodyHtml: clone.innerHTML,
      };
    });

    if (!data.title || !data.desc || !data.canonical || !data.h1 || !data.bodyHtml.trim()) {
      throw new Error(`Prerender validation failed on route ${route}`);
    }
    if (route === "/" && (!data.bodyHtml.includes("Prajin M") || !data.bodyHtml.includes("Software &amp; AI Developer"))) {
      throw new Error("Prerendered homepage missing critical hero identity text");
    }

    let html = template;
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(data.title)}</title>`);
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeAttr(data.desc)}" />`,
    );
    html = html.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${escapeAttr(data.robots)}" />`,
    );
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeAttr(data.canonical)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeAttr(data.title)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeAttr(data.desc)}" />`,
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${escapeAttr(data.canonical)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeAttr(data.title)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeAttr(data.desc)}" />`,
    );
    html = html.replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:url" content="${escapeAttr(data.canonical)}" />`,
    );
    html = html.replace('<div id="root"></div>', `<div id="root">${data.bodyHtml}</div>`);

    const outPath =
      route === "/"
        ? join(distDir, "index.html")
        : join(distDir, ...route.split("/").filter(Boolean), "index.html");
    mkdirSync(join(outPath, ".."), { recursive: true });
    writeFileSync(outPath, html);
  }
  console.log(`Prerendered ${routes.length} routes into dist/.`);
} finally {
  await browser.close();
  server.httpServer.close();
}
