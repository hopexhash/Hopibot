import type { WaveMeta } from "./types";

export const meta: WaveMeta = {
  design: {
    key: "goldenhour", name: "Golden Hour", demo: "goldenhour", original: true, industry: "Hair salons, barbershops & beauty", group: "services", legacy: "beauty", mode: "dark", radius: "soft", art: "hair",
    description: "Late-sun luxury for salons and barbers: warm umber, amber-to-ember gradients and cream type, a Playfair headline that turns italic, a photograph cut on a golden diagonal with services running up beside it, a price board with dotted leaders and a booking card for service and stylist.",
    type: ["Playfair Display", "Outfit", 400],
    colors: ["#140d09", "#1c130d", "#261a12", "#f5e9d7", "#d9c6ab", "#a99279", "#dc6a2f", "#f0a04b", "#0f0a07", "#a99279"],
    features: ["Diagonal photo opening with a light sweep", "Vertical marquee of services", "Treatments with a sun-window photo", "Grouped price board with dotted leaders", "Booking card: service, stylist, day and time", "Opening hours on the arc of the sun"],
    upsells: ["booking", "photography", "seo", "gbp", "whatsapp"],
  },
  samples: { all: ["Kapsalon Zonnig", "hair_salon", "hair-salon"], plain: ["Barbier De Avond", "barbershop", "barbershop"] },
  photos: {
    "barbier met krullend haar": "1567894340315-735d7c361db0",
    "salon met leren stoelen": "1585747860715-2ba37e788b70",
    "föhn en schaar op hout": "1621607512214-68297480165e",
    "haar föhnen": "1580618672591-eb180b1a973f",
    "haar wassen": "1634449571010-02389ed0f9b0",
    "opgestoken kapsel": "1582095133179-bfd08e2fc6b3",
    "knippen met schaar en kam": "1647140655214-e4a2d914971f",
    "scheerbeurt": "1503951914875-452162b0f3f1",
    "stylist aan het werk": "1562322140-8baeececf3df",
    "barbier met föhn": "1605497788044-5a32c7078486",
    "getatoeëerde handen knippen": "1622286342621-4bd786c2447c",
    "donkere barbershop": "1572663459735-75425e957ab9",
    "golvend haar": "1524504388940-b1c1722653e1",
    "barbierstoel": "1512690459411-b9245aed614b",
    "portret in avondzon": "1544005313-94ddf0286df2",
    "haarspray": "1598524374912-6b0b0bab43dd",
    "handen met schaar en kam": "1520338661084-680395057c93",
  },
  colorways: [
    { name: "Dusk rose", swatch: "#e0786a", rules: [{ h: [0, 70], s: [0.35, 1], dh: -22, ds: 1 }, { h: [0, 70], s: [0, 0.35], l: [0, 0.4], dh: -18, ds: 1.15 }] },
    { name: "Blue hour", swatch: "#1d2a3d", rules: [{ h: [0, 70], s: [0, 0.6], l: [0, 0.3], dh: 190, ds: 1.1 }] },
  ],
  categories: ["hair_salon", "barbershop", "beauty_salon", "tattoo_studio"],
};
