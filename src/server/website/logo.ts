import "../guard";
import { z } from "zod";
import { logoShapeSchema, type LogoSpec } from "@/lib/site-spec";
import type { UsageContext } from "../costs/usage";
import { claudeStructured } from "../integrations/anthropic";

/** What the model answers: a flat shape list; every shape is then checked against logoShapeSchema. */
const rawShape = z.object({
  t: z.enum(["path", "circle", "ellipse"]),
  d: z.string().optional(),
  cx: z.number().optional(),
  cy: z.number().optional(),
  r: z.number().optional(),
  rx: z.number().optional(),
  ry: z.number().optional(),
  rotate: z.number().optional(),
  tone: z.enum(["main", "soft"]),
  paint: z.enum(["fill", "stroke"]),
  width: z.number().optional(),
});
const answerSchema = z.object({
  /** Does the name contain a concrete, drawable thing that fits this business? */
  meaningful: z.boolean(),
  /** The word in the name and what it means, e.g. "Olijfje: a little olive". */
  reading: z.string(),
  subject: z.string(),
  shapes: z.array(rawShape),
});

const SYSTEM = `You design small logo emblems for local businesses in the Netherlands and Belgium.

Decide first: does the business name contain a word that means something concrete and drawable,
which suits the business? Read Dutch, Flemish and French names. Diminutives count ("Olijfje" is a
little olive, "Zonnetje" a little sun). Examples that ARE meaningful: Olijfje (olive), De Gouden
Lepel (spoon), Het Anker (anchor), Bakkerij De Korenaar (ear of wheat), Kapsalon Schaar (scissors),
De Vos (fox), Café De Maan (moon), Bloem & Blad (flower and leaf).
NOT meaningful (answer meaningful=false, no shapes): names that are only a person's name, a place,
initials, generic words (restaurant, garage, service, bouw, VOF, BV, autobedrijf, installatie),
or an abstract word that has no clear picture. When in doubt, say false: a letter is better than
a forced or confusing picture. Never draw a trademark or another company's logo.

When meaningful, draw the emblem as a premium, minimal mark on a 48x48 grid:
- 2 to 8 simple shapes (path, circle, ellipse), centred, filling about 36x36 of the grid.
- One recognisable silhouette, like a refined icon: clean curves, no tiny details, no text, no letters.
- tone "main" for the main form, "soft" for a secondary detail (a leaf, a highlight).
- paint "fill" for solid forms; "stroke" (width 2 to 3) only for stems or outlines.
- It must read clearly at 24 pixels and look good in any single colour.
Example, an olive with a leaf: an ellipse (cx 22, cy 28, rx 9, ry 12, rotate -25, main, fill),
a stem path "M26 17 C28 12 31 9 35 8" (main, stroke, width 2.5) and a leaf ellipse
(cx 33, cy 13, rx 7, ry 3.2, rotate -30, soft, fill).`;

/**
 * An emblem for a business whose name means something drawable (Olijfje → an olive), or null
 * when the name does not (then the design keeps its initial or own mark).
 */
export async function designLogo(usage: UsageContext, b: { name: string; category: string; city?: string | null }, model?: string | null): Promise<LogoSpec | null> {
  const res = await claudeStructured({
    ctx: usage,
    operation: "design_logo",
    schema: answerSchema,
    model,
    effort: "medium",
    maxTokens: 2500,
    system: SYSTEM,
    prompt: `Business name: ${b.name}\nKind of business: ${b.category}${b.city ? `\nPlace: ${b.city}` : ""}\n\nIs the name meaningful and drawable? If so, draw the emblem.`,
  });
  const a = res.data;
  if (!a.meaningful) return null;
  // Only well-formed shapes on the grid are kept; a drawing with too little left is not used.
  const shapes = a.shapes
    .slice(0, 12)
    .map((sh) => logoShapeSchema.safeParse(Object.fromEntries(Object.entries(sh).filter(([, v]) => v !== undefined))))
    .filter((r) => r.success)
    .map((r) => r.data!);
  if (shapes.length === 0 || shapes.length < Math.min(2, a.shapes.length)) return null;
  return { subject: (a.subject || a.reading).slice(0, 60), shapes };
}
