import type { WaveMeta } from "./types";

/** Legalis: a law firm set as a broadsheet, in cream, deep navy and gold. */
export const meta: WaveMeta = {
  design: {
    key: "legalis", name: "Legalis", demo: "legalis", original: true, industry: "Law firms, notaries & corporate advisers", group: "general", legacy: "corporate", mode: "light", radius: "sharp", art: "corporate",
    description: "A law firm set as a broadsheet: a masthead with a live dateline and double rules whose navigation stays pinned, roman-numbered sections, a drop-cap lede beside a gold-framed navy plate, practice areas as newspaper columns that open into dossiers, and black-and-white lawyer portraits.",
    type: ["Cormorant Garamond", "Schibsted Grotesk", 500],
    colors: ["#f3eee4", "#e9e2d4", "#faf7f1", "#121c2b", "#121c2b", "#5b6271", "#0f1c2e", "#b8914a", "#0f1c2e", "#f3eee4"],
    features: ["Broadsheet masthead with a pinned navigation row", "Practice areas as numbered newspaper columns", "Dossier slide-over per practice area", "Lawyer portraits with profiles that slide open", "Confidential contact letter that takes the subject along", "Office hours with a live open/closed line"],
    upsells: ["seo", "copywriting", "email", "gbp", "analytics"],
  },
  samples: { all: ["Advocatenkantoor Van Hoorn", "lawyer", "estate"], plain: ["Koster Bedrijfsadvies", "consultant", "studio"] },
  photos: {
    "bibliotheek-met-borstbeelden": "1505664194779-8beaceb93744",
    "spreekkamer-met-lambrisering": "1590381105924-c72589b9ef3f",
    "oude-juridische-boeken": "1479142506502-19b3a3b7ff33",
    "man-in-pak-op-trap": "1507679799987-c73779587ccf",
    "zuilen-van-een-gerechtsgebouw": "1436450412740-6b988f486c6b",
    "vergaderzaal-met-leren-stoelen": "1431540015161-0bf868a2d407",
    "ondertekening-van-een-overeenkomst": "1450101499163-c8848c66ca85",
    "gesprek-aan-tafel": "1551836022-d5d88e9218df",
    "vrouwe-justitia": "1589829545856-d10d557cf95f",
    "kantoorgang-met-glazen-wanden": "1497366754035-f200968a6e72",
    "document-ondertekenen": "1521791055366-0d553872125f",
    "portret-advocaat-in-pak": "1519085360753-af0119f7cbe7",
    "portret-advocaat-met-bril": "1560250097-0b93528c311a",
    "portret-advocate-in-vest": "1573497019940-1c28c88b4f3e",
    "portret-advocate-in-colbert": "1573496359142-b8d87734a5a2",
  },
  colorways: [
    { name: "Oxblood", swatch: "#3b1420", rules: [{ h: [195, 240], dh: 128, ds: 0.95 }] },
    { name: "Bottle green", swatch: "#14322a", rules: [{ h: [195, 240], dh: -58, ds: 1.0 }] },
  ],
  categories: ["lawyer", "accountant", "consultant"],
};
