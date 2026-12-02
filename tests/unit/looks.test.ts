import { describe, expect, it } from "vitest";
import { BUSINESS_CATEGORIES } from "@/lib/constants";
import { LOOKS_OF_CATEGORY, looksFor, selectLook, toneOf, type UsedLook } from "@/lib/design-select";
import { buildBlueprintSpec } from "@/lib/site-blueprints";
import { brandColorway, COLORWAYS, colorwayCount, colorwayOf, contrastRatio, hueDistance, hueOf, recolor, shiftHex } from "@/sites/colorways";
import { FAMILIES } from "@/sites/families";
import { renderSite } from "@/sites/render";

const biz = (name: string, category = "restaurant", city = "Rotterdam") => ({ name, category, city, text: "" });

/** Builds websites one after another, each seeing the ones before it. */
function run(businesses: ReturnType<typeof biz>[]) {
  const used: UsedLook[] = [];
  return businesses.map((b) => {
    const look = selectLook(b, used);
    used.push({ family: look.design.key, variation: look.variation, category: b.category, city: b.city });
    return `${look.design.key}:${look.variation}`;
  });
}

describe("colourways", () => {
  it("every family has two colourways, and every design list names real families", () => {
    for (const key of Object.keys(FAMILIES)) expect(COLORWAYS[key]?.length, key).toBe(2);
    for (const [cat, list] of Object.entries(LOOKS_OF_CATEGORY)) for (const f of list) expect(FAMILIES[f], `${cat} → ${f}`).toBeDefined();
  });

  it("every business category has more than one design", () => {
    for (const c of BUSINESS_CATEGORIES) expect((LOOKS_OF_CATEGORY[c.key] ?? []).length, c.key).toBeGreaterThan(1);
  });

  it("moves colours but leaves greys, white and black alone", () => {
    const cw = colorwayOf("forge", 1)!;
    expect(shiftHex("#d7ff3e", cw)).not.toBe("#d7ff3e");
    expect(shiftHex("#0b0b0b", cw)).toBe("#0b0b0b");
    expect(recolor("color:#fff;background:rgba(255,255,255,.2)", cw)).toBe("color:#fff;background:rgba(255,255,255,.2)");
    expect(recolor("a{color:rgba(215,255,62,0.4)}", cw)).not.toContain("215,255,62");
    expect(recolor("a{color:#d7ff3e}", null)).toBe("a{color:#d7ff3e}");
  });

  it("renders each colourway differently, and the original exactly as before", () => {
    for (const key of Object.keys(FAMILIES)) {
      const spec = buildBlueprintSpec({ name: "Voorbeeld", category: "restaurant", city: "Rotterdam", phone: null, address: null, openingHours: null, googleMapsUrl: null }, key);
      const html = [0, 1, 2].map((v) => renderSite({ ...spec, theme: { ...spec.theme, variation: v } }, { agencyName: "HOPI", seedKey: key, assetBase: "/a/" })[0].content);
      expect(new Set(html).size, key).toBe(3);
      expect(renderSite(spec, { agencyName: "HOPI", seedKey: key, assetBase: "/a/" })[0].content).toBe(html[0]);
    }
  });
});

describe("look selection", () => {
  it("gives the first business of a kind its best-fitting light design, in its original colours", () => {
    for (const c of BUSINESS_CATEGORIES) {
      const b = biz(`Zaak ${c.key}`, c.key);
      const look = selectLook(b, []);
      const light = looksFor(b).filter((f) => toneOf(f) === "light");
      if (light.length) expect(look.design.key, c.key).toBe(light[0]);
      expect(toneOf(look.design.key), c.key).toBe("light");
      expect(look.variation).toBe(0);
    }
  });

  it("uses a dark design only when dark mode is chosen", () => {
    for (const c of BUSINESS_CATEGORIES) {
      const b = biz(`Zaak ${c.key}`, c.key);
      expect(toneOf(selectLook(b, [], "dark").design.key), c.key).toBe("dark");
    }
    expect(selectLook(biz("Restaurant Nacht"), [], "dark").design.key).toBe("vesper");
  });

  it("never repeats a look for businesses of the same kind until every look is used", () => {
    const n = LOOKS_OF_CATEGORY.restaurant.filter((f) => toneOf(f) === "light").reduce((s, f) => s + colorwayCount(f), 0);
    const looks = run(Array.from({ length: n }, (_, i) => biz(`Restaurant ${i}`)));
    expect(new Set(looks).size).toBe(n);
  });

  it("gives the second business in the same city another design, not only other colours", () => {
    const [a, b] = run([biz("Trattoria Uno"), biz("Bistro Due")]);
    expect(a.split(":")[0]).not.toBe(b.split(":")[0]);
  });

  it("is not affected by other kinds of business", () => {
    const used: UsedLook[] = [{ family: "ostara", variation: 0, category: "lawyer", city: "Rotterdam" }];
    expect(selectLook(biz("Restaurant Eén"), used).design.key).toBe(selectLook(biz("Restaurant Eén"), []).design.key);
  });

  it("is deterministic", () => {
    const seq = [biz("A"), biz("B"), biz("C", "restaurant", "Utrecht"), biz("D")];
    expect(run(seq)).toEqual(run(seq));
  });
});

