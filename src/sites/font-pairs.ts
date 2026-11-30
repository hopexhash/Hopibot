import type { FontFamily } from "./fonts";

/**
 * Typefaces that can stand in for each other in a design without breaking it: same character,
 * similar width and weight range. A design's display face may be swapped only within its group,
 * its body face only within the body group, so every site can have its own typography on the
 * tested layout.
 */
const DISPLAY_GROUPS: FontFamily[][] = [
  ["Italiana", "Marcellus", "Cormorant", "Cormorant Garamond"], // fine, classic serifs
  ["Playfair Display", "DM Serif Display", "Bodoni Moda", "Instrument Serif"], // high-contrast serifs
  ["Fraunces Soft", "Newsreader", "Lora", "Fraunces"], // soft, warm serifs
  ["Big Shoulders Display", "Barlow Condensed", "Oswald"], // condensed with a weight range
  ["Bebas Neue", "Anton"], // single-weight condensed capitals
  ["Archivo Wide", "Unbounded", "Syne"], // wide, geometric
  ["Space Grotesk", "Sora", "Manrope", "Plus Jakarta Sans", "Archivo"], // grotesque display
];
const BODY_GROUP: FontFamily[] = ["Inter", "Inter Tight", "DM Sans", "Jost", "Manrope", "Hanken Grotesk", "Instrument Sans", "IBM Plex Sans", "Archivo", "Mulish", "Figtree", "Outfit"];

/** The typefaces a design's display and body faces may be replaced with (the original first). */
export function fontOptions(fonts: readonly string[]): { display: FontFamily[]; body: FontFamily[] } {
  const [display, body] = fonts as FontFamily[];
  const group = DISPLAY_GROUPS.find((g) => g.includes(display));
  // A second face that is itself a display face (a serif pairing) keeps its place.
  const bodyOk = body && BODY_GROUP.includes(body);
  return {
    display: group ? [display, ...group.filter((f) => f !== display)] : display ? [display] : [],
    body: bodyOk ? [body, ...BODY_GROUP.filter((f) => f !== body)] : body ? [body] : [],
  };
}

/** The chosen faces, when they are allowed for this design; otherwise nothing changes. */
export function validFontChoice(fonts: readonly string[], choice: { display?: string; body?: string } | undefined) {
  if (!choice) return null;
  const opts = fontOptions(fonts);
  const display = choice.display && opts.display.includes(choice.display as FontFamily) && choice.display !== fonts[0] ? (choice.display as FontFamily) : null;
  const body = choice.body && opts.body.includes(choice.body as FontFamily) && choice.body !== fonts[1] ? (choice.body as FontFamily) : null;
  // A display face that is also a body face of this site would be swapped twice: not allowed.
  if (display && (display === fonts[1] || display === body)) return body ? { display: null, body } : null;
  return display || body ? { display, body } : null;
}

/** Puts the chosen faces in a design's stylesheet in place of its own. */
export function swapFonts(css: string, fonts: readonly string[], choice: { display: FontFamily | null; body: FontFamily | null }) {
  let out = css;
  const swap = (from: string, to: string) => {
    out = out.replaceAll(`"${from}"`, `"${to}"`).replaceAll(`'${from}'`, `'${to}'`);
  };
  if (choice.display) swap(fonts[0], choice.display);
  if (choice.body && fonts[1]) swap(fonts[1], choice.body);
  return out;
}

/**
 * The typography for one site: the faces it asked for when allowed, otherwise (or when another
 * site in the same design already has exactly that pairing) the least used faces of the design.
 * Deterministic for the same seed.
 */
export function pickFonts(fonts: readonly string[], wanted: { display?: string; body?: string } | undefined, taken: { display?: string; body?: string }[], seed: string): { display?: string; body?: string } {
  const opts = fontOptions(fonts);
  const norm = (c: { display?: string; body?: string } | undefined) => {
    const v = validFontChoice(fonts, c);
    return { display: v?.display ?? fonts[0], body: v?.body ?? fonts[1] };
  };
  const key = (c: { display?: string; body?: string }) => `${c.display}|${c.body}`;
  const used = new Set(taken.map((t) => key(norm(t))));
  const ask = norm(wanted);
  const out = (c: { display?: string; body?: string }) => {
    const v = validFontChoice(fonts, c);
    return { ...(v?.display ? { display: v.display } : {}), ...(v?.body ? { body: v.body } : {}) };
  };
  if (wanted && validFontChoice(fonts, wanted) && !used.has(key(ask))) return out(ask);
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const count = (f: string | undefined, k: "display" | "body") => taken.filter((t) => norm(t)[k] === f).length;
  const rank = (list: FontFamily[], k: "display" | "body") =>
    list.map((f, i) => ({ f, n: count(f, k), r: (h + i * 7919) % list.length })).sort((a, b) => a.n - b.n || a.r - b.r).map((x) => x.f);
  for (const display of rank(opts.display, "display"))
    for (const body of opts.body.length ? rank(opts.body, "body") : [undefined]) {
      const c = norm({ display, body });
      if (!used.has(key(c)) && c.display === display && (c.body === body || !opts.body.length)) return out(c);
    }
  return out(ask);
}
