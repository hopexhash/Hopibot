/**
 * Real client websites HOPI designed and built, shown in the portfolio next to the demos.
 * Unlike a demo, a client project is a live website of an existing business: it links to that
 * website, and every place that shows it calls it a client project. Only write what is true
 * of the live site; never repeat its reviews or ratings as HOPI's own claims.
 */
export type Client = {
  key: string;
  name: string;
  category: string;
  city: string;
  line: string;
  summary: string;
  /** What was decided in the design and why. */
  concept: string;
  /** What is in the website. */
  sections: string[];
  type: string;
  /** Panel colour in the portfolio and readable text colour on it. */
  tone: string;
  on: string;
  /** What HOPI did for this client. */
  services: string[];
  /** Slug of the matching /website-laten-maken/<industry> page, when there is one. */
  industry?: string;
  /** The live website. */
  url: string;
  /** The address as shown, without https://. */
  domain: string;
  en: { category: string; line: string; summary: string; concept: string; sections: string[] };
};

export const CLIENTS: Client[] = [
  {
    key: "krz-elektrotechniek",
    name: "KRZ Elektrotechniek",
    category: "Elektricien",
    city: "Noord-Holland",
    line: "Een elektricien die je met één tik belt.",
    summary:
      "De website van KRZ Elektrotechniek, elektricien voor woningen en bedrijven in Noord-Holland. Een donker, krachtig ontwerp in zwart en signaalgeel, met per dienst een eigen pagina, een kennisbank en een overzichtelijke offerteaanvraag.",
    concept:
      "Wie een elektricien zoekt, heeft vaak haast. Daarom staat bellen altijd binnen handbereik: in de kop, in de opening en aan het eind van de pagina. Het ontwerp volgt de huisstijl: zwart, signaalgeel en de bliksemschicht uit het logo, die in de opening ook een knop is om het licht uit te doen. De site is er in het Nederlands en het Engels, en elke dienst heeft een eigen pagina, zodat mensen die zoeken op ‘groepenkast vervangen’ direct op het goede antwoord landen.",
    sections: ["Opening met directe belknop", "Zes diensten, elk met een eigen pagina", "Over het bedrijf", "Voor thuis en voor bedrijven, met werkgebied", "Werkwijze in vier stappen", "Offerteaanvraag", "Kennisbank", "Veelgestelde vragen", "Nederlands en Engels"],
    type: "Poppins",
    tone: "#121316",
    on: "#f5b100",
    services: ["Webdesign", "Development"],
    url: "https://krzelektrotechniek.nl/",
    domain: "krzelektrotechniek.nl",
    en: {
      category: "Electrician",
      line: "An electrician you can call with one tap.",
      summary:
        "The website of KRZ Elektrotechniek, an electrician for homes and businesses in North Holland. A dark, strong design in black and signal yellow, with a page for every service, a knowledge base and a clear quote request.",
      concept:
        "Someone looking for an electrician is often in a hurry. So calling is always within reach: in the header, in the opening and at the end of the page. The design follows the identity: black, signal yellow and the lightning bolt from the logo, which in the opening is also a button that turns the lights off. The site is in Dutch and English, and every service has its own page, so people searching for ‘replace fuse box’ land straight on the right answer.",
      sections: ["Opening with a direct call button", "Six services, each with its own page", "About the company", "For homes and businesses, with service area", "Four-step process", "Quote request", "Knowledge base", "Frequently asked questions", "Dutch and English"],
    },
  },
];

export const clientByKey = (key: string) => CLIENTS.find((c) => c.key === key);
