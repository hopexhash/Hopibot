import type { WaveMeta } from "./types";

export const meta: WaveMeta = {
  design: {
    key: "solaris", name: "Solaris", demo: "solaris", original: true, industry: "Solar, batteries, charging & sustainable energy", group: "services", legacy: "service", mode: "light", radius: "soft", art: "service",
    description: "Daylight engineering: white, mist green and dark navy with leaf green and a touch of sun yellow, a floating glass bar, a sun that travels its arc as you scroll, a day-path process and a quote configurator with a roof compass that gathers the visitor's own answers.",
    type: ["Red Hat Display", "Inter Tight", 700],
    colors: ["#ffffff", "#f1f6f2", "#ffffff", "#0b1f33", "#28394b", "#4f6072", "#0b1f33", "#2bb673", "#0b1f33", "#c3ccd6"],
    features: ["Floating glass bar with scroll-spy", "Opening with a sun on a scroll-driven arc", "Services explorer with tabs", "Way of working as a day path", "Quote configurator with roof compass & summary", "Opening hours as daylight bars"],
    upsells: ["booking", "seo", "gbp", "copywriting", "analytics"],
  },
  samples: { all: ["Zonnetechniek Van Dijk", "electrician", "local-service"], plain: ["Dakdekkersbedrijf Hendriks", "roofing", "construction"] },
  photos: {
    "installer-roof-panel": "1624397640148-949b1732bb0a",
    "brick-roof-solar": "1655300256486-4ec7251bf84e",
    "flat-roof-sunset": "1613665813446-82a78c468a1d",
    "rooftop-pink-sky": "1611365892117-00ac5ef43c90",
    "panels-trees": "1566093097221-ac2335b09e70",
    "hands-wiring-panel": "1559302504-64aae6ca6b6d",
    "roof-panels-turbine": "1595437193398-f24279553f4f",
    "electrician-meter": "1621905251918-48416bd8575a",
    "ev-charging": "1593941707874-ef25b8b4a92b",
    "panel-terrace": "1626793369994-a904d2462888",
    "panels-blue-sky": "1508514177221-188b1cf16e9d",
    "panel-cells": "1625301840055-7c1b7198cfc0",
    "panels-grass": "1497440001374-f26997328c1b",
    "panels-clouds": "1509391366360-2e959784a276",
    "modern-house": "1600047509358-9dc75507daeb",
    "panels-field-sky": "1558449028-b53a39d100fc",
  },
  colorways: [
    { name: "Lagoon", swatch: "#1fa3b8", rules: [{ h: [120, 175], dh: 38, ds: 1 }] },
    { name: "Copper", swatch: "#d9774a", rules: [{ h: [120, 175], s: [0.3, 1], dh: -132, ds: 0.85, dl: -0.02 }, { h: [120, 175], s: [0, 0.3], dh: -120, ds: 0.8 }] },
  ],
  categories: ["electrician", "roofing", "local_service", "construction"],
};