describe("brand colour on a design", () => {
  const BRANDS = ["#1f5fbf", "#1f8a4c", "#c8202c", "#7a3fbf", "#f2c200", "#0b8a8a"];
  const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
  it("moves the accent to the brand colour and keeps button text readable in every design", () => {
    for (const [key, fam] of Object.entries(FAMILIES)) {
      const before = contrastRatio(rgb(fam.accent), rgb(fam.onAccent));
      for (const brand of BRANDS) {
        const cw = brandColorway(fam.accent, fam.onAccent, brand);
        if (!cw) continue; // a monochrome design keeps its own look
        const accent = shiftHex(fam.accent, cw);
        expect(hueDistance(hueOf(accent)!, hueOf(brand)!), `${key} → ${brand}`).toBeLessThan(25);
        expect(contrastRatio(rgb(accent), rgb(shiftHex(fam.onAccent, cw))), `${key} → ${brand}`).toBeGreaterThanOrEqual(Math.min(4.5, before) - 0.35);
      }
    }
  });
  it("renders a business's brand colour instead of the colourway", () => {
    const spec = buildBlueprintSpec({ name: "Garage Test", category: "car_repair", city: "Apeldoorn", phone: null, address: null, openingHours: null, googleMapsUrl: null }, "kade");
    const plain = renderSite(spec, { agencyName: "HOPI", seedKey: "k", assetBase: "/a/" })[0].content;
    const branded = renderSite({ ...spec, theme: { ...spec.theme, brand: { accent: "#1f5fbf" } } }, { agencyName: "HOPI", seedKey: "k", assetBase: "/a/" })[0].content;
    expect(branded).not.toBe(plain);
  });
});

describe("typography per business", () => {
  it("every design offers alternatives and keeps a chosen pairing valid", async () => {
    const { FAMILIES } = await import("@/sites/families");
    const { fontOptions, pickFonts, validFontChoice } = await import("@/sites/font-pairs");
    for (const [k, fam] of Object.entries(FAMILIES)) {
      const o = fontOptions(fam.fonts);
      expect(o.display[0], k).toBe(fam.fonts[0]);
      const taken: { display?: string; body?: string }[] = [];
      const seen = new Set<string>();
      for (let i = 0; i < 4; i++) {
        const f = pickFonts(fam.fonts, undefined, taken, `biz-${i}`);
        if (f.display || f.body) expect(validFontChoice(fam.fonts, f), k).not.toBeNull();
        seen.add(`${f.display ?? fam.fonts[0]}|${f.body ?? fam.fonts[1]}`);
        taken.push(f);
      }
      expect(seen.size, k).toBe(Math.min(4, o.display.filter((d) => d !== fam.fonts[1]).length * Math.max(1, o.body.length)));
    }
  });
  it("uses the planned faces unless another site already has that pairing", async () => {
    const { pickFonts, fontOptions } = await import("@/sites/font-pairs");
    const fonts = ["Playfair Display", "Inter"];
    const o = fontOptions(fonts);
    const want = { display: o.display[1], body: o.body[2] };
    expect(pickFonts(fonts, want, [], "a")).toEqual(want);
    expect(pickFonts(fonts, want, [want], "a")).not.toEqual(want);
    expect(pickFonts(fonts, { display: "Comic Sans" }, [], "a").display).not.toBe("Comic Sans");
  });
});

