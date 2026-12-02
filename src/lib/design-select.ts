import { BUSINESS_CATEGORIES } from "@/lib/constants";
import { DESIGNS, getDesign, type Design } from "@/sites/designs";
import { colorwayCount, colorwayName } from "@/sites/colorways";
import { WAVE3 } from "@/sites/wave3";

/**
 * Design selection engine (rule-based, free, deterministic).
 *
 * A site has an INDUSTRY (what kind of business this is: it decides the default content,
 * the structure and the photographs to look for) and a LOOK (one of the demo designs of the
 * portfolio, rendered by a template family).
 * 1. Signals in the business name / research text pick a specialised industry.
 * 2. Otherwise the business category's default industry is used.
 * 3. The look follows from the industry, or from the category when no signal refined it.
 */

const SIGNALS: { design: string; re: RegExp; why: string }[] = [
  { design: "sushi", re: /\b(sushi|sashimi|izakaya|ramen-?ya|japans|japanese)\b/i, why: "Japanese / sushi cuisine" },
  { design: "pizzeria", re: /\b(pizz[ae]r?i?a?|pizza)\b/i, why: "pizza is the core product" },
  { design: "burger", re: /\b(burgers?|smash|hamburger)\b/i, why: "burger concept" },
  { design: "turkish-restaurant", re: /\b(turks|turkish|ocakba[sş][ıi]|kebap|kebab|anadolu|sofras[ıi]|lahmacun|meze)\b/i, why: "Turkish cuisine" },
  { design: "modern-italian", re: /\b(trattoria|osteria|ristorante|italiaans|italian|pasta|cucina)\b/i, why: "Italian cuisine" },
  { design: "food-truck", re: /\b(food ?truck|foodtruck|rollende keuken)\b/i, why: "mobile kitchen" },
  { design: "street-food", re: /\b(street ?food|streetfood|wok|taco|bao|snackbar|cafetaria|grillroom|shoarma|d[öo]ner|takeaway|afhaal)\b/i, why: "fast casual / takeaway" },
  { design: "asian-fusion", re: /\b(fusion|asian|aziatisch|thai|thais|pok[eé]|dim ?sum|korean|koreaans|vietnamees|vietnamese|chinees|chinese)\b/i, why: "Asian kitchen" },
  { design: "bakery", re: /\b(bakker\w*|bakery|patisserie|banket\w*|taart\w*|cake\w*|p[aâ]tissier)\b/i, why: "bakery / patisserie" },
  { design: "coffee-shop", re: /\b(koffie|coffee|espresso|barista|lunchroom|brunch|caf[eé])\b/i, why: "coffee / lunch" },
  { design: "fine-dining", re: /\b(fine dining|michelin|chef\'?s table|gastronom|tasting menu|degustatie)\b/i, why: "fine-dining positioning" },
  { design: "barbershop", re: /\b(barber\w*|barbier\w*|herenkapper\w*|gents)\b/i, why: "barbershop" },
  { design: "car-detailing", re: /\b(detailing|autopoets\w*|polijst\w*|car ?wash|carwash|autowas\w*)\b/i, why: "detailing services" },
  { design: "landscaping", re: /\b(hovenier\w*|tuin\w*|landscap\w*|garden\w*|groenvoorziening)\b/i, why: "garden / landscaping" },
  { design: "cleaning", re: /\b(schoonmaak\w*|cleaning|glazenwasser\w*|reiniging)\b/i, why: "cleaning services" },
  { design: "beauty-salon", re: /\b(beauty|schoonheid|nagel|nails|lash|wimper|skin|huid|spa)\b/i, why: "beauty treatments" },
];

const FOOD = new Set(DESIGNS.filter((d) => d.group === "food").map((d) => d.key));

export type DesignChoice = { design: Design; reason: string };

/** The demo design each industry is rendered in when a name signal (not the category) decided the industry. */
const LOOK_OF_INDUSTRY: Record<string, string> = {
  "luxury-restaurant": "vesper", "modern-italian": "vesper", "turkish-restaurant": "vesper", sushi: "vesper", burger: "brasa", pizzeria: "brasa",
  "street-food": "brasa", "fine-dining": "vesper", "asian-fusion": "vesper", "food-truck": "brasa", barbershop: "vesper",
  "coffee-shop": "zondag", bakery: "zondag", "hair-salon": "sage", "beauty-salon": "sage", "car-detailing": "obsidian", garage: "obsidian",
  construction: "beton", "local-service": "helder", cleaning: "helder", clinic: "helder", landscaping: "meridiaan", estate: "meridiaan",
};

/** The look of a business: the demo design its website is built in. */
export function selectDesign(b: { category: string; name: string; text?: string | null }): DesignChoice {
  const cat = BUSINESS_CATEGORIES.find((c) => c.key === b.category);
  const industry = selectIndustry(b);
  const refined = industry.design.key !== (cat?.design ?? "local-service");
  const key = (refined && LOOK_OF_INDUSTRY[industry.design.key]) || cat?.family || "helder";
  const design = getDesign(key);
  return { design, reason: `${design.name} design: ${refined ? industry.reason : `the look for ${cat?.label.toLowerCase() ?? "local businesses"}`}` };
}

/** The industry of a business: an entry of the classic library, used for its blueprint and photo direction. */
export function selectIndustry(b: { category: string; name: string; text?: string | null }): DesignChoice {
  const cat = BUSINESS_CATEGORIES.find((c) => c.key === b.category);
  const fallback = getDesign(cat?.design ?? "local-service");
  const categoryIsFood = FOOD.has(fallback.key);
  // The research text may only refine a broad category (a restaurant's cuisine, a general local
  // service). A specific category such as cleaning is decided by its name: a cleaner whose
  // research mentions "coating" or "poetsen" (Flemish for cleaning) stays a cleaner.
  const broad = categoryIsFood || b.category === "local_service" || fallback.key === "local-service" || fallback.key === "studio";
  const haystack = (broad ? `${b.name} ${b.text ?? ""}` : b.name).slice(0, 4000);
  for (const s of SIGNALS) {
    if (!s.re.test(haystack)) continue;
    // A name signal may refine within the same sector, never move a business across sectors
    // (a garage called "Pizza Auto" stays a garage). Generic categories accept any signal.
    const sameSector = FOOD.has(s.design) === categoryIsFood;
    if (sameSector || b.category === "local_service") return { design: getDesign(s.design), reason: `${s.why} detected in the business name or research` };
  }
  return { design: fallback, reason: `default design for ${cat?.label.toLowerCase() ?? "local businesses"}` };
}

/**
 * Every design that suits a business category, best fit first. The first one is the look the
 * category had when it had only one; the others are the designs a second, third... business of
 * the same kind gets, so neighbours never receive the same website.
 */
export const LOOKS_OF_CATEGORY: Record<string, string[]> = {
  restaurant: ["vesper", "etoile", "ostara", "brasa", "velours", "maison", "lune", "meridiaan", "shiro", "skyline"],
  italian_restaurant: ["vesper", "brasa", "etoile", "ostara", "lune"],
  turkish_restaurant: ["vesper", "brasa", "ostara", "etoile", "meridiaan"],
  sushi_restaurant: ["vesper", "shiro", "lune", "etoile", "noord", "obsidian"],
  burger_restaurant: ["brasa", "vesper", "antipode", "forge"],
  pizzeria: ["brasa", "vesper", "ostara", "antipode"],
  bar: ["skyline", "velours", "etoile", "vesper", "antipode"],
  coffee_shop: ["zondag", "ostara", "kiosk", "sage", "linnen", "lune", "helder", "shiro"],
  bakery: ["zondag", "ostara", "kiosk", "sage", "lune", "helder"],
  street_food: ["brasa", "vesper", "kiosk", "antipode", "forge"],
  asian_restaurant: ["vesper", "shiro", "brasa", "lune", "skyline", "antipode"],
  food_truck: ["brasa", "antipode", "kiosk", "vesper", "forge"],
  barbershop: ["vesper", "velours", "cutline", "noord", "forge", "obsidian", "antipode", "frame"],
  hair_salon: ["sage", "noord", "lune", "helder", "ostara", "cutline"],
  beauty_salon: ["sage", "noord", "lune", "serene", "helder", "ostara", "flora"],
  beauty_clinic: ["sage", "serene", "puur", "noord", "velours", "helder", "lune"],
  car_detailing: ["obsidian", "apex", "forge", "ambacht"],
  car_repair: ["obsidian", "ambacht", "apex", "forge"],
  car_dealer: ["obsidian", "apex", "meridiaan", "forge"],
  construction: ["beton", "ambacht", "monolith", "atlas", "meridiaan", "aerden", "forge"],
  roofing: ["beton", "ambacht", "atlas", "monolith", "meridiaan", "forge"],
  plumber: ["ambacht", "stroom", "helder", "meridiaan"],
  electrician: ["ambacht", "stroom", "helder", "veldwerk"],
  local_service: ["ambacht", "stroom", "helder", "beton", "meridiaan"],
  cleaning: ["helder", "fjord", "nimbus", "sage", "stroom", "ambacht"],
  landscaping: ["meridiaan", "flora", "ambacht", "atlas", "sage"],
  dentist: ["helder", "puur", "fjord", "noord", "sage", "serene", "aerden"],
  physiotherapist: ["helder", "puur", "noord", "fjord", "sage", "serene", "pulse", "forge", "vigor"],
  real_estate: ["meridiaan", "ivoor", "atlas", "aerden", "lune"],
  architect: ["monolith", "atlas", "ivoor", "linnen", "meridiaan"],
  interior_designer: ["meridiaan", "linnen", "atlas", "ivoor", "lune", "flora", "sage"],
  gym: ["forge", "pulse", "vigor", "antipode", "obsidian"],
  personal_trainer: ["forge", "pulse", "vigor", "antipode", "noord", "helder"],
  hotel: ["ostara", "maison", "vesper", "etoile", "velours", "linnen", "ivoor", "meridiaan"],
  lawyer: ["aerden", "lexis", "ledger", "meridiaan", "veldwerk"],
  accountant: ["aerden", "ledger", "lexis", "veldwerk", "meridiaan"],
  consultant: ["aerden", "veldwerk", "lexis", "ledger", "nimbus", "atlas", "meridiaan"],
  marketing_agency: ["antipode", "kinetik", "veldwerk", "frame", "nimbus", "lune"],
  photographer: ["antipode", "frame", "atlas", "monolith", "voyage", "lune", "vesper"],
  travel_agency: ["voyage", "ostara", "lune", "atlas"],
  wedding_planner: ["vow", "flora", "ostara", "velours"],
  event_business: ["antipode", "skyline", "vow", "ostara", "kinetik", "flora", "velours", "pulse", "zondag", "lune", "frame", "voyage"],
  it_company: ["veldwerk", "nimbus", "antipode", "kinetik", "aerden"],
  tattoo_studio: ["forge", "velours", "cutline", "frame", "noord", "antipode", "vesper"],
  jewelry_store: ["aurum", "lune", "ivoor", "sage"],
  pet_store: ["snuf", "kiosk", "zondag", "flora"],
  clothing_store: ["lune", "aurum", "noord", "linnen", "antipode", "sage", "zondag"],
  shop: ["lune", "kiosk", "zondag", "aurum", "linnen", "snuf", "flora", "antipode", "sage"],
};

/**
 * The third wave of templates (src/sites/wave3): each one leads the category it was designed
 * for and comes second in the other categories it suits, so new sites actually get them.
 */
for (const m of WAVE3) {
  m.categories.forEach((cat, n) => {
    const list = (LOOKS_OF_CATEGORY[cat] ??= []);
    if (list.includes(m.design.key)) return;
    list.splice(n === 0 ? 0 : Math.min(1, list.length), 0, m.design.key);
  });
}

/**
 * Extra light designs per group, so every kind of business has enough light designs to choose
 * from (websites are light by default): neighbours of the same kind should not look alike.
 */
const LIGHT_EXTRA: Record<string, string[]> = {
  food: ["ostara", "brasa", "zondag", "kiosk", "lune", "maison", "shiro", "sage", "linnen", "meridiaan"],
  car: ["ambacht", "beton", "stroom", "atlas", "helder", "meridiaan", "kinetik"],
  beauty: ["noord", "sage", "lune", "serene", "helder", "puur", "flora", "maison", "linnen"],
  trade: ["ambacht", "stroom", "beton", "helder", "atlas", "meridiaan"],
  care: ["helder", "puur", "fjord", "noord", "sage", "serene", "nimbus", "aerden"],
  pro: ["aerden", "lexis", "ledger", "nimbus", "atlas", "meridiaan", "kinetik", "linnen"],
  sport: ["pulse", "vigor", "antipode", "kinetik", "noord", "helder"],
  shop: ["lune", "kiosk", "zondag", "aurum", "linnen", "snuf", "flora", "sage", "maison"],
  event: ["vow", "flora", "ostara", "zondag", "voyage", "maison", "lune", "kinetik"],
};
const GROUP_OF: Record<string, keyof typeof LIGHT_EXTRA> = {
  restaurant: "food", italian_restaurant: "food", turkish_restaurant: "food", sushi_restaurant: "food", burger_restaurant: "food", pizzeria: "food", bar: "food", coffee_shop: "food", bakery: "food", street_food: "food", asian_restaurant: "food", food_truck: "food", hotel: "food",
  car_detailing: "car", car_repair: "car", car_dealer: "car",
  barbershop: "beauty", hair_salon: "beauty", beauty_salon: "beauty", beauty_clinic: "beauty", tattoo_studio: "beauty",
  construction: "trade", roofing: "trade", plumber: "trade", electrician: "trade", local_service: "trade", cleaning: "care", landscaping: "trade",
  dentist: "care", physiotherapist: "care",
  real_estate: "pro", architect: "pro", interior_designer: "pro", lawyer: "pro", accountant: "pro", consultant: "pro", marketing_agency: "pro", it_company: "pro", photographer: "pro",
  gym: "sport", personal_trainer: "sport",
  jewelry_store: "shop", pet_store: "shop", clothing_store: "shop", shop: "shop",
  travel_agency: "event", wedding_planner: "event", event_business: "event",
};
/** The designs of a category, topped up with light designs of its group to at least seven light ones. */
function withLightChoice(category: string, list: string[]) {
  const extra = LIGHT_EXTRA[GROUP_OF[category] ?? "trade"] ?? [];
  const out = [...list];
  for (const f of extra) {
    if (out.filter((x) => !DARK_FAMILIES.has(x)).length >= 7) break;
    if (!out.includes(f)) out.push(f);
  }
  return out;
}

/** The same, for an industry that a signal in the name refined (a "Sushi" place in the restaurant category). */
const LOOKS_OF_INDUSTRY: Record<string, string[]> = {
  sushi: LOOKS_OF_CATEGORY.sushi_restaurant,
  pizzeria: LOOKS_OF_CATEGORY.pizzeria,
  burger: LOOKS_OF_CATEGORY.burger_restaurant,
  "turkish-restaurant": LOOKS_OF_CATEGORY.turkish_restaurant,
  "modern-italian": LOOKS_OF_CATEGORY.italian_restaurant,
  "food-truck": LOOKS_OF_CATEGORY.food_truck,
  "street-food": LOOKS_OF_CATEGORY.street_food,
  "asian-fusion": LOOKS_OF_CATEGORY.asian_restaurant,
  "fine-dining": ["vesper", "ostara", "lune"],
  bakery: LOOKS_OF_CATEGORY.bakery,
  "coffee-shop": LOOKS_OF_CATEGORY.coffee_shop,
  barbershop: LOOKS_OF_CATEGORY.barbershop,
  "car-detailing": LOOKS_OF_CATEGORY.car_detailing,
  landscaping: LOOKS_OF_CATEGORY.landscaping,
  cleaning: LOOKS_OF_CATEGORY.cleaning,
  "beauty-salon": LOOKS_OF_CATEGORY.beauty_salon,
};

/**
 * Designs whose pages are mostly dark (measured on the rendered designs: more than half of the page
 * is dark). Websites are light by default; these are used when the owner chooses dark mode.
 */
/**
 * Designs no longer given to new sites (the owner judged them not good enough). Sites that
 * already have one keep it; they are hidden from the template library.
 */
export const RETIRED_FAMILIES = new Set(["kade", "torque"]);

export const DARK_FAMILIES = new Set(["obsidian", "velours", "apex", "veldwerk", "vesper", "skyline", "frame", "monolith", "forge", "cutline", "ivoor", "etoile", "veloce", "pulseclub", "goldenhour"]);
export type Tone = "light" | "dark";
export const toneOf = (family: string): Tone => (DARK_FAMILIES.has(family) ? "dark" : "light");
/** When no design of the wanted tone suits the category: calm, versatile ones of that tone. */
const FALLBACK: Record<Tone, string[]> = { light: ["helder", "meridiaan", "ambacht", "atlas"], dark: ["monolith", "vesper", "obsidian", "veldwerk", "frame"] };

/** A look: one of the demo designs, in its original colours (variation 0) or one of its colourways. */
export type Look = { family: string; variation: number };
/** A look already given to another business, with what makes it a neighbour. */
export type UsedLook = Look & { category: string; city: string | null };
export type LookChoice = { design: Design; variation: number; reason: string };

const norm = (city: string | null | undefined) => (city ?? "").trim().toLowerCase();
function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** The designs a business could get, best fit first. */
export function looksFor(b: { category: string; name: string; text?: string | null }): string[] {
  const cat = BUSINESS_CATEGORIES.find((c) => c.key === b.category);
  const industry = selectIndustry(b);
  const refined = industry.design.key !== (cat?.design ?? "local-service");
  const primary = selectDesign(b).design.key;
  const list = withLightChoice(b.category, (refined && LOOKS_OF_INDUSTRY[industry.design.key]) || LOOKS_OF_CATEGORY[b.category] || []);
  return [primary, ...list.filter((k) => k !== primary)];
}

/**
 * The look for a new website: the best-fitting design and colours that no business of the same
 * kind has yet, nearby first. A business with no neighbours gets the original of its best design
 * (what it always got); the second one in the same category gets another design or colourway,
 * and so on. Deterministic: the same history and the same business give the same look.
 */
export function selectLook(b: { category: string; name: string; city?: string | null; text?: string | null }, used: UsedLook[], tone: Tone = "light"): LookChoice {
  const fitting = looksFor(b).filter((f) => toneOf(f) === tone);
  const families = fitting.length ? fitting : FALLBACK[tone];
  const city = norm(b.city);
  // Same kind of business, or a business in the same city that has one of the designs this one could
  // get (an Italian restaurant next to a restaurant): neither should end up looking like the other.
  const peers = used.filter((u) => u.category === b.category || (Boolean(city) && norm(u.city) === city && families.includes(u.family) && (LOOKS_OF_CATEGORY[u.category] ?? []).includes(u.family)));
  let best: { family: string; variation: number; score: number; tie: number } | null = null;
  families.forEach((family, rank) => {
    for (let variation = 0; variation < colorwayCount(family); variation++) {
      let score = rank * 3 + variation;
      for (const u of peers) {
        const near = Boolean(city) && norm(u.city) === city;
        if (u.family === family && u.variation === variation) score += near ? 1000 : 100;
        // Another colourway of the same design still looks alike: prefer a different design.
        else if (u.family === family) score += near ? 60 : 30;
      }
      const tie = hash(`${b.name}:${family}:${variation}`);
      if (!best || score < best.score || (score === best.score && tie < best.tie)) best = { family, variation, score, tie };
    }
  });
  const pick = best as { family: string; variation: number; score: number } | null;
  const design = getDesign(pick?.family ?? families[0] ?? "helder");
  const variation = pick?.variation ?? 0;
  const sameKind = peers.length;
  const colours = colorwayName(design.key, variation);
  const reason = sameKind
    ? `${design.name} design in ${colours.toLowerCase() === "original" ? "its original colours" : `the ${colours} colourway`}: ${sameKind} other ${sameKind === 1 ? "business" : "businesses"} of this kind already have a website, so this one gets a look none of them has${city ? `, least of all in ${b.city}` : ""}`
    : `${design.name} design: the best fit for this kind of business`;
  return { design, variation, reason };
}
