import type { WaveMeta } from "./types";

export const meta: WaveMeta = {
  design: {
    key: "nomad", name: "Nomad", demo: "nomad", original: true, industry: "Travel agencies, tour operators & expeditions", group: "general", legacy: "service", mode: "light", radius: "soft", art: "service",
    description: "Immersive and cinematic: sand, night indigo and one sun-baked clay accent, a sharp high-contrast serif over full-screen destination photography, tall destination cards that filter by travel type and open as slide-overs, and an inquiry form that keeps a ticket of the chosen trip.",
    type: ["Gloock", "Plus Jakarta Sans", 400],
    colors: ["#efe8dc", "#f8f4ec", "#f8f4ec", "#1b1916", "#1b1916", "#655d54", "#141729", "#c4502a", "#141729", "#a9a7b8"],
    features: ["Full-screen destination carousel", "Destination cards filtered by travel type", "Trip details in a deep-linkable slide-over", "Inquiry form with the chosen trip preselected", "Services with a photograph that follows", "Route-style travel process and filmstrip gallery"],
    upsells: ["photography", "copywriting", "booking", "multilingual", "seo"],
  },
  samples: { all: ["Reisbureau Wijde Wereld", "travel_agency", "studio"], plain: ["Evenementenbureau Zomerlicht", "event_business", "studio"] },
  photos: {
    "wolkenzee-alpen": "1506905925346-21bda4d32df4",
    "bergmeer-dolomieten": "1501785888041-af3ef285b470",
    "lagune-malediven": "1573843981267-be1999ff37cd",
    "santorini-avond": "1570077188670-e3a8d69ac5ff",
    "safari-savanne": "1516426122078-c23e76319801",
    "noorderlicht": "1531366936337-7c912a4589a7",
    "reiziger-straatje": "1527631746610-bca00a040d60",
    "ballonnen-cappadocie": "1530789253388-582c481c54b0",
    "boom-in-meer": "1494500764479-0c8f2919a3d8",
    "baai-el-nido": "1531761535209-180857e963b9",
    "monument-valley": "1509316785289-025f5b846b35",
    "kloof-ijsland": "1504893524553-b855bce32c67",
    "venetie-gondel": "1523906834658-6e24ef2386f9",
    "machu-picchu": "1526392060635-9d6019884377",
    "hangbrug-bergen": "1528543606781-2f6e6857f318",
    "strand-van-boven": "1505228395891-9a51e7e86bf6",
  },
  colorways: [
    { name: "Lagoon", swatch: "#1f7f86", rules: [{ h: [0, 30], s: [0.45, 1], dh: 170, ds: 0.85, dl: -0.06 }] },
    { name: "Desert", swatch: "#b27a2c", rules: [{ h: [0, 30], s: [0.45, 1], dh: 20, ds: 0.95, dl: -0.02 }, { h: [215, 250], dh: 160, ds: 0.6 }] },
  ],
  categories: ["travel_agency", "event_business", "hotel"],
};
