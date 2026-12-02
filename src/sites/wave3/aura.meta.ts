import type { WaveMeta } from "./types";

export const meta: WaveMeta = {
  design: {
    key: "aura", name: "Aura Studio", demo: "aura", original: true, industry: "Beauty, skin, lash & nail studios", group: "services", legacy: "beauty", mode: "light", radius: "round", art: "beauty",
    description: "Airy and pastel: powder pink, milk, lilac and sage, a soft italic serif headline centred between photographs that drift in glowing ovals, treatments as a list that reveals a photograph under the cursor and booking in three gentle steps.",
    type: ["Instrument Serif", "Figtree", 400],
    colors: ["#fbf8f5", "#f5e6e3", "#fffdfb", "#35292e", "#35292e", "#6c5c63", "#7d4f5e", "#ebe6f3", "#f5e6e3", "#6c5c63"],
    features: ["Typographic opening with drifting photo ovals", "Treatment list with photo reveal, durations and prices", "Drawer menu with a single booking button", "Rituals and treatment series with prices", "Booking in three steps: treatment, moment, details", "Opening hours with today highlighted"],
    upsells: ["booking", "photography", "seo", "gbp", "whatsapp"],
  },
  samples: { all: ["Huidstudio Mila", "beauty_salon", "beauty-salon"], plain: ["Kapsalon Noor", "hair_salon", "hair-salon"] },
  photos: {
    "hand-met-creme": "1498843053639-170ff2122f35",
    "portret-roze": "1519699047748-de8e457a634e",
    "serum-marmer": "1576426863848-c21f53c60b19",
    "poeder-penseel": "1503236823255-94609f598e71",
    "profiel-stralende-huid": "1614283233556-f35b0c801ef1",
    "handdoek-tulpen": "1540555700478-4be289fbecef",
    "gezichtsmassage": "1512290923902-8a9f81dc236c",
    "serum-hand": "1620916297397-a4a5402a3c6c",
    "wimpers-en-oogschaduw": "1487412947147-5cebf100ffc2",
    "nagels-lila": "1607779097040-26e80aa78e66",
    "gua-sha-rozenkwarts": "1600428877878-1a0fd85beda8",
    "poeder-en-kwasten": "1515688594390-b649af70d282",
    "lichte-wachtruimte": "1556228453-efd6c1ff04f6",
    "haar-roze-muur": "1522337360788-8b13dee7a37e",
    "olie-eucalyptus": "1617897903246-719242758050",
    "nagels-roze": "1610992015732-2449b76344bc",
    "handdoek-en-zeep": "1590439471364-192aa70c0b53",
    "flesje-bladschaduw": "1608571423902-eed4a5ad8108",
  },
  colorways: [
    { name: "Lilac", swatch: "#6a5585", rules: [{ h: [320, 360], s: [0.05, 1], dh: -60, ds: 1.05 }, { h: [0, 20], s: [0.05, 1], dh: -70, ds: 1.05 }] },
    { name: "Sage", swatch: "#53664f", rules: [{ h: [320, 360], s: [0.05, 1], dh: -225, ds: 0.85 }, { h: [0, 30], s: [0.05, 1], dh: 110, ds: 0.85 }] },
  ],
  categories: ["beauty_salon", "beauty_clinic", "hair_salon"],
};
