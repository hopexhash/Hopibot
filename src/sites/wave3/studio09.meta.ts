import type { WaveMeta } from "./types";

/** Studio 09: a loud, poster-like creative studio on off-white paper with electric blue and hot coral blocks. */
export const meta: WaveMeta = {
  design: {
    key: "studio09", name: "Studio 09", demo: "studio09", original: true, industry: "Creative & marketing agencies, design and content studios", group: "general", legacy: "corporate", mode: "light", radius: "round", art: "corporate",
    description: "Loud and poster-like: off-white paper with electric blue and hot coral blocks, giant Unbounded letters that drop in and jump away from the pointer, a black spine with sideways navigation, sticker labels and work hung as tilted prints that slide sideways as you scroll.",
    type: ["Unbounded", "Space Grotesk", 800],
    colors: ["#f4f2ec", "#e8e5da", "#ffffff", "#14141a", "#14141a", "#55545e", "#2f3cff", "#ff5c49", "#2f3cff", "#ffffff"],
    features: ["Kinetic letter headline on a broken grid", "Sideways spine navigation and circle menu", "Service index that builds a briefing list", "Work wall that scrolls sideways, with a viewer", "Statement that lights up word by word", "Project request with clickable stickers"],
    upsells: ["seo", "copywriting", "photography", "analytics", "email"],
  },
  samples: { all: ["Bureau Lawaai", "marketing_agency", "studio"], plain: ["Webbureau Pixelpost", "it_company", "studio"] },
  photos: {
    "idee-gloeilamp": "1493612276216-ee3925520721",
    "team-in-studio": "1558403194-611308249627",
    "kleurstalen": "1561070791-2526d30994b5",
    "verfkwast-oranje": "1513364776144-60967b0f800f",
    "app-ontwerp-op-scherm": "1609921212029-bb5a28e60960",
    "camera-op-wit": "1502920917128-1aa500764cbd",
    "schets-wireframe": "1581291518857-4e27b48ff24e",
    "golvende-3d-vorm": "1618172193622-ae2d025f4032",
    "marmer-blauw-koraal": "1604871000636-074fa5117945",
    "inkt-in-water": "1541701494587-cb58502866ab",
    "olie-druppels": "1550684848-fac1c5b4e853",
    "retro-computers": "1550745165-9bc0b252726f",
    "stroop-over-pannenkoeken": "1567620905732-2d1ec7ab7445",
    "stickermuur": "1572375992501-4b0892d50c69",
    "glanzende-bol": "1618005198919-d3d4b5a92ead",
    "brainstorm-memobriefjes": "1552664730-d307ca884978",
  },
  colorways: [
    { name: "Forest & pink", swatch: "#0f7a3c", rules: [{ h: [215, 255], s: [0.5, 1], dh: -90, ds: 1, dl: -0.34 }, { h: [0, 15], s: [0.5, 1], dh: -18, ds: 1 }] },
    { name: "Violet & tangerine", swatch: "#8a2cff", rules: [{ h: [215, 255], s: [0.5, 1], dh: 30, ds: 1, dl: -0.04 }, { h: [0, 15], s: [0.5, 1], dh: 20, ds: 1, dl: 0.02 }] },
  ],
  categories: ["marketing_agency", "photographer", "it_company", "consultant", "event_business"],
};
