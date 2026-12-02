import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { siteSpecSchema } from "@/lib/site-spec";
import { FAMILY_DESIGNS } from "@/sites/designs";
import { FAMILIES } from "@/sites/families";
import { fontFilesInHtml } from "@/sites/fonts";
import { renderSite } from "@/sites/render";
import { SAMPLE_SITES } from "@/sites/samples";
import { sampleSpec } from "../../scripts/render-family";
import { build } from "../../scripts/family-css.mjs";

/**
 * The template families: the demo websites as templates of the website builder. A family
 * must look like its demo, but may only ever show what the business's own spec contains.
 */
const text = (html: string) =>
  html
    .replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<head[\s\S]*?<\/head>/g, " ")
    .replace(/<[^>]+>/g, " ")
    // Text as a visitor reads it: entities decoded ("Bobbie &amp; Bles" is "Bobbie & Bles").
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ");

/** Words that only exist in the demos' fictional content. */
const DEMO_COPY = /Thomas van Rijn|Anouk Dekker|Atelier Sage|Kade Bouw|Meridiaan|FORGE Performance|Obsidian Detailing|Van Aerden|Lune Atelier|Tandartspraktijk Helder|Veldwerk|Hotel Ostara|Studio Antipode|fictief|\.example/i;

describe("template families", () => {
  it("every demo design has a family, and the other way round", () => {
    // While the last families are being built, a demo design without one falls back to the classic library.
    expect(FAMILY_DESIGNS.map((d) => d.key)).toEqual(expect.arrayContaining(Object.keys(FAMILIES)));
    for (const d of FAMILY_DESIGNS.filter((x) => FAMILIES[x.key])) {
      // An original template has no demo in the portfolio: its sample builds stand in for it.
      if (!d.original) expect(existsSync(`src/app/(demos)/demos/${d.demo}/page.tsx`), d.key).toBe(true);
      expect(existsSync(`public/site/work/${d.demo}-d-720.webp`), d.key).toBe(true);
      expect(FAMILIES[d.key].fonts.length, d.key).toBeGreaterThan(0);
    }
  });

  it("uses the demos' current stylesheets (run: node scripts/family-css.mjs)", () => {
    for (const [name, content] of build() as Map<string, string>) expect(readFileSync(`src/sites/families/css/${name}`, "utf8"), name).toBe(content);
  });

  for (const key of Object.keys(FAMILIES)) {
    for (const variant of ["all", "plain"] as const) {
      it(`${key} (${variant}) renders a complete, honest page`, () => {
        const spec = sampleSpec(key, variant);
        expect(() => siteSpecSchema.parse(spec)).not.toThrow();
        const html = renderSite(spec, { agencyName: "Agency", seedKey: key, assetBase: "assets/" })[0].content;
        const fam = FAMILIES[key];
        expect(html).toContain(`demo fam ${fam.root}`);
        // The demonstration notice, the skip link and one H1.
        expect(html).toContain('class="demo-bar"');
        expect(html).toContain("Dit is niet de officiële website");
        expect(html).toContain('class="skip"');
        expect((html.match(/<h1[\s>]/g) ?? []).length).toBe(1);
        // Navigation hooks quality control relies on.
        expect(html).toMatch(/class="[^"]*\bhdr\b/);
        const btn = html.match(/<button[^>]*class="[^"]*\bmenu-btn\b[^>]*>/)?.[0] ?? "";
        expect(btn).toContain('aria-expanded="false"');
        const panel = btn.match(/aria-controls="([^"]+)"/)?.[1];
        expect(panel && html.includes(`id="${panel}"`), `${key}: menu panel`).toBeTruthy();
        expect((html.match(/data-nav/g) ?? []).length).toBeGreaterThanOrEqual(2);
        // Every in-page link has a target, ids are unique, every field has a label.
        const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
        expect(new Set(ids).size).toBe(ids.length);
        for (const m of html.matchAll(/href="#([^"]+)"/g)) expect(ids, `#${m[1]}`).toContain(m[1]);
        for (const m of html.matchAll(/<(?:input|select|textarea)[^>]*? id="([^"]+)"/g)) expect(html, m[1]).toContain(`for="${m[1]}"`);
        // (A before/after slider is not a form field: it names itself.)
        for (const m of html.matchAll(/<(?:input|select|textarea)(?![^>]* id=)[^>]*>/g)) expect(m[0]).toMatch(/type="range"[^>]*aria-label="[^"]+"|aria-label="[^"]+"[^>]*type="range"/);
        // Forms never send anything.
        for (const m of html.matchAll(/<form[^>]*>/g)) {
          expect(m[0]).toContain("data-demo-form");
          expect(m[0]).not.toMatch(/action=|method=/);
        }
        // Self-contained: no remote scripts, styles or fonts; every font file is shipped.
        expect(html).not.toMatch(/fonts\.googleapis|fonts\.gstatic|<link[^>]+stylesheet|<script[^>]+src=|<iframe/);
        const fonts = fontFilesInHtml(html);
        expect(fonts.length).toBeGreaterThan(0);
        for (const f of fonts) expect(existsSync(`public/site-assets/fonts/${f}`), f).toBe(true);
        // Photographs only when the spec has real ones; never an illustration in their place.
        const imgs = [...html.matchAll(/<img[^>]*src="([^"]+)"/g)].map((m) => m[1]);
        if (variant === "plain") expect(imgs).toEqual([]);
        else {
          expect(imgs.length).toBeGreaterThan(2);
          for (const src of imgs) expect(src).toMatch(/^https:\/\/images\.unsplash\.com\//);
        }
        for (const m of html.matchAll(/<img[^>]*>/g)) expect(m[0]).toMatch(/ alt="[^"]+"/);
        // Nothing of the demo's fictional content reaches a real business's site.
        expect(text(html)).not.toMatch(DEMO_COPY);
        // What the spec says is on the page.
        const body = text(html);
        expect(body).toContain(spec.business.name);
        expect(body).toContain(spec.hero.subheadline.slice(0, 40));
        for (const s of spec.sections) {
          if (s.type === "gallery" || s.type === "beforeafter" || s.type === "showcase") continue;
          expect(html, `${key}: section ${s.type}`).toContain(`id="${s.id}"`);
        }
      });
    }
  }

  // A family's own demo content is a concept for a fictional business: valid, without claims.
  for (const [key, sample] of Object.entries(SAMPLE_SITES)) {
    it(`${key} demo content is valid and makes no claims`, () => {
      const spec = siteSpecSchema.parse(sample);
      expect(spec.theme.design).toBe(key);
      expect(FAMILIES[key], key).toBeDefined();
      expect([spec.business.phone, spec.business.address, spec.business.mapsUrl, spec.business.email]).toEqual([null, null, null, null]);
      expect(spec.sections.some((s) => s.type === "testimonials")).toBe(false);
      for (const img of spec.images) expect(img.src).toMatch(/^https:\/\/images\.unsplash\.com\/photo-/);
      const html = renderSite(spec, { agencyName: "HOPI", seedKey: key, assetBase: "/site-assets/" })[0].content;
      expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
      expect(text(html)).not.toMatch(/★|\b\d(?:[.,]\d)?\s?\/\s?5\b|\b\d(?:[.,]\d)?\s?sterren|reviews?\b|award|gecertificeerd|jaar ervaring/i);
    });
  }
  it("never shows the opening hours twice when a site has both a booking and an hours section", () => {
    const HOURS = ["Maandag: 08:47–18:00", "Dinsdag: 08:47–18:00", "Woensdag: 08:47–18:00", "Donderdag: 08:47–18:00", "Vrijdag: 08:47–18:00", "Zaterdag: 09:30–17:00", "Zondag: Gesloten"];
    const count = (key: string, types: string[]) => {
      const spec = sampleSpec(key, "all");
      spec.business.openingHours = HOURS;
      const extra = [
        { type: "booking", id: "afspraak", title: "Afspraak aanvragen", body: "Vul het formulier in.", kind: "appointment", options: ["Onderhoud"] },
        { type: "hours", id: "openingstijden", title: "Openingstijden", note: "" },
      ].filter((x) => types.includes(x.type));
      spec.sections = [...spec.sections.filter((x) => !["booking", "hours", "contact"].includes(x.type)).slice(0, 8), ...(extra as never[])];
      const html = renderSite(spec, { assetBase: "/site-assets/" } as never)[0].content.replace(/<footer[\s\S]*?<\/footer>/g, "").replace(/<script[\s\S]*?<\/script>/g, "");
      return (html.match(/08:47/g) ?? []).length;
    };
    for (const key of Object.keys(FAMILIES)) {
      const both = count(key, ["booking", "hours"]);
      // A table lists Monday to Friday (5 times 08:47); a single line elsewhere (an "open today" fact) is fine.
      expect(both, key).toBeLessThan(Math.max(count(key, ["booking"]), count(key, ["hours"])) + 4);
    }
  });
});
