// Renders favicon PNGs and the Open Graph card with the pre-installed Playwright Chromium.
// Run: node scripts/make-images.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const svg = readFileSync(`${root}/public/favicon.svg`, "utf8");
const font = (p) => "data:font/woff2;base64," + readFileSync(`${root}/node_modules/${p}`).toString("base64");
const photo = "data:image/webp;base64," + readFileSync(`${root}/public/ahammad-ali.webp`).toString("base64");

const browser = await chromium.launch();
const page = await browser.newPage();

for (const [name, size] of [["apple-touch-icon.png", 180], ["icon-192.png", 192], ["icon-512.png", 512], ["favicon-48.png", 48]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>*{margin:0}svg{width:${size}px;height:${size}px;display:block}</style>${svg}`);
  await page.screenshot({ path: `${root}/public/${name}`, omitBackground: true });
}

const mark = svg.replace(/<rect width="64"[^>]*\/>/, "").replace('viewBox="0 0 64 64"', 'viewBox="6 16 52 32"');
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<!doctype html><html><head><style>
@font-face{font-family:SG;src:url(${font("@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2")})}
@font-face{font-family:IN;src:url(${font("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#070912;color:#eceef6;font-family:IN;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(#1d2439 1px,transparent 1px),linear-gradient(90deg,#1d2439 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse 70% 70% at 75% 30%,#000 10%,transparent 70%);opacity:.6}
.glow{position:absolute;right:-120px;top:-180px;width:620px;height:620px;border-radius:50%;background:rgba(123,107,255,.28);filter:blur(120px)}
.wrap{position:absolute;inset:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;align-items:center;gap:22px}
.top svg{height:46px;width:auto}
.name{font-family:SG;font-weight:600;letter-spacing:.18em;font-size:20px}
h1{font-family:SG;font-weight:600;font-size:84px;line-height:.98;letter-spacing:-.045em;max-width:900px}
h1 i{display:inline-block;width:16px;height:16px;background:#7b6bff;border-radius:3px;margin-left:6px}
.bottom{display:flex;align-items:center;justify-content:space-between;color:#a7adc2;font-size:24px}
.who{display:flex;align-items:center;gap:16px}
.who img{width:56px;height:56px;border-radius:50%;border:1px solid #2a3350}
.dom{font-family:SG;color:#eceef6}
</style></head><body><div class="grid"></div><div class="glow"></div><div class="wrap">
<div class="top">${mark}<span class="name">AHAMMAD ALI</span></div>
<h1>Building Intelligent Systems for What's Next<i></i></h1>
<div class="bottom"><div class="who"><img src="${photo}"><span>Independent developer and AI automation engineer, Bangladesh</span></div><span class="dom">ahammadali.tech</span></div>
</div></body></html>`);
await page.waitForTimeout(400);
await page.screenshot({ path: `${root}/public/og.png` });
await browser.close();
console.log("images done");
