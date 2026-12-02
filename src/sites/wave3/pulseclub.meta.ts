import type { WaveMeta } from "./types";

/** Pulse Club: the club as a poster series — black, electric lime, wide heavy type and chamfered gear-like details. */
export const meta: WaveMeta = {
  design: {
    key: "pulseclub", name: "Pulse Club", demo: "pulseclub", original: true, industry: "Gyms, boxing clubs & personal trainers", group: "services", legacy: "corporate", mode: "dark", radius: "sharp", art: "corporate",
    description: "A club poster series: jet black with one electric lime, a wide heavy display face over hard black-and-white photography, crossing tape bands, chamfered gear-like cards, memberships as club passes, coaches as player cards and a live week board from the opening hours — with a tab bar at the bottom of the phone.",
    type: ["Unbounded", "Archivo", 800],
    colors: ["#0b0b0b", "#141414", "#1e1e1e", "#f3f3ee", "#f3f3ee", "#a9a9a3", "#0b0b0b", "#ccff00", "#0b0b0b", "#a9a9a3"],
    features: ["Poster opening with crossing tape bands", "Disciplines that flood lime", "Memberships as club passes", "Coaches as player cards", "Live week board from the opening hours", "Phone tab bar with trial request"],
    upsells: ["booking", "photography", "seo", "analytics", "gbp"],
  },
  samples: { all: ["Sportschool Volt", "gym", "studio"], plain: ["Coach Sem Personal Training", "personal_trainer", "studio"] },
  photos: {
    "optrekken-aan-de-stang": "1526506118085-60ce8714f8c5",
    "dumbbellrek-in-de-zaal": "1534438327276-14e5300c3a48",
    "squatrek-bij-het-raam": "1590487988256-9ed24133863e",
    "bokstraining-op-de-pads": "1517438322307-e67111335449",
    "battle-ropes": "1599058917765-a780eda07a3e",
    "halter-van-de-vloer": "1517836357463-d25dfeac3438",
    "halter-boven-het-hoofd": "1541534741688-6078c6bfb5c5",
    "kettlebell-training": "1567013127542-490d757e51fc",
    "coach-bij-push-ups": "1571019614242-c5c5dee9f50b",
    "rust-tegen-betonnen-muur": "1599058945522-28d584b6f0ff",
    "sporter-met-battle-rope": "1548690312-e3b507d8c110",
    "sporter-naast-het-dumbbellrek": "1611672585731-fa10603fb9e0",
    "halter-op-de-schouders": "1550345332-09e3ac987658",
    "dumbbell-uit-het-rek": "1583454110551-21f2fa2afe61",
    "donkere-trainingsvloer": "1593079831268-3381b0db4a77",
    "battle-ropes-in-de-hal": "1599058917212-d750089bc07e",
    "hand-op-de-halterstang": "1549060279-7e168fcee0c2",
  },
  colorways: [
    { name: "Hot coral", swatch: "#ff4b2b", rules: [{ h: [55, 95], s: [0.4, 1], dh: -64, ds: 1, dl: 0.04 }] },
    { name: "Ice blue", swatch: "#2fd9ff", rules: [{ h: [55, 95], s: [0.4, 1], dh: 117, ds: 1, dl: 0.06 }] },
  ],
  categories: ["gym", "personal_trainer"],
};
