import type { WaveMeta } from "./types";

export const meta: WaveMeta = {
  design: {
    key: "brewhaus", name: "Brewhaus", demo: "brewhaus", original: true, industry: "Coffee roasters, cafés, bakeries & lunchrooms", group: "food", legacy: "service", mode: "light", radius: "soft", art: "coffee",
    description: "Modern Scandinavian coffee house: oat cream, espresso brown and forest green, an expressive grotesk that sets heavy and hairline words side by side, an opening told as a scroll story with a sticky photograph (bean, roast, cup), product cards with tasting notes and a coffee-bag label for address and hours.",
    type: ["Bricolage Grotesque", "Instrument Sans", 650],
    colors: ["#f3ede3", "#e8dfcf", "#fbf8f2", "#2a1d15", "#2a1d15", "#695a4f", "#1f3b30", "#d9a86a", "#1f3b30", "#f3ede3"],
    features: ["Scroll-story opening with a sticky photograph", "Floating order & visit chip", "Product cards with tasting notes in tabs", "Café story as a magazine page", "Address and hours as a label card", "Order ahead form"],
    upsells: ["menu", "ordering", "photography", "gbp", "seo"],
  },
  samples: { all: ["Koffiebar Mout", "coffee_shop", "coffee-shop"], plain: ["Bakkerij Korrel", "bakery", "bakery"] },
  photos: {
    "koffiebonen": "1447933601403-0c6688de566e",
    "cappuccino-planten": "1509042239860-f550ce710b93",
    "koffiebrander": "1511537190424-bbbab87ac5eb",
    "filterkoffie-schenken": "1442512595331-e89e73853f31",
    "latte-art-schenken": "1541167760496-1628856ab772",
    "koffiebar-interieur": "1521017432531-fbd92d768814",
    "koffiebar-toog": "1453614512568-c4024d13c247",
    "cappuccino-zonlicht": "1534778101976-62847782c213",
    "chemex": "1504627298434-2119d6928e93",
    "croissants": "1555507036-ab1f4038808a",
    "ijskoffie": "1517701604599-bb29b565090c",
    "bonen-in-kop": "1587734195503-904fca47e0e9",
    "latte-in-handen": "1495774856032-8b90bbb32b32",
    "koffiebar-krijtborden": "1442975631115-c4f7b05b8a2c",
    "zwarte-koffie": "1514432324607-a09d9b4aefdd",
    "zuurdesembrood": "1509440159596-0249088772ff",
  },
  colorways: [
    { name: "Fjord", swatch: "#1f3346", rules: [{ h: [120, 190], dh: 52, ds: 1.05 }] },
    { name: "Olive", swatch: "#3b3f1f", rules: [{ h: [120, 190], dh: -88, ds: 1.1 }] },
  ],
  categories: ["coffee_shop", "bakery"],
};
