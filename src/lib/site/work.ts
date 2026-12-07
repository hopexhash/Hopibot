import { ALL_DEMOS, DEMOS } from "@/demos/catalog";
import { clientByKey, CLIENTS } from "./clients";

/**
 * Portfolio of the public website. A DEMO is a complete website HOPI designed and built for a
 * business that does not exist (see src/demos/catalog.ts), labelled as a demo wherever it is
 * shown. A real client website (./clients.ts) has `demo: false` and links to the live site.
 */
export type Work = {
  key: string;
  name: string;
  type: string;
  /** Slug of the matching /website-laten-maken/<industry> page ("" when there is none). */
  industry: string;
  /** One line on what makes this design its own. */
  note: string;
  demo: boolean;
  /** The live website of a client project. */
  url?: string;
};

/** The demos (shown as examples on the landing pages) followed by the client projects. */
export const WORK: Work[] = [
  ...DEMOS.map((d) => ({ key: d.slug, name: d.name, type: d.category, industry: d.industry ?? "", note: d.line, demo: true })),
  ...CLIENTS.map((c) => ({ key: c.key, name: c.name, type: c.category, industry: c.industry ?? "", note: c.line, demo: false, url: c.url })),
];

/** Every demo (also those out of the portfolio) and every client project. */
export const workByKey = (key: string): Work | undefined => {
  const w = WORK.find((x) => x.key === key);
  if (w) return w;
  const d = ALL_DEMOS.find((x) => x.slug === key);
  return d && { key: d.slug, name: d.name, type: d.category, industry: d.industry ?? "", note: d.line, demo: true };
};
/** The live website: the demo on wearehopi.nl, or the client's own website. */
export const demoHref = (key: string) => clientByKey(key)?.url ?? `/demos/${key}`;
/** Portfolio screenshots made by scripts/shoot-demos.mjs. */
export const shot = (key: string, name: "d-1440" | "d-720" | "m-780" | "m-390" | "tall-960" | "tall-768" | "tall-480" | "scroll-720" | "mtall-390") => `/site/work/${key}-${name}.webp`;
