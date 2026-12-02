import type { Colorway } from "../colorways";
import type { FamilyInput } from "../designs";

/**
 * Everything the registries need to know about one template of the third wave, kept next to
 * the template itself so the templates can be built independently:
 * - design: the library entry (name, industry, description, fonts, palette, features).
 * - samples: the two generic sample businesses the tests and QC render on this template
 *   ([business name, business category, blueprint key]); "all" has photographs, "plain" none.
 * - photos: verified Unsplash photo ids (label → id) used by the generic "all" sample.
 * - colorways: optional extra colour schemes (src/sites/colorways.ts).
 * - categories: business categories (src/lib/constants.ts) this design suits, best fit first.
 */
export type WaveMeta = {
  design: FamilyInput;
  samples: { all: [string, string, string]; plain: [string, string, string] };
  photos: Record<string, string>;
  colorways?: Colorway[];
  categories: string[];
};
