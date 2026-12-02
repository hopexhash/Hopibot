import type { WaveMeta } from "./types";

export const meta: WaveMeta = {
  design: {
    key: "atelier", name: "Atelier", demo: "atelier", original: true, industry: "Architecture & interior studios", group: "services", legacy: "realestate", mode: "light", radius: "sharp", art: "estate",
    description: "Swiss editorial restraint: warm white paper, black ink and one vermilion signal on a switchable hairline grid, a typographic index for an opening whose photographs follow the cursor, and the work laid out as captioned plates.",
    type: ["Schibsted Grotesk", "Schibsted Grotesk", 450],
    colors: ["#f1efea", "#e7e4dd", "#f8f7f3", "#111111", "#2b2a28", "#66645f", "#111111", "#d93a1c", "#111111", "#f1efea"],
    features: ["Typographic index as the opening, photographs follow the cursor", "Numbered inline navigation with local time", "Work as editorial plates with a full-screen viewer", "Disciplines as image spreads", "Approach in columns on the grid", "Intake whose choices fill in the request"],
    upsells: ["photography", "copywriting", "seo", "gbp", "multilingual"],
  },
  samples: { all: ["Studio Kader Architecten", "architect", "estate"], plain: ["Interieurstudio Lijn", "interior_designer", "studio"] },
  photos: {
    "witte woonvolumes met loggia's": "1479839672679-a46483c0e7c8",
    "woonhuis met houten gevel": "1600566753190-17f0baa2a6c3",
    "plattegrond tekenen aan de tekentafel": "1503387762-592deb58ef4e",
    "interieur met kookeiland en open trap": "1600607686527-6fb886090705",
    "woning met zwarte gevels en oude boom": "1600607688969-a5bfcd646154",
    "witte gevelpanelen in golvend patroon": "1497604401993-f2e922e5cb0a",
    "betonnen ruimte met houten bank": "1542889601-399c4f3a8402",
    "wit gestucte woning": "1523217582562-09d0def993a6",
    "zwevende trap achter glazen gevel": "1600573472550-8090b5e0745e",
    "gestapelde betonnen balkons": "1460574283810-2aab119d8511",
    "donkere gevel met houten lamellen": "1600585154526-990dced4db0d",
    "verbouwing met open wanden": "1517581177682-a085bb7ffb15",
    "koopmanshuizen aan het water": "1459679749680-18eb1eb37418",
    "schetsen en tekeningen op de werktafel": "1581092160562-40aa08e78837",
    "diagonale balkonplaten in licht en schaduw": "1488972685288-c3fd157d7c7a",
  },
  colorways: [
    { name: "Cobalt", swatch: "#2448c9", rules: [{ h: [345, 25], s: [0.4, 1], dh: 222, ds: 1, dl: 0.02 }, { h: [25, 70], s: [0, 0.4], l: [0.8, 1], dh: 180, ds: 0.6 }] },
    { name: "Moss", swatch: "#4d6b3a", rules: [{ h: [345, 25], s: [0.4, 1], dh: 96, ds: 0.55, dl: -0.06 }, { h: [25, 70], s: [0, 0.4], l: [0.8, 1], dh: 25, ds: 0.9 }] },
  ],
  categories: ["architect", "interior_designer", "real_estate", "consultant"],
};
