import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Haven template: a fictional estate agency in Haarlem. Everything here is
 * invented for the demonstration and labelled as such by the demo bar: the homes, their prices
 * and their features are examples, and there are no reviews, sales figures or named people.
 * Listing photographs are named after their place in the listings: art:menu<category>-<item>.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Ter Weide Makelaars | Bijzondere woningen in Haarlem en Kennemerland",
    description: "Ter Weide Makelaars verkoopt en zoekt bijzondere woningen in Haarlem en Kennemerland: grachtenpanden, villa's aan de duinrand en appartementen met karakter.",
    lang: "nl",
    keywords: ["makelaar Haarlem", "woning verkopen Haarlem", "aankoopmakelaar Kennemerland", "villa kopen", "grachtenpand", "waardebepaling"],
  },
  theme: { template: "realestate", design: "haven", variation: 0, primary: "#18201d", accent: "#b08d57", mode: "light", font: "Libre Caslon Display", radius: "sharp" },
  business: {
    name: "Ter Weide Makelaars",
    tagline: "Bijzondere woningen in Haarlem en Kennemerland",
    phone: null,
    email: null,
    address: null,
    city: "Haarlem",
    mapsUrl: null,
    openingHours: ["Maandag – Vrijdag: 09:00 – 17:30", "Zaterdag: 10:00 – 14:00", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1600210491892-03d54c0aaf87", "Lichte woonkamer met hoge boogramen, houten balken en een open haard", 1600),
    img("art:menu0-0", "1459679749680-18eb1eb37418", "Rij historische koopmanshuizen die weerspiegelen in het water"),
    img("art:menu0-1", "1576924542622-772281b13aa8", "Grachtenpanden met trapgevels en woonboten aan de kade"),
    img("art:menu0-2", "1493809842364-78817add7ffb", "Lichte kamer met een visgraatvloer, een blauwe bank en hoge ramen"),
    img("art:menu1-0", "1580587771525-78b9dba3b914", "Moderne witte villa met grote glazen puien en een zwembad in de tuin"),
    img("art:menu1-1", "1600566753190-17f0baa2a6c3", "Architectenwoning met een gevel van hout en zwart staal aan een grindpad"),
    img("art:menu1-2", "1449844908441-8829872d2607", "Houten landhuis met een leien dak tussen hoge bomen in het ochtendlicht"),
    img("art:menu2-0", "1600607687939-ce8a6c25118c", "Open woonkamer met een lichte hoekbank, een houten wand en een glazen pui"),
    img("art:menu2-1", "1600585154084-4e5fe7c39198", "Open ruimte met een lange eettafel, een lage bank en een glazen pui naar het terras"),
    img("art:menu2-2", "1600210492493-0946911123ea", "Woonkamer met een houten plafond, een cognac bank en een glazen gevel naar het groen"),
    img("about", "1600607687920-4e2a09cf159d", "Eetkamer met een lange tafel naast een open trap van glas en hout"),
    img("art:about2", "1600585152220-90363fe7e115", "Keuken met een wit kookeiland, houten krukken en hanglampen"),
    img("art:svc0", "1600047509807-ba8f99d2cdde", "Moderne woning met een gevel van wit stucwerk en rood hout"),
    img("art:svc1", "1600566753086-00f18fb6b3ea", "Woonkamer met een open trap en een hond op het vloerkleed"),
    img("art:svc2", "1613977257363-707ba9348227", "Witte villa met een overdekt terras en een zwembad"),
    img("art:g1", "1600566753051-f0b89df2dd90", "Slaapkamer met houten wand en kamerhoge ramen in de ochtendzon"),
    img("art:g2", "1600607688066-890987f18a86", "Badkamer met marmeren wanden, houten meubel en glazen pui"),
    img("art:g3", "1604014237800-1c9102c219da", "Woonkamer die met schuifpuien overloopt in een overdekt terras"),
    img("art:g4", "1556912172-45b7abe8b7e1", "Keuken met houten fronten, een marmeren blad en barkrukken"),
    img("art:g5", "1618221195710-dd6b41faaea6", "Ruime woonkamer met een lage bank, oranje poefs en een glazen gevel"),
  ],
  hero: {
    eyebrow: "Makelaardij in Haarlem & Kennemerland",
    headline: "Huizen met een *verhaal*, met zorg verkocht",
    subheadline: "Van koopmanshuis aan het water tot villa aan de duinrand: wij verkopen en zoeken woningen met karakter, en nemen de tijd om ze goed te leren kennen.",
    primaryCta: { label: "Plan een bezichtiging", href: "#bezichtiging" },
    secondaryCta: { label: "Bekijk het aanbod", href: "#aanbod" },
    image: "hero",
    layout: "split",
    note: "Bezichtigen kan ook op zaterdag",
  },
  sections: [
    {
      type: "menu",
      id: "aanbod",
      title: "Uitgelicht *aanbod*",
      intro: "Een kleine selectie woningen die we met plezier laten zien. Kies een gebied of prijsklasse en open een woning voor alle kenmerken.",
      categories: [
        {
          name: "Binnenstad",
          items: [
            { name: "Koopmanshuis aan het water", description: "Statig pand over vier verdiepingen met de originele trap, hoge plafonds en een diepe stadstuin die tot aan het water loopt.", price: "€ 2.150.000 k.k.", tags: ["6 kamers", "245 m²", "Tuin aan het water"] },
            { name: "Trapgevelpand met dakterras", description: "Smal en hoog, met een opgeknapte gevel, een open keuken op de bel-etage en een dakterras met zicht over de daken.", price: "€ 1.275.000 k.k.", tags: ["5 kamers", "168 m²", "Dakterras"] },
            { name: "Bel-etage met visgraatvloer", description: "Licht appartement op de bel-etage met ramen tot het plafond, een eiken visgraatvloer en een eigen voordeur.", price: "€ 685.000 k.k.", tags: ["3 kamers", "96 m²", "Eigen opgang"] },
          ],
        },
        {
          name: "Villa's & landhuizen",
          items: [
            { name: "Villa aan de duinrand", description: "Wit, open en vol licht: een villa met glazen puien rondom, een zwembad in de tuin en de duinen op loopafstand.", price: "€ 3.450.000 k.k.", tags: ["7 kamers", "320 m²", "Zwembad"] },
            { name: "Architectenwoning met patio", description: "Een woning van hout en zwart staal rond een beschutte patio, met een werkkamer aan de tuin en een carport.", price: "€ 1.890.000 k.k.", tags: ["5 kamers", "210 m²", "Patio"] },
            { name: "Landhuis tussen de bomen", description: "Houten landhuis met een leien dak op een ruim, bosrijk perceel, met een veranda en een vrijstaande schuur.", price: "€ 1.395.000 k.k.", tags: ["6 kamers", "190 m²", "Bosperceel"] },
          ],
        },
        {
          name: "Appartementen",
          items: [
            { name: "Penthouse met loggia", description: "Bovenste verdieping met een woonkamer over de volle breedte, een houten wand en een loggia op het zuiden.", price: "€ 1.150.000 k.k.", tags: ["4 kamers", "142 m²", "Loggia op zuid"] },
            { name: "Tuinappartement met glazen pui", description: "Gelijkvloers wonen met een lange eettafel aan de pui en een terras dat overloopt in de gemeenschappelijke tuin.", price: "€ 745.000 k.k.", tags: ["3 kamers", "118 m²", "Terras"] },
            { name: "Parkappartement met vide", description: "Een houten plafond, een vide boven de zithoek en een glazen gevel met uitzicht op het groen van het park.", price: "€ 895.000 k.k.", tags: ["4 kamers", "131 m²", "Parkzicht"] },
          ],
        },
      ],
      note: "Voorbeeldaanbod — dit is een ontwerpconcept. Woningen, prijzen en kenmerken zijn ter illustratie.",
    },
    {
      type: "statement",
      id: "visie",
      title: "Een huis verkoop je niet met een folder, maar met *aandacht voor elke kamer*.",
      note: "Onze overtuiging",
    },
    {
      type: "about",
      id: "kantoor",
      title: "Een klein kantoor, *met tijd* voor elk huis",
      paragraphs: [
        "Ter Weide Makelaars is een klein kantoor in Haarlem. We nemen bewust een beperkt aantal woningen aan, zodat we elk huis tot in de details leren kennen.",
        "We fotograferen bij het juiste licht, schrijven de teksten zelf en leiden elke bezichtiging persoonlijk. Zo ziet een koper niet alleen de vierkante meters, maar ook hoe het is om er te wonen.",
        "Zoekt u juist een woning? Dan gaan we als aankoopmakelaar met u mee: van de eerste bezichtiging tot de sleutel in uw hand.",
      ],
      image: "about",
      highlights: ["Persoonlijke begeleiding", "Eigen fotografie en teksten", "Bezichtigingen op afspraak", "Haarlem en Kennemerland"],
    },
    {
      type: "services",
      id: "diensten",
      title: "Wat wij *voor u* doen",
      intro: "Drie diensten, met één vaste makelaar van het eerste gesprek tot de overdracht bij de notaris.",
      items: [
        { title: "Verkoop", description: "Van waardebepaling en presentatie tot onderhandeling en overdracht. U houdt één vast aanspreekpunt en weet altijd waar u staat.", icon: "home" },
        { title: "Aankoop", description: "We zoeken mee, bezichtigen met u, beoordelen de bouwkundige staat en onderhandelen over prijs en voorwaarden.", icon: "key" },
        { title: "Waardebepaling", description: "Een onderbouwde inschatting van de waarde van uw woning, gebaseerd op recente verkopen in de buurt en een bezoek aan huis.", icon: "chart" },
      ],
    },
    {
      type: "process",
      id: "werkwijze",
      title: "Zo verkopen *wij uw huis*",
      intro: "Vier stappen, in uw tempo. U weet vooraf wat er gebeurt en wanneer.",
      steps: [
        { title: "Kennismaking aan huis", description: "We lopen samen door de woning, luisteren naar uw plannen en bespreken de waarde en de beste aanpak." },
        { title: "Presentatie", description: "Fotografie bij het juiste licht, een plattegrond en een tekst die vertelt hoe het is om er te wonen." },
        { title: "Bezichtigingen", description: "We leiden elke bezichtiging zelf en laten u na afloop weten wat kopers zagen en vroegen." },
        { title: "Onderhandeling en overdracht", description: "We onderhandelen namens u en begeleiden alles tot de sleuteloverdracht bij de notaris." },
      ],
    },
    {
      type: "gallery",
      id: "interieurs",
      title: "Binnen *gekeken*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Veelgestelde *vragen*",
      items: [
        { q: "Hoe maak ik een afspraak voor een bezichtiging?", a: "Open een woning in het aanbod en kies ‘Plan een bezichtiging’, of vul het formulier onderaan de pagina in. We nemen contact op om een moment af te spreken." },
        { q: "Wat kost een waardebepaling?", a: "Dat hangt af van het doel: voor een verkoopgesprek of voor de bank. Neem contact op, dan ontvangt u vooraf een duidelijke prijs." },
        { q: "Begeleiden jullie ook bij de aankoop van een woning?", a: "Ja. Als aankoopmakelaar zoeken we mee, bezichtigen we samen en onderhandelen we namens u." },
        { q: "In welke regio zijn jullie actief?", a: "We werken in Haarlem en de omliggende plaatsen in Kennemerland, van de binnenstad tot aan de duinrand." },
        { q: "Kan ik ook buiten kantoortijden bezichtigen?", a: "Op zaterdag zijn we op kantoor en bezichtigingen in de avond zijn in overleg mogelijk." },
      ],
    },
    {
      type: "booking",
      id: "bezichtiging",
      title: "Plan een *bezichtiging*",
      body: "Laat weten welke woning u wilt zien of waarmee we u kunnen helpen. We nemen contact op om een moment af te spreken dat u past.",
      kind: "appointment",
      options: ["Bezichtiging", "Waardebepaling", "Aankoopbegeleiding", "Kennismaking"],
    },
    {
      type: "hours",
      id: "bezoek",
      title: "Op kantoor of *bij u thuis*",
      note: "Een gesprek kan op ons kantoor in Haarlem, maar net zo goed aan uw eigen keukentafel. Bezichtigingen in de avond zijn in overleg mogelijk.",
    },
  ],
  footer: { blurb: "Ter Weide Makelaars — verkoop, aankoop en waardebepaling van bijzondere woningen in Haarlem en Kennemerland." },
};
