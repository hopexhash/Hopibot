import type { WaveMeta } from "./types";

export const meta: WaveMeta = {
  design: {
    key: "veloce", name: "Veloce", demo: "veloce", original: true, industry: "Car dealers, detailing & garages", group: "services", legacy: "automotive", mode: "dark", radius: "sharp", art: "garage",
    description: "Shot like a film: graphite, platinum and one signal orange, tall condensed type at its blackest and thinnest, a letterbox opening framed by viewfinder marks, and a collection of large vehicle cards with a specification sheet and side-by-side comparison.",
    type: ["Big Shoulders Display", "Red Hat Display", 800],
    colors: ["#0e1012", "#08090a", "#15181b", "#eceef0", "#c3c8cc", "#8e959b", "#15181b", "#ff5a1f", "#08090a", "#8e959b"],
    features: ["Cinematic letterbox opening", "Vehicle collection with body-type filters", "Specification sheet per vehicle", "Compare up to three vehicles", "Test drive request with the chosen car", "Opening hours with live open/closed"],
    upsells: ["photography", "booking", "seo", "gbp", "whatsapp"],
  },
  samples: { all: ["Autobedrijf De Wit", "car_dealer", "garage"], plain: ["Detailing Studio Glans", "car_detailing", "car-detailing"] },
  photos: {
    "zwarte Porsche Panamera op de snelweg": "1503376780353-7e6692767b70",
    "sportwagen in een donkere garage": "1492144534655-ae79c964c9d7",
    "led-koplamp in het donker": "1542282088-fe8426682b8f",
    "achterlichten van een sportwagen": "1493238792000-8113da705763",
    "silhouet van een donkere sedan": "1485291571150-772bcfc10da5",
    "monteur in de motorruimte": "1615906655593-ad0386982a0f",
    "open motorruimte": "1606577924006-27d39b132ae2",
    "grijze BMW M4 in de avond": "1580273916550-e323be2ae537",
    "zwarte Audi RS 6 Avant": "1606664515524-ed2f786a0bd6",
    "witte Audi RS 7 op een bergpas": "1616422285623-13ff0162193c",
    "witte Porsche 911 tussen de bergen": "1614162692292-7ac56d7f7f1e",
    "grijze Audi R8 op een bergweg": "1603584173870-7f23fdae1b7a",
    "zwarte Range Rover voor een garagedeur": "1563720223185-11003d516935",
    "grijze Mercedes-AMG GT": "1618843479313-40f8afb4b4d8",
    "Mercedes G-Klasse in een straat": "1520031441872-265e4ff70366",
    "grijze BMW 7-serie aan het water": "1601362840469-51e4d8d58785",
    "witte Tesla Model 3": "1560958089-b8a1929cea89",
    "zwarte Ford Mustang bij een oud gebouw": "1611016186353-9af58c69a533",
  },
  colorways: [
    { name: "Electric blue", swatch: "#2f8bff", rules: [{ h: [0, 35], s: [0.6, 1], dh: 198, ds: 1, dl: 0.08 }] },
    { name: "Teal", swatch: "#19c3b0", rules: [{ h: [0, 35], s: [0.6, 1], dh: 157, ds: 0.85, dl: -0.06 }] },
  ],
  categories: ["car_dealer", "car_detailing", "car_repair"],
};
