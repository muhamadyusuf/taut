/**
 * Generator gambar sampul blog.
 *
 * Sengaja TIDAK memakai generator gambar AI. Setiap sampul digambar dari
 * potongan antarmuka singkat.in yang nyata — address bar berisi slug artikel,
 * QR code asli yang mengarah ke artikelnya, grafik klik — dengan gaya cetak
 * datar: garis tinta tebal, bayangan offset, tanpa gradien mengilap.
 *
 * Pemakaian:
 *   node scripts/blog-covers/generate.mjs --data artikel.json [--only slug1,slug2] [--out public/blog/covers]
 *
 * artikel.json berisi array { slug, title, category, tags, excerpt }, misalnya
 * hasil `npx convex data articles --format jsonLines` yang dirapikan dengan jq.
 * Butuh Google Chrome (untuk merender HTML) dan cwebp (untuk kompresi).
 */

import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { QRCodeSVG } from "qrcode.react";
import { SCENES } from "./scenes.mjs";
import { BESPOKE } from "./bespoke/index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const WIDTH = 1600;
const HEIGHT = 900;

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
}

const dataPath = arg("data");
if (!dataPath) {
  console.error("Wajib: --data <artikel.json>");
  process.exit(1);
}
const only = arg("only")?.split(",").map((s) => s.trim());
const outDir = path.resolve(ROOT, arg("out", "public/blog/covers"));
mkdirSync(outDir, { recursive: true });

const logoDataUri =
  "data:image/svg+xml;base64," +
  readFileSync(path.join(ROOT, "public/logo.svg")).toString("base64");

/** Angka acak yang selalu sama untuk slug yang sama — sampul bisa dibuat ulang. */
function seededRandom(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function qrSvg(value, size, fg = "#1f2b3d", bg = "#ffffff", level = "M") {
  return renderToStaticMarkup(
    createElement(QRCodeSVG, { value, size, level, fgColor: fg, bgColor: bg, marginSize: 0 })
  );
}

const escapeHtml = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function page(theme, body) {
  return `<!doctype html>
<html lang="id"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    font-family: "Poppins", sans-serif; color: var(--ink); background: var(--bg);
    position: relative; -webkit-font-smoothing: antialiased;
    --ink: #1f2b3d; --muted: #64748b; --line: #1f2b3d;
    --bg: ${theme.bg}; --accent: ${theme.accent}; --accent-soft: ${theme.accentSoft};
  }
  .dots { position: absolute; inset: 0;
    background-image: radial-gradient(circle, rgba(31,43,61,.13) 1.4px, transparent 1.6px);
    background-size: 34px 34px; background-position: 17px 17px; }
  .abs { position: absolute; }
  .card { background: #fff; border: 3px solid var(--line); border-radius: 26px; box-shadow: 10px 10px 0 var(--line); }
  .mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
  .pill { display: inline-flex; align-items: center; height: 44px; padding: 0 20px; border: 2.5px solid var(--line);
    border-radius: 999px; font-weight: 600; font-size: 20px; background: #fff; }
  .logo { position: absolute; right: 120px; bottom: 56px; display: flex; align-items: center; gap: 10px;
    font-weight: 700; font-size: 25px; letter-spacing: -0.3px; color: var(--ink); }
  .logo img { width: 36px; height: 36px; }
  .logo .tld { color: #0193ff; }
</style></head>
<body>
  <div class="dots"></div>
  ${body}
  <div class="logo"><img src="${logoDataUri}" alt=""><span>singkat<span class="tld">.in</span></span></div>
</body></html>`;
}

function render(article) {
  const scene = BESPOKE[article.slug] ?? SCENES[article.category] ?? SCENES["Dasar Shortlink"];
  const rand = seededRandom(article.slug);
  const helpers = { rand, qrSvg, escapeHtml };
  const { theme, body } = scene(article, helpers);

  const work = path.join(tmpdir(), `cover-${process.pid}`);
  mkdirSync(work, { recursive: true });
  const htmlFile = path.join(work, `${article.slug}.html`);
  const pngFile = path.join(work, `${article.slug}.png`);
  writeFileSync(htmlFile, page(theme, body));

  execFileSync(CHROME, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${WIDTH},${HEIGHT}`,
    "--virtual-time-budget=10000",
    `--screenshot=${pngFile}`,
    `file://${htmlFile}`,
  ], { stdio: "ignore" });

  const webpFile = path.join(outDir, `${article.slug}.webp`);
  execFileSync("cwebp", ["-quiet", "-q", "86", "-m", "6", pngFile, "-o", webpFile]);
  rmSync(htmlFile);
  rmSync(pngFile);
  return webpFile;
}

const articles = JSON.parse(readFileSync(path.resolve(dataPath), "utf8"));
const targets = only ? articles.filter((a) => only.includes(a.slug)) : articles;

for (const article of targets) {
  const file = render(article);
  console.log(`✓ ${path.relative(ROOT, file)}`);
}
