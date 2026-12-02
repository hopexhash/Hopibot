import type { WaveMeta } from "./types";

/** Noiré: a high-fashion boutique as a magazine, strictly black, white and grey. */
export const meta: WaveMeta = {
  design: {
    key: "noire", name: "Noiré", demo: "noire", original: true, industry: "Fashion boutiques, concept stores & jewellers", group: "general", legacy: "service", mode: "light", radius: "sharp", art: "service",
    description: "A fashion magazine instead of a shop window: strictly black, white and grey so the colour comes from the photographs, the name as a masthead-scale Bodoni over a diptych of campaign photographs, a vertical rail with rotated labels, a catalogue whose pieces open as a fiche, and lookbook pictures that stay black and white until the colour wipes in.",
    type: ["Bodoni Moda", "Inter Tight", 400],
    colors: ["#efeeeb", "#e4e3df", "#fbfbf9", "#0b0b0b", "#1d1d1c", "#5f5f5c", "#0b0b0b", "#0b0b0b", "#0b0b0b", "#a3a29d"],
    features: ["Magazine-cover opening with a photo diptych", "Vertical side rail with an issue index", "Collection as a catalogue with a fiche per piece", "Lookbook viewer with plates", "Black-and-white pictures that wipe into colour", "Private appointment request"],
    upsells: ["photography", "copywriting", "seo", "gbp", "email"],
  },
  samples: { all: ["Maison Lenaerts", "clothing_store", "studio"], plain: ["Juwelier Aurélie", "jewelry_store", "studio"] },
  photos: {
    "portret-in-zwart-wit": "1574015974293-817f0ebebb74",
    "zwarte-coltrui-en-rok": "1550639525-c97d455acf70",
    "zwarte-hoed-en-mantel": "1554412933-514a83d2f3c8",
    "ivoorwit-pak": "1571513722275-4b41940f54b8",
    "geruite-blazer": "1608234808654-2a8875faa7fd",
    "kledingstang-licht": "1490481651871-ab68de25d43d",
    "jassen-aan-een-stang": "1551488831-00ddcb6c6bd3",
    "mantelpak-op-straat": "1584273143981-41c073dfe8f8",
    "wit-overhemd-in-zonlicht": "1526413232644-8a40f03cc03b",
    "zwarte-blouse": "1524504388940-b1c1722653e1",
    "camel-jas": "1618244972963-dbee1a7edc95",
    "man-in-coltrui": "1605980776566-0486c3ac7617",
    "tijdschrift-en-pump": "1519748771451-a94c596fad67",
    "flatlay-op-zwart": "1544441893-675973e31985",
    "jas-in-arcade": "1485462537746-965f33f7f6a7",
    "geruite-jas-op-straat": "1485968579580-b6d095142e6e",
    "vrouw-met-hoed": "1611042553365-9b101441c135",
    "gebreide-poncho": "1434389677669-e08b4cac3105",
  },
  colorways: [
    { name: "Ecru", swatch: "#e9dfcf", rules: [{ h: [0, 360], s: [0.04, 1], dh: -12, ds: 2.6 }] },
    { name: "Ardoise", swatch: "#d9dee3", rules: [{ h: [0, 360], s: [0.04, 1], dh: 160, ds: 1.6 }] },
  ],
  categories: ["clothing_store", "jewelry_store", "shop", "photographer", "beauty_salon", "hair_salon"],
};
