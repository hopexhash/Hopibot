import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Solaris template: a fictional solar installer in Houten, near Utrecht.
 * Everything here is invented for the demonstration and labelled as such by the demo bar.
 * There are no reviews, ratings, certifications, named people or figures about yields, savings
 * or prices: the quote configurator only collects the visitor's own answers.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Zuiderlicht Energie | Zonnepanelen en thuisbatterijen in Houten",
    description: "Zonnepanelen, thuisbatterijen en laadpalen voor woningen en bedrijven in Houten en de regio Utrecht. Stel online uw offerteaanvraag samen.",
    lang: "nl",
    keywords: ["zonnepanelen Houten", "zonnepanelen Utrecht", "thuisbatterij", "laadpaal installeren", "omvormer vervangen", "zonnepanelen plat dak"],
  },
  theme: { template: "service", design: "solaris", variation: 0, primary: "#0b1f33", accent: "#2bb673", mode: "light", font: "Red Hat Display", radius: "soft" },
  business: {
    name: "Zuiderlicht Energie",
    tagline: "Zonnepanelen, thuisbatterijen en laadpalen in de regio Utrecht",
    phone: null,
    email: null,
    address: null,
    city: "Houten",
    mapsUrl: null,
    openingHours: ["Maandag – Vrijdag: 08:00 – 17:30", "Zaterdag: 09:00 – 13:00", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1624397640148-949b1732bb0a", "Een monteur tilt een zwart zonnepaneel op een pannendak onder een strakblauwe lucht", 1600),
    img("about", "1559302504-64aae6ca6b6d", "Handen in werkhandschoenen sluiten de bekabeling van een zonnepaneel aan"),
    img("art:about2", "1611365892117-00ac5ef43c90", "Rijen zonnepanelen op een groot dak onder een roze avondlucht"),
    img("art:svc0", "1655300256486-4ec7251bf84e", "Een schuin dakvlak vol zonnepanelen op een bakstenen gebouw tussen de bomen"),
    img("art:svc1", "1613665813446-82a78c468a1d", "Zonnepanelen in lange rijen op een plat bedrijfsdak bij zonsondergang"),
    img("art:svc2", "1621905251918-48416bd8575a", "Een monteur met veiligheidshelm werkt aan een meterkast"),
    img("art:svc3", "1593941707874-ef25b8b4a92b", "Een laadkabel in de laadpoort van een elektrische auto"),
    img("art:svc4", "1566093097221-ac2335b09e70", "Close-up van zonnepanelen met groene bomen op de achtergrond"),
    img("art:g1", "1595437193398-f24279553f4f", "Zonnepanelen op een dak met een kleine windturbine tegen de blauwe lucht"),
    img("art:g2", "1626793369994-a904d2462888", "Een los zonnepaneel rechtop op een dakterras"),
    img("art:g3", "1508514177221-188b1cf16e9d", "Een rij zonnepanelen onder een blauwe lucht met sluierwolken"),
    img("art:g4", "1625301840055-7c1b7198cfc0", "De blauwe cellen van een zonnepaneel van dichtbij"),
    img("art:g5", "1497440001374-f26997328c1b", "Twee schuin opgestelde zonnepanelen boven het gras"),
    img("art:g6", "1509391366360-2e959784a276", "Zonnepanelen in een veld onder stapelwolken"),
  ],
  hero: {
    eyebrow: "Zonnepanelen & thuisbatterijen · regio Utrecht",
    headline: "Uw dak, uw *eigen stroom*",
    subheadline: "Zuiderlicht ontwerpt, levert en installeert zonnepanelen, thuisbatterijen en laadpalen voor woningen en bedrijven. Eerlijk advies op basis van uw dak, en een vaste monteur van schouw tot oplevering.",
    primaryCta: { label: "Stel uw aanvraag samen", href: "#offerte" },
    secondaryCta: { label: "Zo werken we", href: "#werkwijze" },
    image: "hero",
    layout: "split",
    note: "Eerst een schouw, dan pas een prijs",
  },
  sections: [
    {
      type: "services",
      id: "diensten",
      title: "Alles voor *stroom van eigen dak*",
      intro: "Van het eerste paneel tot de laadpaal op de oprit. Kies een onderdeel voor uitleg, of neem het meteen mee in uw aanvraag.",
      items: [
        { title: "Zonnepanelen op schuin dak", description: "Panelen op pannen- en leien daken, met een legplan dat rekening houdt met schoorstenen, dakkapellen en schaduw van bomen of buren.", icon: "sun", price: null, duration: null },
        { title: "Zonnepanelen op plat dak", description: "Een zuid- of oost-westopstelling op een plat dak of bedrijfspand, met ballast in plaats van boringen, zodat de dakbedekking heel blijft.", icon: "home", price: null, duration: null },
        { title: "Thuisbatterij", description: "Overdag opgewekte stroom bewaren voor de avond. We bekijken eerst samen of een batterij in uw situatie zinvol is, en zeggen het eerlijk als dat niet zo is.", icon: "bolt", price: null, duration: null },
        { title: "Laadpaal", description: "Uw auto laden met stroom van uw eigen dak, netjes aangesloten op een eigen groep in de meterkast en ingesteld op uw panelen.", icon: "car", price: null, duration: null },
        { title: "Omvormer en onderhoud", description: "Een storing, een omvormer die aan vervanging toe is of panelen die een controle nodig hebben: we komen kijken, vervangen en reinigen.", icon: "tool", price: null, duration: null },
      ],
    },
    {
      type: "process",
      id: "werkwijze",
      title: "Van eerste vraag tot *eerste zonnestroom*",
      intro: "Vijf stappen, één vaste monteur. U weet bij elke stap wat er gebeurt en wat de volgende is.",
      steps: [
        { title: "Uw aanvraag", description: "U vertelt online over uw dak, uw huishouden en uw wensen. Dat kost een paar minuten." },
        { title: "Schouw aan huis", description: "We komen langs, meten het dak in, kijken in de meterkast en luisteren naar wat u wilt." },
        { title: "Legplan en offerte", description: "U krijgt een legplan van uw eigen dak en een offerte met alle onderdelen op een rij." },
        { title: "Installatie", description: "Onze monteurs plaatsen de panelen en sluiten alles aan. Na afloop is het dak en de zolder netjes." },
        { title: "Oplevering", description: "We lopen de installatie samen door en zetten de app op uw telefoon, zodat u alles zelf kunt volgen." },
      ],
    },
    {
      type: "about",
      id: "over-ons",
      title: "Een vaste monteur, *van schouw tot oplevering*",
      paragraphs: [
        "Zuiderlicht begon met een eenvoudig idee: wie op uw dak komt kijken, komt ook de panelen leggen. Geen wisselende ploegen, maar één aanspreekpunt dat uw dak en uw wensen kent.",
        "We werken vanuit Houten voor woningen en bedrijven in de regio Utrecht. Elk legplan maken we voor het dak waar het om gaat, en in elke offerte staat wat u krijgt, zonder kleine lettertjes.",
        "Twijfelt u nog of zonnepanelen of een batterij bij u passen? Dan zeggen we dat liever eerlijk tijdens de schouw dan achteraf.",
      ],
      image: "about",
      highlights: ["Eigen monteurs", "Schouw aan huis", "Legplan van uw dak", "Uitleg bij oplevering"],
    },
    {
      type: "statement",
      id: "visie",
      title: "Het mooiste dak is een dak dat *zelf stroom maakt*, en een installateur die eerst komt kijken.",
      note: "Waar we voor staan",
    },
    {
      type: "gallery",
      id: "impressie",
      title: "Waar de zon *aan het werk* is",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "features",
      id: "waarom",
      title: "Wat u van ons *mag verwachten*",
      intro: "Geen beloftes over opbrengsten die we niet kunnen waarmaken. Wel een duidelijke werkwijze.",
      items: [
        { title: "Advies op basis van uw dak", description: "We rekenen pas iets voor u uit als we uw dak, uw meterkast en uw verbruik kennen.", icon: "ruler" },
        { title: "Eén aanspreekpunt", description: "Dezelfde monteur doet de schouw en de installatie. U belt nooit met een callcenter.", icon: "user" },
        { title: "Netjes werken", description: "We beschermen vloer en zolder, nemen ons afval mee en laten het dak achter zoals we het aantroffen.", icon: "shield" },
        { title: "Uitleg na afloop", description: "Bij de oplevering lopen we alles met u door, tot de app op uw telefoon aan toe.", icon: "chat" },
      ],
    },
    {
      type: "booking",
      id: "offerte",
      title: "Stel uw *aanvraag* samen",
      body: "Beantwoord een paar vragen over uw dak en uw wensen. Wij nemen contact op voor een schouw aan huis; pas daarna maken we een offerte.",
      kind: "quote",
      options: ["Zonnepanelen op schuin dak", "Zonnepanelen op plat dak", "Thuisbatterij", "Laadpaal", "Omvormer en onderhoud"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Vragen die we *vaak* krijgen",
      items: [
        { q: "Is mijn dak geschikt voor zonnepanelen?", a: "Dat hangt af van de ligging, de hellingshoek, schaduw en de staat van het dak. Tijdens de schouw bekijken we het samen en zeggen we eerlijk wat er kan." },
        { q: "Mijn dak ligt op het oosten en westen. Heeft het dan zin?", a: "Vaak wel. Een oost-westopstelling werkt anders dan een zuiddak. We bespreken bij de schouw wat dat voor uw situatie betekent." },
        { q: "Heb ik een thuisbatterij nodig?", a: "Niet altijd. Of een batterij zinvol is, hangt af van uw verbruik en uw wensen. We adviseren alleen een batterij als die in uw situatie past." },
        { q: "Hoe lang duurt de installatie?", a: "Dat hangt af van het aantal panelen en het soort dak. Bij de offerte hoort u hoeveel tijd we nodig hebben en wanneer we kunnen komen." },
        { q: "Moet ik thuis zijn tijdens de installatie?", a: "Bij de start en de oplevering graag wel, omdat we dan in de meterkast werken en alles met u doorlopen. Tussendoor hoeft het niet." },
      ],
    },
    {
      type: "cta",
      id: "start",
      title: "Benieuwd wat er op *uw dak* past?",
      body: "Stel in een paar minuten uw aanvraag samen. We nemen contact op om een schouw aan huis te plannen.",
      cta: { label: "Stel uw aanvraag samen", href: "#offerte" },
    },
    {
      type: "contact",
      id: "contact",
      title: "Liever eerst *even praten*?",
      body: "Stel uw vraag via het aanvraagformulier, dan bellen we u terug op een moment dat u uitkomt. Ons werkgebied is Houten en de regio Utrecht.",
      showForm: false,
      showMap: false,
    },
  ],
  footer: {
    blurb: "Zonnepanelen, thuisbatterijen en laadpalen voor woningen en bedrijven in Houten en de regio Utrecht. Eén vaste monteur, van schouw tot oplevering.",
  },
};
