// Takes the library thumbnail of original templates (no portfolio demo): the first screen of the
// template's own demo content at 1440×900, saved as public/site/work/<key>-d-720.webp.
//   npx tsx scripts/shoot-templates.tsx <key> [<key> ...]
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import { renderSite } from "../src/sites/render";
import { SAMPLE_SITES } from "../src/sites/samples";

const keys = process.argv.slice(2);
const tmp = resolve(".samples/thumbs");
mkdirSync(tmp, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const key of keys) {
    const spec = SAMPLE_SITES[key];
    if (!spec) throw new Error(`no demo content for ${key}`);
    const file = `${tmp}/${key}.html`;
    writeFileSync(file, renderSite(structuredClone(spec), { agencyName: "HOPI", seedKey: key, assetBase: `file://${resolve("public/site-assets")}/` })[0].content);
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    await p.goto(`file://${file}`, { waitUntil: "load" });
    await p.evaluate(async () => {
      for (const i of document.images) i.loading = "eager";
      await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => ((i.onload = r), (i.onerror = r))))));
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => i.decode().catch(() => null)));
    });
    // Let the opening animations finish, then hide the demo bar.
    await p.waitForTimeout(3500);
    await p.addStyleTag({ content: ".demo-bar{display:none!important}" });
    await p.waitForTimeout(200);
    const top = await p.screenshot();
    await sharp(top).resize({ width: 720 }).webp({ quality: 74, effort: 6 }).toFile(`public/site/work/${key}-d-720.webp`);
    await sharp(top).resize({ width: 1440 }).webp({ quality: 78, effort: 6 }).toFile(`public/site/work/${key}-d-1440.webp`);
    console.log("shot", key);
    await ctx.close();
  }
  await b.close();
})();
