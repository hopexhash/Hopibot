import type { WaveMeta } from "./types";

/** Casa Verde: Mediterranean restaurants, trattorias and tavernas. */
export const meta: WaveMeta = {
  design: {
    key: "casaverde", name: "Casa Verde", demo: "casaverde", original: true, industry: "Mediterranean restaurants, trattorias & fine dining", group: "food", legacy: "restaurant", mode: "light", radius: "round", art: "finedining",
    description: "Sun-warmed and Mediterranean: olive and terracotta on bleached cream, a generous soft serif, a split opening with the photograph standing in a tall arched doorway, and arches carried through to the menu, the opening hours and the reservation card.",
    type: ["Young Serif", "Jost", 400],
    colors: ["#f5eee1", "#eadcc3", "#fbf7ef", "#2a2619", "#3d3829", "#5f5745", "#45532a", "#a84a28", "#2e3920", "#c9c0a5"],
    features: ["Split opening with an arched doorway", "Menu with course tabs and price leaders", "Reservation with guest stepper and live table card", "Sliding arcade gallery", "Opening hours under an arch", "Floating pill navigation"],
    upsells: ["booking", "photography", "seo", "gbp", "copywriting"],
  },
  samples: { all: ["Trattoria Il Fico", "italian_restaurant", "modern-italian"], plain: ["Lokanta Anatolia", "turkish_restaurant", "turkish-restaurant"] },
  photos: {
    "grill-platter": "1555939594-58d7cb561ad1",
    "olive-oil": "1474979266404-7eaacbcd87c5",
    "mezze-board": "1541529086526-db283c563270",
    "grill-and-wine": "1603073163308-9654c3fb70b5",
    "seafood-paella": "1515443961218-a51367888e4b",
    "chef-with-herbs": "1551218808-94e220e084d2",
    bruschetta: "1572695157366-5e585ab2b69f",
    "prawn-spaghetti": "1563379926898-05f4575a45d8",
    "guest-at-dinner": "1533777857889-4be7c70b33f7",
    "tomato-bread-salad": "1592417817098-8fd3d9eb14a5",
    "fig-dessert": "1544510808-91bcbee1df55",
    "cheese-and-figs": "1452195100486-9cc805987862",
    "seafood-on-ice": "1615141982883-c7ad0e69fd62",
    "laid-table": "1414235077428-338989a2e8c0",
    "penne-arrabbiata": "1621996346565-e3dbc646d9a9",
    "wine-and-grapes": "1474722883778-792e7990302f",
  },
  colorways: [
    { name: "Aegean", swatch: "#2f5f8a", rules: [{ h: [5, 28], s: [0.35, 1], dh: 190, ds: 0.85 }] },
    { name: "Bordeaux", swatch: "#6e2a35", rules: [{ h: [60, 100], s: [0.15, 1], dh: -92, ds: 1.1 }, { h: [5, 28], s: [0.35, 1], dh: 20, ds: 1 }] },
  ],
  categories: ["restaurant", "italian_restaurant", "turkish_restaurant", "bar"],
};
