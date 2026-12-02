import type { WaveMeta } from "./types";

/** Maison Élan: luxury interior design and architecture, in warm ivory, sand and charcoal. */
export const meta: WaveMeta = {
  design: {
    key: "elan", name: "Maison Élan", demo: "elan", original: true, industry: "Luxury interior design & architecture", group: "services", legacy: "realestate", mode: "light", radius: "sharp", art: "estate",
    description: "Quiet architectural luxury: ivory, warm sand and charcoal, a towering display serif across full-screen photography, a portfolio set as an asymmetric editorial grid that opens into a full-screen viewer, and images that unveil slowly through clip-path reveals.",
    type: ["Gilda Display", "Hanken Grotesk", 400],
    colors: ["#f3eee6", "#e7dfd2", "#faf7f1", "#1c1b19", "#3b3732", "#635b51", "#1c1b19", "#7a5c43", "#1c1b19", "#cbbfae"],
    features: ["Full-screen opening with an editorial headline", "Full-screen menu with numbered rooms", "Portfolio as an asymmetric grid with a viewer", "Disciplines with a photograph that follows the cursor", "Statement that writes itself as you scroll", "Project intake with a room picker"],
    upsells: ["photography", "copywriting", "seo", "multilingual", "gbp"],
  },
  samples: { all: ["Studio Lijn Interieur", "interior_designer", "estate"], plain: ["Architectenbureau Kader", "architect", "estate"] },
  photos: {
    "eetkamer-met-open-trap": "1600607687920-4e2a09cf159d",
    "slaapkamer-met-houten-wand": "1600566753051-f0b89df2dd90",
    "leefruimte-met-houten-wand": "1600607687939-ce8a6c25118c",
    "eiken-keukenwand": "1622372738946-62e02505feb3",
    "eiken-paneel-en-natuursteen": "1630585308572-f53438fc684f",
    "witte-keuken-met-hanglampen": "1600585152220-90363fe7e115",
    "bank-in-kameelkleurig-suede": "1578500494198-246f612d3b3d",
    "marmeren-badkamer": "1600607688066-890987f18a86",
    "slaapkamer-in-oud-eiken": "1617325247661-675ab4b64ae2",
    "betonnen-ontvangstruimte": "1542889601-399c4f3a8402",
    "keuken-met-open-trap": "1600607686527-6fb886090705",
    "zitkamer-met-notelaar": "1605774337664-7a846e9cdf17",
    "bedhoek-in-grijs-linnen": "1600607687126-8a3414349a51",
    "leefruimte-met-schuifpuien": "1604014237800-1c9102c219da",
    "gevel-met-houten-latten": "1600566753190-17f0baa2a6c3",
    "handgedraaid-keramiek": "1610701596007-11502861dcfa",
  },
  colorways: [
    { name: "Stone", swatch: "#5d6a70", rules: [{ h: [15, 65], s: [0, 0.3], dh: 160, ds: 0.45 }, { h: [15, 65], s: [0.3, 1], dh: 170, ds: 0.5, dl: 0.02 }] },
    { name: "Clay", swatch: "#94523a", rules: [{ h: [15, 65], s: [0, 0.3], l: [0, 0.6], dh: -14, ds: 1.25 }, { h: [15, 65], s: [0.18, 1], l: [0, 0.6], dh: -12, ds: 1.7, dl: 0.01 }] },
  ],
  categories: ["interior_designer", "architect", "real_estate"],
};