describe("section order per business", () => {
  it("does not open with the section sister sites open with, keeps contact last and drops nothing", async () => {
    const { distinctOpening } = await import("@/server/website/creative");
    const a = ["statement", "services", "features", "showcase", "booking", "contact"].map((type) => ({ type }));
    const out = distinctOpening(a, [["statement", "services", "showcase", "contact"]]);
    expect(out[0].type).not.toBe("statement");
    expect(out.at(-1)!.type).toBe("contact");
    expect(out.map((x) => x.type).sort()).toEqual(a.map((x) => x.type).sort());
    expect(distinctOpening(a, [])).toBe(a);
    expect(distinctOpening(a, [["menu", "contact"]])).toBe(a);
  });
});

describe("hero arrangement per business", () => {
  it("applies only arrangements the design supports, and cover only with a photograph", async () => {
    const { heroVariantOf } = await import("@/sites/families/kit");
    const { FAMILIES } = await import("@/sites/families");
    const spec = (hero?: string) => ({ theme: { hero } }) as never;
    expect(heroVariantOf(spec("cover"), FAMILIES.kade, true)).toBe("cover");
    expect(heroVariantOf(spec("cover"), FAMILIES.kade, false)).toBeNull();
    expect(heroVariantOf(spec("mirror"), FAMILIES.kade, false)).toBeNull();
    expect(heroVariantOf(spec("mirror"), FAMILIES.kade, true)).toBe("mirror");
    expect(heroVariantOf(spec(undefined), FAMILIES.kade, true)).toBeNull();
    const without = Object.values(FAMILIES).find((f) => !f.heroVariants)!;
    expect(heroVariantOf(spec("mirror"), without, true)).toBeNull();
  });
});

describe("hero arrangements declared by designs", () => {
  it("the split arrangement needs a photograph; designs only declare the ones they style", async () => {
    const { heroVariantOf } = await import("@/sites/families/kit");
    const { FAMILIES } = await import("@/sites/families");
    const spec = (hero?: string) => ({ theme: { hero } }) as never;
    expect(heroVariantOf(spec("split"), FAMILIES.ostara, true)).toBe("split");
    expect(heroVariantOf(spec("split"), FAMILIES.ostara, false)).toBeNull();
    expect(heroVariantOf(spec("mirror"), FAMILIES.ostara, true)).toBeNull();
    for (const f of Object.values(FAMILIES))
      for (const v of f.heroVariants ?? []) expect(new RegExp(`\\[data-hero="?${v}"?\\]`).test(f.extra), `${f.key} ${v}`).toBe(true);
  });
});

describe("research text does not move a specific category", () => {
  it("a cleaner whose research mentions poetsen or coating stays a cleaner, and no site gets Torque", async () => {
    const { selectIndustry, looksFor, selectLook } = await import("@/lib/design-select");
    const b = { category: "cleaning", name: "MaxiClean Sint-Niklaas", text: "Wij poetsen ramen, coating en autowassen" };
    expect(selectIndustry(b).design.key).toBe("cleaning");
    expect(looksFor(b)).not.toContain("torque");
    for (const category of ["car_repair", "car_detailing", "car_dealer", "local_service", "gym", "cleaning"]) expect(selectLook({ category, name: "Test" }, []).design.key).not.toBe("torque");
    // A restaurant may still be refined by its research (its cuisine).
    expect(selectIndustry({ category: "restaurant", name: "De Hoek", text: "verse sushi en sashimi" }).design.key).toBe("sushi");
  });
});

describe("retired designs", () => {
  it("no business category can get a retired design (Kade, Torque)", async () => {
    const { selectLook, looksFor, RETIRED_FAMILIES } = await import("@/lib/design-select");
    const { BUSINESS_CATEGORIES } = await import("@/lib/constants");
    for (const c of BUSINESS_CATEGORIES) {
      expect(RETIRED_FAMILIES.has(c.family), c.key).toBe(false);
      for (const f of looksFor({ category: c.key, name: "Test" })) expect(RETIRED_FAMILIES.has(f), `${c.key}: ${f}`).toBe(false);
      for (const tone of ["light", "dark"] as const) expect(RETIRED_FAMILIES.has(selectLook({ category: c.key, name: "Test" }, [], tone).design.key), c.key).toBe(false);
    }
  });
});
