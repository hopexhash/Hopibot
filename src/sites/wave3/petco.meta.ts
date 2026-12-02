import type { WaveMeta } from "./types";

/** Pet & Co: pet shops with a grooming salon, daycare and other animal services. */
export const meta: WaveMeta = {
  design: {
    key: "petco", name: "Pet & Co", demo: "petco", original: true, industry: "Pet shops, groomers & animal care", group: "general", legacy: "service", mode: "light", radius: "round", art: "service",
    description: "Friendly but premium: cream, terracotta, honey and deep teal, a rounded display face with italic serif accents, photographs in circular frames orbited by a turning ring of type, teal bands that arrive on soft waves, a shop index with an arched product preview and appointment booking with a live summary.",
    type: ["Fredoka", "Hanken Grotesk", 600],
    colors: ["#fbf4ea", "#f4e6d0", "#fffaf3", "#123f3c", "#1b2b29", "#5a625f", "#123f3c", "#ad452c", "#123f3c", "#e8a838"],
    features: ["Circular photo opening with a type ring", "Services with prices and one-tap booking", "Shop index with an arched product preview", "Teal bands on soft waves", "Appointment booking with animal choice", "Live summary ticket & opening hours"],
    upsells: ["booking", "photography", "seo", "gbp", "whatsapp"],
  },
  samples: { all: ["Hondenbakkerij Kwispel", "pet_store", "bakery"], plain: ["Trimsalon Pluis", "pet_store", "hair-salon"] },
  photos: {
    "golden-puppy-winking": "1625794084867-8ddd239946b1",
    "ginger-cat-on-table": "1573865526739-10659fec78a5",
    "dog-in-towel-being-groomed": "1611173622933-91942d394b04",
    "groomed-shih-tzu": "1527526029430-319f10814151",
    "afghan-hound-on-yellow": "1588269845464-8993565cac3a",
    "dog-in-bath": "1647002380358-fc70ed2f04e0",
    "retriever-being-brushed": "1516734212186-a967f81ad0d7",
    "ginger-cat-on-ochre": "1596854407944-bf87f6fdd49e",
    "schnauzer-on-yellow": "1625316708582-7c38734be31d",
    "french-bulldog-on-yellow": "1583512603805-3cc6b41f3edb",
    "puppy-in-rattan-basket": "1600369671236-e74521d4b6ad",
    "bowl-of-kibble": "1589924691995-400dc9ecc119",
    "retriever-in-tall-grass": "1544568100-847a948585b9",
    "three-kittens": "1570018144715-43110363d70a",
    "cat-chin-scratch": "1513360371669-4adf3dd7dff8",
    "golden-puppy-indoors": "1592769606534-fe78d27bf450",
    "two-dogs-running": "1548199973-03cce0bbc87b",
    "bone-shaped-biscuits": "1568640347023-a616a30bc3bd",
  },
  colorways: [
    { name: "Cranberry & navy", swatch: "#b23a4a", rules: [{ h: [0, 55], s: [0.3, 1], l: [0, 0.88], dh: -20, ds: 0.95 }, { h: [150, 200], s: [0.15, 1], dh: 38, ds: 1 }] },
    { name: "Forest & marigold", swatch: "#2f5a35", rules: [{ h: [0, 55], s: [0.3, 1], l: [0, 0.88], dh: 8, ds: 1 }, { h: [150, 200], s: [0.15, 1], dh: -50, ds: 0.95 }] },
  ],
  categories: ["pet_store", "shop"],
};
