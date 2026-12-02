import type { WaveMeta } from "./types";

/** Forma: construction and renovation, in poured concrete, black and safety orange. */
export const meta: WaveMeta = {
  design: {
    key: "forma", name: "Forma", demo: "forma", original: true, industry: "Construction & renovation", group: "services", legacy: "construction", mode: "light", radius: "sharp", art: "construction",
    description: "Industrial and site-ready: poured concrete, black and safety orange, huge stacked capitals over full-width project photography framed by a measuring ruler, a black block bar whose tape fills as you read, a draggable before-and-after and a four-step quotation request.",
    type: ["Oswald", "IBM Plex Sans", 700],
    colors: ["#d5d2cc", "#e4e2dd", "#e4e2dd", "#0e0e0e", "#0e0e0e", "#4f4d48", "#0e0e0e", "#ff5a1f", "#0e0e0e", "#a9a6a0"],
    features: [
      "Huge stacked headline over full-width project photography with a ruler",
      "Solid black bar with an Offerte button and a reading-progress tape",
      "Services that swap the project photograph as you point at them",
      "Large before-and-after comparison with a draggable, keyboard-friendly divider",
      "Four-step quotation request: type of work, size, timing and details",
      "Process gauge that fills as you scroll, and a site board for opening hours",
    ],
    upsells: ["photography", "seo", "gbp", "copywriting", "whatsapp"],
  },
  samples: { all: ["Bouwbedrijf Hendriks", "construction", "construction"], plain: ["Dakwerken Bos", "roofing", "construction"] },
  photos: {
    "bouwploeg-op-wapening": "1504307651254-35680f356dfd",
    "timmerlieden-meten-en-zagen": "1505798577917-a65157d3320a",
    "gereedschapsgordel-met-rolmaat": "1595844730298-b960ff98fee0",
    "woonkamer-met-houten-balken": "1600210491892-03d54c0aaf87",
    "woning-met-houten-aanbouw": "1600566753190-17f0baa2a6c3",
    "keuken-met-wit-tegelwerk": "1556912172-45b7abe8b7e1",
    "donkere-badkamer-met-bad": "1600566752355-35792bedcfea",
    "dakdekker-op-bakstenen-woning": "1632759145351-1d592919f522",
    "fundering-met-bouwploeg": "1541888946425-d81bb19240f5",
    "interieur-tijdens-afbraak": "1517581177682-a085bb7ffb15",
    "woonkamer-met-open-trap": "1600566753086-00f18fb6b3ea",
    "bouwtekening-op-papier": "1503387762-592deb58ef4e",
    "woning-met-witte-gevel": "1600047509807-ba8f99d2cdde",
    "zwarte-woning-in-de-avond": "1600585154340-be6161a56a0c",
    "keuken-met-eiland": "1600607686527-6fb886090705",
    "lichte-badkamer-met-bad": "1620626011761-996317b8d101",
    "zwevende-trap-achter-glas": "1600573472550-8090b5e0745e",
    "open-leefruimte-met-pui": "1600585154084-4e5fe7c39198",
  },
  colorways: [
    { name: "Signal yellow", swatch: "#ffc21a", rules: [{ h: [5, 30], s: [0.5, 1], l: [0.4, 1], dh: 27, ds: 1, dl: 0.02 }, { h: [5, 30], s: [0.5, 1], l: [0, 0.4], dh: 22, ds: 1, dl: -0.07 }] },
    { name: "Steel blue", swatch: "#3d7bff", rules: [{ h: [5, 30], s: [0.5, 1], l: [0.4, 1], dh: 203, ds: 1, dl: 0.02 }, { h: [5, 30], s: [0.5, 1], l: [0, 0.4], dh: 203, ds: 0.9, dl: 0.04 }, { h: [20, 60], s: [0, 0.2], dh: 175, ds: 1.4 }] },
  ],
  categories: ["construction", "roofing", "local_service", "plumber", "electrician"],
};
