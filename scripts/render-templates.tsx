// Build step: renders one sample build per template into public/site-assets/templates/
// for the template library (static files: no server rendering, cacheable). The templates are
// the demo designs; the sample is a complete page for a fictional example business, with the
// sample photographs and without phone number, address or map link.
import { mkdirSync, writeFileSync } from "node:fs";
import { FAMILY_DESIGNS } from "../src/sites/designs";
import { FAMILIES } from "../src/sites/families";
import { colorwayCount } from "../src/sites/colorways";
import { renderSite } from "../src/sites/render";
import { SAMPLE_SITES } from "../src/sites/samples";
import { sampleSpec } from "./render-family";
import { TEMPLATE_DEMOS } from "../src/demos/catalog-templates";

const OUT = "public/site-assets/templates";
mkdirSync(OUT, { recursive: true });
const live = FAMILY_DESIGNS.filter((d) => FAMILIES[d.key]);
let n = 0;
for (const d of live) {
  // One sample per look: the original colours (<key>.html) and each colourway (<key>-<n>.html).
  for (let variation = 0; variation < colorwayCount(d.key); variation++) {
    // A family with its own complete demo content uses it; the others the generic sample business.
    const own = SAMPLE_SITES[d.key];
    const spec = own ? structuredClone(own) : sampleSpec(d.key, "all", true);
    spec.theme.variation = variation;
    const [index] = renderSite(spec, { agencyName: "HOPI", seedKey: d.key, assetBase: "/site-assets/" });
    writeFileSync(`${OUT}/${d.key}${variation ? `-${variation}` : ""}.html`, index.content);
    n++;
  }
}
console.log(`Rendered ${n} template previews to ${OUT}`);

// The portfolio demos made from a template: its own demo content with the HOPI bar (served at /demos/<key>).
const SHOWCASE = "public/site-assets/showcase";
mkdirSync(SHOWCASE, { recursive: true });
for (const d of TEMPLATE_DEMOS) {
  const spec = SAMPLE_SITES[d.slug];
  if (!spec) throw new Error(`no demo content for ${d.slug}`);
  const [index] = renderSite(structuredClone(spec), { agencyName: "HOPI", seedKey: d.slug, assetBase: "/site-assets/", showcase: { back: `/werk/${d.slug}`, get: `/werk/${d.slug}#contact` } });
  writeFileSync(`${SHOWCASE}/${d.slug}.html`, index.content);
}
console.log(`Rendered ${TEMPLATE_DEMOS.length} portfolio demos to ${SHOWCASE}`);
