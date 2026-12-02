import type { WaveMeta } from "./types";

/** Vitalis: premium dental and healthcare clinic, white and porcelain with cobalt and one fresh aqua. */
export const meta: WaveMeta = {
  design: {
    key: "vitalis", name: "Vitalis", demo: "vitalis", original: true, industry: "Dental, physiotherapy & medical clinics", group: "general", legacy: "dental", mode: "light", radius: "soft", art: "dental",
    description: "Clinical clarity with warmth: white and cool porcelain, a calm cobalt and one fresh aqua, a light geometric display face, an appointment card that overlaps the photograph and prices you can actually read.",
    type: ["Sora", "Inter", 300],
    colors: ["#ffffff", "#f3f6fa", "#ffffff", "#0c1e3c", "#2a3b55", "#56667e", "#2a5bd7", "#3fd0c9", "#0b1f3f", "#c3cfe3"],
    features: ["Opening with a two-step appointment card", "Treatment index with duration and price", "Price lists in tabs", "Team profiles with role", "First visit along a drawn line", "This week's hours with today marked"],
    upsells: ["booking", "seo", "gbp", "copywriting", "email"],
  },
  samples: { all: ["Mondzorg Kralingen", "dentist", "clinic"], plain: ["Fysiotherapie Oostpoort", "physiotherapist", "clinic"] },
  photos: {
    "lichte-behandelkamer": "1629909615184-74f495363b67",
    "uitleg-in-de-stoel": "1606811841689-23dfddce3e95",
    "ruime-behandelkamer": "1629909613654-28e377c37b09",
    "ontvangstbalie": "1519494026892-80bbd2d6fd0d",
    "open-praktijkruimte": "1445527815219-ecbfec67492e",
    "tandarts-met-bril": "1612349317150-e413f6a5b16d",
    "mondhygienist": "1594824476967-48c8b964273f",
    "assistent": "1622253692010-333f2da6031d",
    "controle": "1588776813677-77aaf5595b83",
    "gebit-nakijken": "1606811971618-4486d14f3f99",
    "doorzichtige-aligners": "1564420228450-d9a5bc8d6565",
    "3d-scan-op-tablet": "1600170311833-c2cf5280ce49",
    "glimlach": "1580489944761-15a19d654956",
    "tandenborstels": "1607613009820-a29f7bb81c04",
    "mondhygiene": "1606265752439-1f18756aa5fc",
    "zorgverlener": "1584432810601-6c7f27d2362b",
    "behandeling-in-witte-kamer": "1588776814546-daab30f310ce",
    "rontgenfoto": "1588776814546-1ffcf47267a5",
  },
  colorways: [
    { name: "Lagoon", swatch: "#2a9bc4", rules: [{ h: [200, 250], dh: -30, ds: 0.92 }, { h: [160, 199], dh: -36, ds: 0.95 }] },
    { name: "Iris", swatch: "#5a46d6", rules: [{ h: [200, 250], dh: 30, ds: 0.95 }] },
  ],
  categories: ["dentist", "physiotherapist", "beauty_clinic"],
};
