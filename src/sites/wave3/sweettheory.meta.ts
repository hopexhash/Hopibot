import type { WaveMeta } from "./types";

/** Sweet Theory: a playful contemporary European patisserie. */
export const meta: WaveMeta = {
  design: {
    key: "sweettheory", name: "Sweet Theory", demo: "sweettheory", original: true, industry: "Patisseries, bakeries, cake makers & coffee bars", group: "food", legacy: "service", mode: "light", radius: "round", art: "bakery",
    description: "A contemporary European patisserie in pistachio, strawberry milk, butter and warm cream with cocoa type: the pastry is served on a fluted doily plate under a turning badge and stickers, the display case switches category on a sliding pill and opens every pastry in its own little card.",
    type: ["DM Serif Display", "Figtree", 400],
    colors: ["#fbf3e6", "#e6efd6", "#fffaf3", "#3d2218", "#3d2218", "#6e4c3e", "#b8365c", "#f6c6cf", "#3d2218", "#fbf3e6"],
    features: ["Pastry on a fluted plate with a turning badge", "Display case with sliding category switch", "Pastry detail cards that fill in the order form", "Live open-now badge and opening-hours ticket", "Cake order request", "Swipeable kitchen gallery"],
    upsells: ["photography", "ordering", "gbp", "menu", "whatsapp"],
  },
  samples: { all: ["Patisserie Suikerspin", "bakery", "bakery"], plain: ["Koffiebar Ochtendlicht", "coffee_shop", "coffee-shop"] },
  photos: {
    "macaron-torentje": "1558326567-98ae2405596b",
    "taart-spuiten": "1586985289688-ca3cf47d3e6e",
    "croissants": "1623334044303-241021148842",
    "fruittaartjes": "1495147466023-ac5c588e2e94",
    "frambozenbiscuit": "1565958011703-44f9829ba187",
    "citroen-meringuetaart": "1519915028121-7d3463d20b13",
    "macarons-pastel": "1569864358642-9d1684040f43",
    "roze-druiptaart": "1621303837174-89787a7d4729",
    "panna-cotta-aardbei": "1488477181946-6428a0291777",
    "vitrine-met-gebak": "1568254183919-78a4f43a2877",
    "naked-cake": "1488477304112-4944851de03d",
    "bessentaartjes": "1464305795204-6f5bbfc7fb81",
    "roze-cupcakes": "1563729784474-d77dbb933a9e",
    "terras-in-de-straat": "1559925393-8be0ec4767c8",
    "kaneelbroodjes": "1509365465985-25d11c17e812",
    "roze-macarons": "1612201142855-7873bc1661b4",
  },
  colorways: [
    { name: "Blueberry & lemon", swatch: "#5b54b8", rules: [{ h: [325, 360], s: [0.3, 1], dh: -100, ds: 0.85 }, { h: [40, 55], s: [0.4, 1], dh: 8, ds: 1 }] },
    { name: "Apricot & mint", swatch: "#c85a33", rules: [{ h: [325, 360], s: [0.3, 1], dh: 32, ds: 1 }, { h: [70, 100], s: [0.2, 1], dh: 70, ds: 0.9 }] },
  ],
  categories: ["bakery", "coffee_shop"],
};
