import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Noiré template: a fictional fashion boutique in Antwerpen. Everything here
 * is invented for the demonstration and labelled as such by the demo bar; it contains no reviews,
 * ratings, awards, brand names, numbers presented as facts or named people.
 */

const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Maison Weyts | Modeboetiek in Antwerpen",
    description: "Maison Weyts is een modeboetiek in Antwerpen: een kleine, scherpe selectie dames- en herenmode, mantels, maatwerk en persoonlijke styling op afspraak.",
    lang: "nl",
    keywords: ["modeboetiek Antwerpen", "damesmode", "herenmode", "personal styling", "mantels", "conceptstore Antwerpen"],
  },
  theme: { template: "service", design: "noire", variation: 0, primary: "#0b0b0b", accent: "#0b0b0b", mode: "light", font: "Bodoni Moda", radius: "sharp" },
  business: {
    name: "Maison Weyts",
    tagline: "Minder kopen, beter kiezen, langer dragen",
    phone: null,
    email: null,
    address: null,
    city: "Antwerpen",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 10:30 – 18:30", "Zaterdag: 10:00 – 18:00", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1574015974293-817f0ebebb74", "Zwart-witportret van een vrouw in een zwarte blouse, haar waait voor haar gezicht", 1920),
    // Not named by any section: the second photograph of the cover and the catalogue's campaign picture.
    img("art:cover", "1550639525-c97d455acf70", "Vrouw in een zwarte coltrui met een geruite zwarte rok tegen een grijze wand"),
    img("art:campaign", "1554412933-514a83d2f3c8", "Vrouw met een breedgerande zwarte hoed en een zwarte mantel met ruches"),
    img("about", "1490481651871-ab68de25d43d", "Lichte blouses en jurken aan een eenvoudige kledingstang tegen een witte muur"),
    img("art:svc0", "1608234808654-2a8875faa7fd", "Vrouw in een grijs geruite blazer over een wit overhemd"),
    img("art:svc1", "1571513722275-4b41940f54b8", "Vrouw in een ivoorwit pak met een rode bloem op de revers"),
    img("art:svc2", "1551488831-00ddcb6c6bd3", "Jassen en een hoed aan een zwarte kledingstang"),
    img("art:g1", "1584273143981-41c073dfe8f8", "Vrouw in een donker mantelpak op straat tussen geparkeerde auto's"),
    img("art:g2", "1526413232644-8a40f03cc03b", "Vrouw in een wit overhemd in hard zonlicht met scherpe schaduwen"),
    img("art:g3", "1524504388940-b1c1722653e1", "Portret van een vrouw in een doorschijnende zwarte blouse tegen een donkere achtergrond"),
    img("art:g4", "1618244972963-dbee1a7edc95", "Vrouw in een camelkleurige jas voor een donkere gevel met klimop"),
    img("art:g5", "1605980776566-0486c3ac7617", "Portret van een man in een zwarte coltrui tegen een donkere achtergrond"),
    img("art:g6", "1544441893-675973e31985", "Opgevouwen broek, zwart T-shirt en witte sneakers op een donkere ondergrond"),
    img("show", "1519748771451-a94c596fad67", "Handen met een glas en een modetijdschrift, een zwarte pump op de voorgrond", 1920),
  ],
  hero: {
    eyebrow: "Dames- en herenmode",
    headline: "Stil, scherp en *gemaakt* om te blijven",
    subheadline: "Maison Weyts is een kleine modeboetiek in Antwerpen. Een strakke selectie mantels, maatwerk en basisstukken in zwart, wit en alles daartussen — met tijd voor wie wil passen.",
    primaryCta: { label: "Plan een privé-afspraak", href: "#afspraak" },
    secondaryCta: { label: "Bekijk de collectie", href: "#collectie" },
    image: "hero",
    layout: "fullbleed",
    note: "Herfst — winter",
  },
  sections: [
    {
      type: "menu",
      id: "collectie",
      title: "De *collectie*",
      intro: "Een selectie die we klein houden, zodat elk stuk zijn plaats verdient. Open een stuk voor de details; in de winkel tonen we graag wat er in uw maat is.",
      categories: [
        {
          name: "Mantels",
          items: [
            { name: "Lange mantel in dubbelgezichtswol", description: "Ongevoerd, met verlaagde schouder en een sjaalkraag die u open of gesloten draagt.", price: "€ 690", tags: ["Wol", "Zwart"] },
            { name: "Trenchcoat in gewaxt katoen", description: "Klassieke snit met een losse ceintuur en een kraag die opstaat in de wind.", price: "€ 545", tags: ["Katoen", "Zand"] },
            { name: "Korte caban in melton", description: "Dubbele knoopsluiting, recht gesneden en net over de heup.", price: "€ 480", tags: ["Wol", "Marine"] },
            { name: "Cape met wollen voering", description: "Wijd en zonder mouwen, met verborgen armsplitten en één hoornen knoop.", price: "€ 560", tags: ["Wol", "Antraciet"] },
          ],
        },
        {
          name: "Prêt-à-porter",
          items: [
            { name: "Blazer met piekrevers", description: "Getailleerd, halfgevoerd en gemaakt om op een jeans net zo goed te staan als op een pantalon.", price: "€ 395", tags: ["Wol", "Grijs"] },
            { name: "Wijde pantalon met plooien", description: "Hoge taille, twee bandplooien en een lange, vallende pijp.", price: "€ 245", tags: ["Wol", "Zwart"] },
            { name: "Overhemd in zware popeline", description: "Een tikje oversized, met een verborgen knoopsluiting en een lange achterpand.", price: "€ 165", tags: ["Katoen", "Wit"] },
            { name: "Coltrui in fijne merino", description: "Dun genoeg voor onder een blazer, warm genoeg om alleen te dragen.", price: "€ 155", tags: ["Merino", "Zwart"] },
            { name: "Slipdress in zijde", description: "Schuin geknipt, met dunne bandjes en een lengte tot over de knie.", price: "€ 320", tags: ["Zijde", "Inkt"] },
          ],
        },
        {
          name: "Accessoires",
          items: [
            { name: "Breedgerande vilten hoed", description: "Gevormd vilt met een smalle grosgrainband.", price: "€ 145", tags: ["Vilt"] },
            { name: "Leren riem met matte gesp", description: "Plantaardig gelooid leer dat mooier wordt met de jaren.", price: "€ 95", tags: ["Leer", "Zwart"] },
            { name: "Sjaal in kasjmier en wol", description: "Groot genoeg om als omslagdoek te dragen.", price: "€ 175", tags: ["Kasjmier"] },
          ],
        },
      ],
      note: "Prijzen zijn richtprijzen. Het aanbod wisselt met de seizoenen en niet elk stuk is in elke maat beschikbaar; bel of kom langs om te passen.",
    },
    {
      type: "about",
      id: "het-huis",
      title: "Een huis voor *minder*, maar beter",
      paragraphs: [
        "Maison Weyts begon met een eenvoudige vraag: wat draag je over tien jaar nog graag? Het antwoord is zelden het luidste stuk in de winkel. Het is de mantel die goed valt, de pantalon die precies de juiste lengte heeft en het overhemd dat na veertig wasbeurten nog staat.",
        "Daarom kiezen we weinig, en met aandacht. We kijken naar stof, afwerking en snit, en naar hoe een stuk zich laat combineren met wat u al heeft.",
        "In de winkel is er tijd. Wie wil, krijgt een kop koffie, een paskamer met daglicht en eerlijk advies — ook als dat advies is om iets niet te kopen.",
      ],
      image: "about",
      highlights: ["Een kleine, wisselende selectie", "Retouches en zomen in eigen atelier", "Personal styling op afspraak", "Cadeaubonnen voor elk bedrag"],
    },
    {
      type: "services",
      id: "diensten",
      title: "Meer dan een *paskamer*",
      intro: "Wat we doen naast verkopen: kijken, passen, aanpassen. Altijd op uw tempo en zonder verplichting.",
      items: [
        { title: "Personal styling", description: "Een uur samen door de collectie, met wat u al in de kast heeft als vertrekpunt. U gaat naar huis met een plan, niet per se met een tas.", icon: "user", price: null, duration: "60 minuten" },
        { title: "Maatwerk en retouches", description: "Zomen, mouwen inkorten of een taille innemen: ons atelier past elk stuk dat u bij ons koopt aan tot het zit zoals het hoort.", icon: "scissors", price: null, duration: null },
        { title: "Privé-afspraak", description: "De winkel voor u alleen, voor of na sluitingstijd. Handig voor een belangrijke gelegenheid of wie liever in alle rust past.", icon: "key", price: null, duration: "Op afspraak" },
      ],
    },
    {
      type: "statement",
      id: "visie",
      title: "Stijl is wat overblijft als je alles weglaat wat je *niet* nodig hebt.",
      note: "Het uitgangspunt van het huis",
    },
    {
      type: "gallery",
      id: "lookbook",
      title: "Het *lookbook*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "showcase",
      id: "lezen",
      title: "Kom *passen*, niet alleen kijken",
      body: "De mooiste stukken leren kennen doe je in de paskamer. Neem de tijd, neem iemand mee en laat ons helpen met de rest.",
      image: "show",
      cta: { label: "Maak een afspraak", href: "#afspraak" },
    },
    {
      type: "booking",
      id: "afspraak",
      title: "Een *privé*-afspraak",
      body: "Kies wat u wilt doen en wanneer het u past. We bevestigen uw afspraak persoonlijk en houden de paskamer voor u vrij.",
      kind: "appointment",
      options: ["Personal styling", "Maatwerk en retouches", "Privé-afspraak na sluitingstijd", "Passen van een stuk uit de collectie"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Vragen aan het *huis*",
      items: [
        { q: "Moet ik een afspraak maken om te komen passen?", a: "Nee, tijdens de openingsuren bent u altijd welkom. Een afspraak is handig voor personal styling of wanneer u de winkel liever even voor u alleen heeft." },
        { q: "Kan een stuk worden aangepast?", a: "Ja. Ons atelier zoomt, kort in en neemt in. Voor de meeste aanpassingen kunt u na enkele dagen terecht; we spreken het moment samen af." },
        { q: "Kan ik iets ruilen?", a: "Ongedragen stukken met het label eraan ruilen we graag binnen veertien dagen, met het aankoopbewijs. Aangepaste stukken kunnen niet worden geruild." },
        { q: "Hebben jullie cadeaubonnen?", a: "Ja, voor elk bedrag. We pakken ze in zoals een stuk uit de collectie: in zwart papier, met een lint." },
      ],
    },
    { type: "hours", id: "bezoek", title: "Bezoek de *winkel*", note: "Loop binnen tijdens de openingsuren, of plan een afspraak voor of na sluitingstijd." },
  ],
  footer: { blurb: "Modeboetiek in Antwerpen. Een kleine selectie dames- en herenmode, maatwerk en personal styling." },
};
