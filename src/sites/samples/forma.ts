import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Forma template: a fictional construction and renovation company in Gent
 * (Belgium). Everything here is invented for the demonstration and labelled as such by the demo
 * bar: no reviews, ratings, certifications, years in business or named people. The before and
 * after pictures are stock photographs and are captioned as impressions.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Maes Bouw & Renovatie | Verbouwen en renoveren in Gent",
    description: "Totaalrenovatie, aanbouw, keukens, badkamers en dakwerken in Gent en omgeving. Eén ploeg van afbraak tot oplevering, met een vaste prijs vooraf.",
    lang: "nl",
    keywords: ["renovatie Gent", "verbouwing", "aannemer Gent", "aanbouw", "badkamerrenovatie", "dakwerken", "totaalrenovatie"],
  },
  theme: { template: "construction", design: "forma", variation: 0, primary: "#0e0e0e", accent: "#ff5a1f", mode: "light", font: "Oswald", radius: "sharp" },
  business: {
    name: "Maes Bouw & Renovatie",
    tagline: "Verbouwen met een vaste ploeg en een vaste prijs",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag – Vrijdag: 07:30 – 17:00", "Zaterdag: Op afspraak", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1504307651254-35680f356dfd", "Bouwvakkers in oranje hesjes werken op een betonvloer vol wapeningsstaal, van bovenaf gezien", 1920),
    img("about", "1505798577917-a65157d3320a", "Twee timmermannen zagen en meten planken op maat in een lichte ruimte tijdens een verbouwing", 1600),
    img("art:about2", "1595844730298-b960ff98fee0", "Een vakman met een gereedschapsgordel en rolmaat tegen een blauwe lucht"),
    img("art:svc0", "1600210491892-03d54c0aaf87", "Gerenoveerde woonkamer met hoge boogramen, houten balken en een open haard"),
    img("art:svc1", "1600566753190-17f0baa2a6c3", "Woning met een nieuwe aanbouw in hout en zwart metaal"),
    img("art:svc2", "1556912172-45b7abe8b7e1", "Keuken met wit tegelwerk, een eiland met houten front en barkrukken"),
    img("art:svc3", "1600566752355-35792bedcfea", "Donkere badkamer met vrijstaand bad, inloopdouche en een raam onder het plafond"),
    img("art:svc4", "1632759145351-1d592919f522", "Dakdekker staat op het dak van een bakstenen woning naast een ladder"),
    img("art:svc5", "1541888946425-d81bb19240f5", "Bouwploeg in hesjes op een gestorte fundering met wapening"),
    img("art:ba1", "1517581177682-a085bb7ffb15", "Interieur tijdens de afbraak: opengebroken muren en zichtbare balken"),
    img("art:ba2", "1600566753086-00f18fb6b3ea", "Lichte woonkamer met open houten trap, grote ramen en een grijze bank"),
    img("art:ba3", "1503387762-592deb58ef4e", "Een hand tekent een bouwplan op een groot vel papier"),
    img("art:ba4", "1600047509807-ba8f99d2cdde", "Moderne woning met witte gevel, houten bekleding en een aangelegde tuin"),
    img("art:g1", "1600585154340-be6161a56a0c", "Moderne woning met zwarte gevelbekleding en verlichte ramen in de avond"),
    img("art:g2", "1600607686527-6fb886090705", "Strakke keuken met eiland, houten kasten en hanglampen"),
    img("art:g3", "1620626011761-996317b8d101", "Lichte badkamer met vrijstaand bad en een wastafel op een maatmeubel"),
    img("art:g4", "1600573472550-8090b5e0745e", "Zwevende trap achter een glazen gevel met zicht op de tuin"),
    img("art:g5", "1616627561839-074385245ff6", "Slaapkamer met een grijze kalkwand, eiken bed en roestbruin linnen"),
    img("art:g6", "1484154218962-a197022b5858", "Witte keuken met zwarte hanglampen en een donkere houten vloer"),
    img("art:show", "1600585154084-4e5fe7c39198", "Open leefruimte met lange eettafel, lage bank en een glazen pui naar het terras"),
  ],
  hero: {
    eyebrow: "Bouw & renovatie in Gent",
    headline: "Wij bouwen het *op maat*",
    subheadline: "Totaalrenovatie, aanbouw, keukens, badkamers en daken. Eén vaste ploeg van afbraak tot oplevering, één aanspreekpunt en een vaste prijs voor we beginnen.",
    primaryCta: { label: "Vraag een offerte", href: "#offerte" },
    secondaryCta: { label: "Bekijk projecten", href: "#projecten" },
    image: "hero",
    layout: "fullbleed",
  },
  sections: [
    {
      type: "services",
      id: "diensten",
      title: "Wat we *bouwen*",
      intro: "Van één badkamer tot een hele woning: we nemen het werk van alle vakken op ons en plannen ze na elkaar in. U hoeft niemand anders te bellen.",
      items: [
        { title: "Totaalrenovatie", description: "Afbraak, stabiliteit, technieken en afwerking in één planning. We renoveren woningen bewoond of onbewoond.", icon: "home", duration: "8 – 16 weken" },
        { title: "Aanbouw & uitbouw", description: "Een leefkeuken naar de tuin of een extra slaapkamer: met vergunningsdossier, fundering en ruwbouw.", icon: "ruler", duration: "10 – 14 weken" },
        { title: "Keukens", description: "Ontwerp, leidingwerk en plaatsing. We werken met uw keukenleverancier of tekenen de keuken zelf.", icon: "utensils", duration: "2 – 4 weken" },
        { title: "Badkamers", description: "Inloopdouches, vrijstaande baden en tegelwerk tot in de hoeken. Compleet, inclusief sanitair en verluchting.", icon: "drop", duration: "3 – 5 weken" },
        { title: "Daken & isolatie", description: "Hellende en platte daken vernieuwen, isoleren en waterdicht afwerken, met dakramen waar u licht wilt.", icon: "shield", duration: "1 – 3 weken" },
        { title: "Ruwbouw", description: "Funderingen, metselwerk en draagvloeren voor nieuwbouw en grote verbouwingen.", icon: "tool" },
      ],
    },
    {
      type: "about",
      id: "over-ons",
      title: "Eén ploeg, van *afbraak tot oplevering*",
      paragraphs: [
        "Maes Bouw & Renovatie is een bouwbedrijf uit Gent. We renoveren en verbouwen woningen in de stad en de randgemeenten, met een vaste ploeg die het werk van begin tot einde kent.",
        "Dat betekent: geen wisselende onderaannemers die elkaars werk niet kennen, maar vakmensen die samen plannen. De metser weet wanneer de elektricien komt, en u weet het ook.",
        "Voor we beginnen, komen we meten. Daarna krijgt u een offerte per post, zodat u precies ziet wat er gebeurt en wat het kost.",
      ],
      image: "about",
      highlights: ["Vaste prijs per post", "Eén aanspreekpunt", "Werf netjes elke avond", "Planning per week op papier"],
    },
    {
      type: "beforeafter",
      id: "voor-en-na",
      title: "Voor & *na*",
      intro: "Sleep de lijn over de foto en zie hoe een ruimte verandert. Sfeerbeelden ter illustratie van ons type werk.",
      pairs: [
        { before: "art:ba1", after: "art:ba2", caption: "Woning — van afbraak tot leefruimte" },
        { before: "art:ba3", after: "art:ba4", caption: "Nieuwbouw — van tekening tot gevel" },
      ],
    },
    {
      type: "statement",
      id: "belofte",
      title: "Wat we vooraf *afspreken*, staat op papier. Wat op papier staat, bouwen we.",
      note: "Onze werkwijze in één zin",
    },
    {
      type: "gallery",
      id: "projecten",
      title: "Projecten in *beeld*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "process",
      id: "werkwijze",
      title: "Van eerste meting tot *sleutel*",
      intro: "Vier stappen, elk met een duidelijke afspraak. U weet altijd wat er deze week gebeurt.",
      steps: [
        { title: "Opmeting", description: "We komen langs, meten op en luisteren naar wat u wilt. Ook de technische staat van de woning nemen we mee." },
        { title: "Offerte per post", description: "U krijgt een heldere offerte, opgesplitst per onderdeel, met materialen en een voorlopige planning." },
        { title: "Uitvoering", description: "Eén ploeg, één werfleider. Elke vrijdag hoort u wat er gedaan is en wat er volgende week volgt." },
        { title: "Oplevering", description: "We lopen samen alles na, werken de puntjes af en geven u de sleutel van een afgewerkte ruimte." },
      ],
    },
    {
      type: "features",
      id: "afspraken",
      title: "Zo houden we het *strak*",
      intro: "Geen beloftes die we niet kunnen nakomen, wel vaste afspraken op elke werf.",
      items: [
        { title: "Vaste prijs per post", description: "Wat in de offerte staat, betaalt u. Meerwerk bespreken we altijd eerst, op papier.", icon: "check" },
        { title: "Eén aanspreekpunt", description: "Een werfleider die uw project kent en die u rechtstreeks kunt bellen.", icon: "user" },
        { title: "Weekplanning", description: "Elke vrijdag een korte update: wat er gedaan is en wie er volgende week komt.", icon: "calendar" },
        { title: "Propere werf", description: "We ruimen elke avond op en beschermen vloeren en trappen die blijven.", icon: "home" },
        { title: "Eigen ploeg", description: "Metsers, timmermannen en tegelzetters die al jaren samenwerken.", icon: "tool" },
        { title: "Advies dat klopt", description: "We zeggen het ook als iets niet nodig is, of als het goedkoper kan.", icon: "chat" },
      ],
    },
    {
      type: "showcase",
      id: "leefruimte",
      title: "Ruimte die *klopt*",
      body: "Een open leefruimte met een glazen pui naar het terras: zo ziet een verbouwing eruit als alles op maat is gemaakt.",
      image: "art:show",
      cta: { label: "Bespreek uw project", href: "#offerte" },
    },
    {
      type: "faq",
      id: "vragen",
      title: "Vragen voor de *eerste steen*",
      items: [
        { q: "Komen jullie vrijblijvend opmeten?", a: "Ja. We komen langs, meten op en bespreken uw plannen. Pas daarna maken we een offerte, en u beslist zelf of u verder gaat." },
        { q: "Hebben we een architect nodig?", a: "Voor een aanbouw of werken aan de draagstructuur meestal wel. We werken met architecten uit de regio en denken mee over het dossier." },
        { q: "Kunnen we in huis blijven wonen tijdens de werken?", a: "Vaak wel. We plannen de werken dan per zone en zorgen dat keuken of badkamer zo kort mogelijk buiten gebruik is." },
        { q: "Hoe gaan jullie om met meerwerk?", a: "Meerwerk bespreken we altijd vooraf en zetten we op papier, met de prijs erbij. Zonder uw akkoord beginnen we er niet aan." },
        { q: "In welke regio werken jullie?", a: "In Gent en de gemeenten eromheen. Voor grotere projecten bespreken we graag wat mogelijk is." },
      ],
    },
    {
      type: "hours",
      id: "kantoor",
      title: "Kantoor & *werf*",
      note: "Op de werf beginnen we vroeg. Op kantoor zijn we bereikbaar tijdens de werkuren; een opmeting op zaterdag kan op afspraak.",
    },
    {
      type: "booking",
      id: "offerte",
      title: "Vraag uw *offerte* aan",
      body: "Kies wat u wilt laten doen, hoe groot het werk is en wanneer u wilt beginnen. Wij nemen contact op om een opmeting in te plannen.",
      kind: "quote",
      options: ["Totaalrenovatie", "Aanbouw of uitbouw", "Keuken", "Badkamer", "Dak of isolatie", "Ruwbouw"],
    },
  ],
  footer: { blurb: "Maes Bouw & Renovatie — renovatie, aanbouw, keukens, badkamers en daken in Gent en omgeving." },
};
