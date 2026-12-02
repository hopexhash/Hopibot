import type { WaveMeta } from "./types";

export const meta: WaveMeta = {
  design: {
    key: "bloom", name: "Bloom", demo: "bloom", original: true, industry: "Florists, plant shops & flower studios", group: "general", legacy: "service", mode: "light", radius: "round", art: "garden",
    description: "Contemporary botanical boutique: warm white, blush, petal pink and moss, a soft optical serif set large and close, photographs in breathing pebble, petal and scalloped-flower masks, a photograph that opens inside the headline, the collection as a snap carousel with detail sheets and a moss-green seasonal showcase.",
    type: ["Fraunces Soft", "DM Sans", 400],
    colors: ["#fbf6f1", "#f6ebe5", "#fffdfb", "#2b2620", "#2b2620", "#675e56", "#3d4f33", "#e7a59b", "#27331f", "#fbf6f1"],
    features: ["Opening with a photograph inside the headline", "Collection carousel with snap and category chips", "Detail sheet for every bouquet or plant", "Seasonal showcase in moss green", "Flower subscription cards", "Order form with occasion chips"],
    upsells: ["photography", "ordering", "seo", "gbp", "whatsapp"],
  },
  samples: { all: ["Atelier Veldbloem", "shop", "bakery"], plain: ["Weddingplanner Bloesem", "wedding_planner", "studio"] },
  photos: {
    "boeket-met-roze-lint": "1563241527-3004b7be0ffd",
    "hand-met-boeket": "1567696153798-9111f9cd3d0d",
    "roos-in-glazen-vaas": "1518895949257-7621c3c786d7",
    "roze-tulp": "1520763185298-1b434c919102",
    "pioenroos": "1527061011665-3652c757a4d4",
    "bloemenwinkel-met-emmers": "1589244159943-460088ed5c92",
    "bloemenkraam": "1487070183336-b863922373d4",
    "pioenrozen": "1582794543139-8ac9cb0f7b11",
    "tulpen-in-vaas": "1561181286-d3fee7d55364",
    "perzik-boeket": "1572454591674-2739f30d8c40",
    "tuinrozen-in-vaas": "1591886960571-74d43a9d4166",
    "oranje-boeket": "1533616688419-b7a585564566",
    "calla-lelies": "1469259943454-aa100abba749",
    "zaailingen-in-handen": "1495908333425-29a1e0918c5f",
    "vioolbladplant": "1453904300235-0f2f60b15b5d",
    "hangende-pothos": "1600411833196-7c1f6b1a8b90",
    "bruidsboeket": "1525258946800-98cfd641d0de",
    "potgrond-en-schepje": "1416879595882-3373a0480b5b",
  },
  colorways: [
    { name: "Lilac & slate", swatch: "#8f3f9e", rules: [{ h: [330, 30], s: [0.2, 1], l: [0, 0.94], dh: -62 }, { h: [80, 130], dh: 95 }] },
    { name: "Apricot & cocoa", swatch: "#ebbe97", rules: [{ h: [330, 30], s: [0.2, 1], l: [0, 0.94], dh: 20, ds: 1.1 }, { h: [80, 130], dh: -60 }] },
  ],
  categories: ["shop", "wedding_planner", "event_business"],
};
