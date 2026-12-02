// Dev utility for the third template wave: renders one template with its own demo content
// ("demo") and with the two generic sample businesses ("all": every section type with
// photographs, "plain": no photographs), then checks every render in a real browser at phone,
// tablet and desktop width and saves screenshots for review.
//   npx tsx scripts/wave3-check.tsx <key> [--shots]
// Output: .samples/w3/<key>/<variant>.html, .samples/w3/<key>/<variant>-<width>.png (with --shots)
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { renderSite } from "../src/sites/render";
import { SAMPLE_SITES } from "../src/sites/samples";
import { sampleSpec } from "./render-family";

const key = process.argv[2];
const shots = process.argv.includes("--shots");
if (!key) throw new Error("usage: npx tsx scripts/wave3-check.tsx <key> [--shots]");
const dir = resolve(`.samples/w3/${key}`);
mkdirSync(dir, { recursive: true });
const assetBase = `file://${resolve("public/site-assets")}/`;
const specs = { demo: SAMPLE_SITES[key], all: sampleSpec(key, "all"), plain: sampleSpec(key, "plain") };
for (const [v, spec] of Object.entries(specs)) writeFileSync(`${dir}/${v}.html`, renderSite(spec, { agencyName: "HOPI", seedKey: key, assetBase })[0].content);

(async () => {
  const b = await chromium.launch();
  let problems = 0;
  for (const v of Object.keys(specs)) {
    for (const width of [390, 768, 1440]) {
      const ctx = await b.newContext({ viewport: { width, height: width < 800 ? 844 : 900 } });
      const p = await ctx.newPage();
      const errors: string[] = [];
      p.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
      p.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text().slice(0, 160)}`));
      p.on("requestfailed", (r) => errors.push(`failed: ${r.url().slice(0, 120)}`));
      p.on("response", (r) => r.status() >= 400 && errors.push(`http ${r.status()}: ${r.url().slice(0, 120)}`));
      await p.goto(`file://${dir}/${v}.html`, { waitUntil: "load" });
      await p.evaluate(async () => {
        // Smooth scrolling would stop the scripted scroll early: scroll instantly here.
        document.documentElement.style.scrollBehavior = "auto";
        await document.fonts.ready;
        // Scroll through the page so lazy images and scroll reveals run.
        for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 60)); }
        window.scrollTo({ top: 0, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 400));
      });
      const r = await p.evaluate(() => {
        const out: string[] = [];
        const over = document.documentElement.scrollWidth - innerWidth;
        if (over > 1) out.push(`horizontal overflow ${over}px`);
        // Elements sticking out of the viewport on the right (visible, not clipped by an ancestor).
        for (const img of document.querySelectorAll("img")) if (img.complete && img.naturalWidth === 0 && getComputedStyle(img).display !== "none") out.push(`broken image ${img.getAttribute("src")?.slice(0, 80)}`);
        for (const h of document.querySelectorAll("h1,h2,h3")) {
          const tw = document.createTreeWalker(h, 4); let n: Node | null; const rg = document.createRange();
          while ((n = tw.nextNode())) {
            const pe = n.parentElement; if (!pe || pe.closest("svg") || pe.getBoundingClientRect().width < 3) continue;
            for (const m of (n as Text).data.matchAll(/\S+/g)) {
              if (m[0].length < 4) continue;
              rg.setStart(n, m.index!); rg.setEnd(n, m.index! + m[0].length);
              const tops = [...rg.getClientRects()].filter((x) => x.width >= 1).map((x) => Math.round(x.top));
              if (tops.length && Math.max(...tops) - Math.min(...tops) > 2) out.push(`word split in heading: "${m[0]}"`);
            }
          }
        }
        for (const a of document.querySelectorAll('a[href^="#"]')) { const id = a.getAttribute("href")!.slice(1); if (id && !document.getElementById(id)) out.push(`link to missing #${id}`); }
        const btn = document.querySelector(".menu-btn") as HTMLElement | null;
        if (!btn) out.push("no .menu-btn");
        // Text smaller than 12px on a phone is hard to read.
        if (innerWidth < 500) {
          let small = 0;
          for (const el of document.querySelectorAll("p,li,a,span,button,label,dd,dt")) { const t = (el as HTMLElement).innerText?.trim(); if (!t || (el as HTMLElement).offsetParent === null) continue; if (parseFloat(getComputedStyle(el).fontSize) < 11.5 && !el.closest(".demo-bar")) small++; }
          if (small > 6) out.push(`${small} text elements under 11.5px on a phone`);
        }
        return out;
      });
      // The menu opens on a phone.
      if (width === 390) {
        const btn = p.locator(".menu-btn").first();
        if ((await btn.count()) && (await btn.isVisible())) {
          await btn.click();
          await p.waitForTimeout(500);
          if ((await btn.getAttribute("aria-expanded")) !== "true") r.push("menu button does not set aria-expanded=true");
          const panel = await btn.getAttribute("aria-controls");
          if (panel && !(await p.locator(`#${panel}`).isVisible())) r.push("menu panel not visible after opening");
          if (shots) await p.screenshot({ path: `${dir}/${v}-${width}-menu.png` });
          await btn.click().catch(() => {});
        }
      }
      if (shots) {
        await p.screenshot({ path: `${dir}/${v}-${width}.png` });
        await p.screenshot({ path: `${dir}/${v}-${width}-full.png`, fullPage: true });
      }
      const all = [...new Set([...r, ...errors])];
      if (all.length) { problems += all.length; console.log(`${v} @${width}:\n  ${all.join("\n  ")}`); }
      await ctx.close();
    }
  }
  await b.close();
  console.log(problems ? `${problems} problem(s)` : "no problems");
})();
