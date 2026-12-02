import type { WaveMeta } from "./types";

/** Haven: luxury real estate as a property magazine, in stone, deep forest ink and brass. */
export const meta: WaveMeta = {
  design: {
    key: "haven", name: "Haven", demo: "haven", original: true, industry: "Luxury real estate", group: "services", legacy: "realestate", mode: "light", radius: "sharp", art: "estate",
    description: "A property magazine on warm stone paper: deep forest ink, brass hairlines and a high-contrast Caslon, a two-tier header with the name centred between the links, an editorial opening whose finder filters the listings below, and every home opening as a linkable slide-over detail view.",
    type: ["Libre Caslon Display", "Manrope", 400],
    colors: ["#e8e3da", "#f4f1eb", "#fbfaf6", "#18201d", "#2b322f", "#585e59", "#1f2e28", "#b08d57", "#1f2e28", "#aab1a9"],
    features: ["Editorial opening with a finder for the listings", "Two-tier navigation and an ink menu sheet", "Listings in a magazine grid with filters, sorting and live counts", "A detail view for every listing, linkable and step-through", "Services with a photograph that follows the list", "Viewing request that remembers the chosen home"],
    upsells: ["photography", "copywriting", "seo", "multilingual", "gbp"],
  },
  samples: { all: ["Makelaardij Duinzicht", "real_estate", "estate"], plain: ["Architectenbureau Lijnwerk", "architect", "estate"] },
  photos: {
    "woonkamer-met-boogramen": "1600210491892-03d54c0aaf87",
    "eetkamer-met-open-trap": "1600607687920-4e2a09cf159d",
    "witte-keuken-met-kookeiland": "1600585152220-90363fe7e115",
    "koopmanshuizen-aan-het-water": "1459679749680-18eb1eb37418",
    "villa-met-zwembad": "1580587771525-78b9dba3b914",
    "architectenwoning-van-hout": "1600566753190-17f0baa2a6c3",
    "woonkamer-met-houten-wand": "1600607687939-ce8a6c25118c",
    "open-ruimte-met-glazen-pui": "1600585154084-4e5fe7c39198",
    "slaapkamer-met-houten-wand": "1600566753051-f0b89df2dd90",
    "marmeren-badkamer": "1600607688066-890987f18a86",
    "woonkamer-met-terras": "1604014237800-1c9102c219da",
    "portret-makelaar-in-grijze-trui": "1500648767791-00dcc994a43e",
    "portret-makelaar-in-gestreepte-blouse": "1544005313-94ddf0286df2",
    "portret-makelaar-in-blauw-overhemd": "1531427186611-ecfd6d936c79",
    "houten-landhuis-tussen-bomen": "1449844908441-8829872d2607",
    "woonkamer-met-houten-plafond": "1600210492493-0946911123ea",
    "grachtenpanden-aan-de-kade": "1576924542622-772281b13aa8",
    "keuken-met-houten-fronten": "1556912172-45b7abe8b7e1",
    "witte-villa-met-terras": "1613977257363-707ba9348227",
  },
  colorways: [
    { name: "Harbour", swatch: "#1e2a3d", rules: [{ h: [110, 200], dh: 62, ds: 1.5 }] },
    { name: "Oxblood", swatch: "#3d1f24", rules: [{ h: [110, 200], dh: -165, ds: 1.6 }] },
  ],
  categories: ["real_estate", "architect", "interior_designer"],
};
