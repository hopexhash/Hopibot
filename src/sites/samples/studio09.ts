import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Studio 09 template: a fictional creative marketing agency in Ghent. Everything
 * here is invented for the demonstration and labelled as such by the demo bar; it contains no
 * reviews, ratings, awards, client names, results presented as facts or named people. The work
 * shown is mood photography, described as what it shows.
 */

const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Studio 09 | Creatief marketingbureau in Gent",
    description: "Studio 09 is een creatief marketingbureau in Gent: merkidentiteit, campagnes, websites, content en social voor merken die willen opvallen.",
    lang: "nl",
    keywords: ["marketingbureau Gent", "creatief bureau", "branding", "campagnes", "webdesign", "contentcreatie", "social media"],
  },
  theme: { template: "corporate", design: "studio09", variation: 0, primary: "#2f3cff", accent: "#ff5c49", mode: "light", font: "Unbounded", radius: "round" },
  business: {
    name: "Studio 09",
    tagline: "Merken die je niet wegscrollt",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag – Vrijdag: 09:00 – 18:00", "Zaterdag: Gesloten", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1493612276216-ee3925520721", "Een hand houdt een gloeilamp omhoog tegen een lucht die verloopt van mintgroen naar koraalroze", 1600),
    img("about", "1558403194-611308249627", "Een team in gesprek op een bank en gele fauteuils in een lichte studio met memobriefjes aan de muur"),
    img("art:svc0", "1581291518857-4e27b48ff24e", "Een hand schetst wireframes met een potlood op papier", 600),
    img("art:svc1", "1561070791-2526d30994b5", "Kleurstalen en drukproeven in blauw, geel en rood op een bureau", 600),
    img("art:svc2", "1513364776144-60967b0f800f", "Een kwast trekt een brede streek oranje verf over wit papier", 600),
    img("art:svc3", "1609921212029-bb5a28e60960", "Ontwerpen van app-schermen op een groot beeldscherm", 600),
    img("art:svc4", "1502920917128-1aa500764cbd", "Een spiegelreflexcamera op een witte achtergrond", 600),
    img("art:svc5", "1618172193622-ae2d025f4032", "Een golvende 3D-vorm in groen, blauw en paars", 600),
    img("art:w1", "1604871000636-074fa5117945", "Vloeiende verf in elektrisch blauw en koraal op een zwarte ondergrond"),
    img("art:w2", "1567620905732-2d1ec7ab7445", "Stroop wordt over een stapel pannenkoeken gegoten, donker en warm uitgelicht"),
    img("art:w3", "1550684848-fac1c5b4e853", "Druppels olie op water in roze, geel en blauw"),
    img("art:w4", "1550745165-9bc0b252726f", "Oude computers en spelconsoles in roze en paars licht"),
    img("art:w5", "1541701494587-cb58502866ab", "Wolken van blauwe en oranje inkt in water"),
    img("art:w6", "1618005198919-d3d4b5a92ead", "Een glanzende bol in pastelkleuren boven zachte golven"),
    img("art:w7", "1550859492-d5da9d8e45f3", "Een abstract kleurverloop van roze via geel naar blauw"),
    img("show", "1572375992501-4b0892d50c69", "Een muur vol over elkaar geplakte stickers in zwart, wit en rood", 1920),
  ],
  hero: {
    eyebrow: "Creatief marketingbureau",
    headline: "Maak je merk *luider*",
    subheadline: "Studio 09 bedenkt merken, campagnes en websites die niet in het rijtje passen. Een klein team in Gent voor ondernemers die gezien willen worden — en daar een goed verhaal voor hebben.",
    primaryCta: { label: "Start een project", href: "#briefing" },
    secondaryCta: { label: "Bekijk het werk", href: "#werk" },
    image: "hero",
    layout: "split",
    note: "Vers uit Gent",
  },
  sections: [
    {
      type: "services",
      id: "diensten",
      title: "Wat we *maken*",
      intro: "Van het eerste idee tot de laatste post. Zet op je lijst wat je zoekt: we nemen het mee in je briefing, zodat we meteen weten waar we het over hebben.",
      items: [
        { title: "Strategie & concept", description: "Wie ben je, voor wie, en waarom zou iemand stoppen met scrollen? We zoeken het idee waar alles daarna op steunt.", icon: "spark", price: null, duration: "1–3 weken" },
        { title: "Merkidentiteit", description: "Naam, logo, kleur, typografie en een toon die blijft hangen — vastgelegd in een merkboek waar je team mee verder kan.", icon: "brush", price: "vanaf € 4.800", duration: "4–8 weken" },
        { title: "Campagnes", description: "Eén sterk idee, uitgewerkt voor affiche, online, radio of de etalage. Met een plan voor waar en wanneer het moet verschijnen.", icon: "bolt", price: "op aanvraag", duration: null },
        { title: "Web & digitaal", description: "Websites en landingspagina's die snel laden, goed vindbaar zijn en net zo uitgesproken zijn als je merk.", icon: "globe", price: "vanaf € 6.500", duration: "6–10 weken" },
        { title: "Content & fotografie", description: "Fotoshoots, korte video's en teksten voor je site en kanalen, gemaakt met één beeld van je merk voor ogen.", icon: "camera", price: "vanaf € 1.200", duration: "per shoot" },
        { title: "Social & motion", description: "Formats, animaties en een contentkalender, zodat je kanalen herkenbaar blijven zonder dat het elke week bedenkwerk is.", icon: "chat", price: "vanaf € 950", duration: "per maand" },
      ],
    },
    {
      type: "gallery",
      id: "werk",
      title: "Werk op de *muur*",
      images: ["art:w1", "art:w2", "art:w3", "art:w4", "art:w5", "art:w6", "art:w7"],
    },
    {
      type: "statement",
      id: "manifest",
      title: "Saai is het *duurste* dat een merk kan zijn. Wij maken liever iets waar mensen over praten — en dat ook nog werkt.",
      note: "Ons manifest",
    },
    {
      type: "about",
      id: "studio",
      title: "Klein team, *grote* ideeën",
      paragraphs: [
        "Studio 09 is een creatief marketingbureau aan de Gentse kant van de 09. We zijn bewust klein gebleven: je werkt rechtstreeks met de mensen die je merk ook echt maken.",
        "Strategen, ontwerpers, schrijvers en makers zitten bij ons aan dezelfde tafel. Zo wordt een idee niet doorgegeven, maar samen sterker gemaakt.",
        "We werken het liefst met ondernemers die iets te vertellen hebben en durven kiezen: lokale zaken, jonge merken en organisaties die toe zijn aan een frisse wind.",
      ],
      image: "about",
      highlights: ["Eén vast team van start tot lancering", "Strategie en ontwerp onder één dak", "Werken in het Nederlands en Engels", "Studio in het centrum van Gent"],
    },
    {
      type: "process",
      id: "aanpak",
      title: "Van briefing tot *boem*",
      intro: "Elk project volgt dezelfde vier stappen. Zo weet je altijd waar we staan en wanneer jij aan zet bent.",
      steps: [
        { title: "Briefing & kennismaking", description: "Je vertelt wat je wilt bereiken. Wij stellen de lastige vragen en sturen binnen een week een voorstel met planning en prijs." },
        { title: "Het grote idee", description: "In een workshop scherpen we samen de richting aan. Daarna werken we twee of drie concepten uit om uit te kiezen." },
        { title: "Maken & testen", description: "Het gekozen concept wordt merk, campagne of website. Je ziet tussentijds versies en geeft feedback op vaste momenten." },
        { title: "Lancering & daarna", description: "We zetten alles live, leveren de bestanden en het merkboek op en blijven bereikbaar voor wat erna komt." },
      ],
    },
    {
      type: "showcase",
      id: "sfeer",
      title: "Elke muur is een *canvas*",
      body: "In onze studio hangt alles aan de muur: schetsen, drukproeven en ideeën die het (nog) niet haalden. Kom gerust eens kijken.",
      image: "show",
      cta: { label: "Plan een bezoek", href: "#briefing" },
    },
    {
      type: "packages",
      id: "samenwerken",
      title: "Zo werken we *samen*",
      intro: "Drie manieren om te starten. Liever iets anders? Dan stellen we samen een voorstel op maat op.",
      items: [
        { name: "Sprint", price: "€ 3.900", unit: "eenmalig", description: "Twee weken om één vraag scherp te krijgen: een campagne-idee, een nieuwe naam of een eerste merkrichting.", features: ["Kick-off workshop", "Twee uitgewerkte concepten", "Presentatie en advies"], featured: false },
        { name: "Merk", price: "€ 12.500", unit: "vanaf", description: "Een complete merkidentiteit waarmee je jaren vooruit kan, van strategie tot merkboek.", features: ["Merkstrategie en positionering", "Logo, kleur en typografie", "Toon en kernboodschappen", "Merkboek en bestanden"], featured: true },
        { name: "Partner", price: null, unit: "", description: "Een vast team voor je campagnes, content en kanalen, met een maandelijks plan en budget.", features: ["Vast aanspreekpunt", "Maandelijkse planning", "Content en campagnes"], featured: false },
      ],
      note: "Alle prijzen zijn exclusief btw. Je ontvangt altijd eerst een voorstel op maat.",
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goede *vragen*",
      items: [
        { q: "Voor welke bedrijven werken jullie?", a: "Voor ondernemers en organisaties van klein tot middelgroot: lokale zaken, jonge merken, culturele organisaties en bedrijven die toe zijn aan een nieuw gezicht." },
        { q: "Wat kost een project?", a: "Dat hangt af van wat je nodig hebt. Bij de diensten en samenwerkingsvormen zie je richtprijzen; na de kennismaking ontvang je altijd een voorstel met een vaste prijs of een duidelijk budget." },
        { q: "Hoe lang duurt het voor we kunnen starten?", a: "Meestal kunnen we binnen twee tot vier weken beginnen. Heb je een vaste deadline, vermeld die dan in je briefing." },
        { q: "Werken jullie ook buiten Gent?", a: "Zeker. We werken voor klanten in heel Vlaanderen en Nederland. Kennismaken kan in de studio of online." },
        { q: "Kunnen jullie ook alleen het ontwerp doen?", a: "Ja. Heb je de strategie al rond, dan stappen we in waar je ons nodig hebt: ontwerp, website, content of een campagne." },
      ],
    },
    {
      type: "cta",
      id: "start",
      title: "Klaar om *op te vallen*?",
      body: "Vertel ons waar je merk naartoe wil. Binnen twee werkdagen hoor je van ons, met eerlijke vragen en een eerste idee van aanpak.",
      cta: { label: "Start een project", href: "#briefing" },
    },
    {
      type: "booking",
      id: "briefing",
      title: "Stuur je *briefing*",
      body: "Een paar zinnen is genoeg: wie je bent, wat je wilt bereiken en wanneer. Wij nemen binnen twee werkdagen contact op voor een kennismaking.",
      kind: "quote",
      options: ["Strategie & concept", "Merkidentiteit", "Campagnes", "Web & digitaal", "Content & fotografie", "Social & motion", "Weet ik nog niet"],
    },
  ],
  footer: { blurb: "Studio 09 — creatief marketingbureau in Gent voor merken die gezien willen worden." },
};
