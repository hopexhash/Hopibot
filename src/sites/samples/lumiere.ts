import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Lumière template: a fictional photography studio in Gent. Everything
 * here is invented for the demonstration and labelled as such by the demo bar; it contains no
 * reviews, ratings, awards, numbers presented as facts or named people.
 */

const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Zilverzout | Fotostudio in Gent — bruiloften, portretten, ruimtes",
    description: "Zilverzout is een fotostudio in Gent voor bruiloften, portretten en architectuur: rustige beelden in natuurlijk licht, met de hand geselecteerd en afgewerkt.",
    lang: "nl",
    keywords: ["fotograaf Gent", "trouwfotograaf", "portretfotografie", "architectuurfotografie", "fotostudio", "bruiloft fotograaf Vlaanderen"],
  },
  theme: { template: "service", design: "lumiere", variation: 0, primary: "#111111", accent: "#1e3f94", mode: "light", font: "Syne", radius: "sharp" },
  business: {
    name: "Zilverzout",
    tagline: "Fotografie in natuurlijk licht",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 10:00 – 18:00", "Zaterdag: 10:00 – 16:00", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1532712938310-34cb3982ef74", "Een bruidspaar wandelt hand in hand door een weids heuvellandschap onder een bleke lucht", 1920),
    img("about", "1471341971476-ae15ff5dd4ea", "Een lichte fotostudio met softboxen en flitsers rond een witte achtergrond"),
    img("w1", "1546032996-6dfacbacbf3f", "Een bruidspaar omarmt elkaar onder een wapperende sluier in een veld met hoog gras"),
    img("w2", "1537633552985-df8429e8048b", "Een bruidspaar op een kiezelstrand terwijl de lange sluier over de stenen valt"),
    img("w3", "1460364157752-926555421a7e", "Een bruidspaar zit in het gras en kijkt naar de ondergaande zon boven het water"),
    img("w4", "1525258946800-98cfd641d0de", "Een bruidsboeket met zachtroze rozen tegen een witte jurk"),
    img("p1", "1531746020798-e6953c6e8e04", "Portret van een jonge vrouw met opgestoken haar tegen een roze achtergrond"),
    img("p2", "1506794778202-cad84cf45f1d", "Portret van een man in een grove trui tegen een donkere achtergrond"),
    img("p3", "1534528741775-53994a69daeb", "Portret van een vrouw in koel blauw en violet licht"),
    img("p4", "1519699047748-de8e457a634e", "Portret van een vrouw met volle krullen in zacht licht tegen een poederroze wand"),
    img("p5", "1544022613-e87ca75a784a", "Een vrouw in een legergroene jas en muts tegen een lichte betonnen muur"),
    img("a1", "1527576539890-dfa815648363", "Gebogen gevelbanden van een gebouw van onderaf gezien, in zwart-wit"),
    img("a2", "1496307653780-42ee777d4833", "Een glazen toren die oplost in een witte lucht"),
    img("a3", "1497604401993-f2e922e5cb0a", "Witte gevelpanelen in een golvend patroon, van dichtbij"),
    img("a4", "1488972685288-c3fd157d7c7a", "Diagonale balkonplaten van een woongebouw, scherp in licht en schaduw"),
    img("show", "1470071459604-3b5ec3a7fe05", "Groene heuvels en kliffen in ochtendnevel, met laag zonlicht door de wolken", 1920),
    img("art:svc0", "1606216794074-735e91aa2c92", "Een bruidspaar loopt arm in arm over een grasveld onder palmbomen"),
    img("art:svc1", "1500648767791-00dcc994a43e", "Zakelijk portret van een man in een grijze trui tegen een blauwgrijze achtergrond"),
    img("art:svc2", "1449157291145-7efd050a4d0e", "Kantoortorens van onderaf gezien, verdwijnend in de mist"),
    img("art:svc3", "1519225421980-715cb0215aed", "Een lange gedekte tafel met witte linnen kleden en kleine boeketten"),
  ],
  hero: {
    eyebrow: "Fotostudio",
    headline: "Licht dat *blijft*",
    subheadline: "Zilverzout fotografeert bruiloften, portretten en ruimtes in natuurlijk licht: rustig, eerlijk en met oog voor wat er tussen de momenten gebeurt.",
    primaryCta: { label: "Plan een shoot", href: "#aanvragen" },
    secondaryCta: { label: "Bekijk het werk", href: "#bruiloften" },
    image: "hero",
    layout: "fullbleed",
  },
  sections: [
    {
      type: "about",
      id: "studio",
      title: "Een studio voor *stil* licht",
      paragraphs: [
        "Wij fotograferen zoals we zelf gefotografeerd willen worden: zonder poses die niet van u zijn, zonder haast, met veel aandacht voor het licht dat er al is.",
        "De studio in Gent gebruiken we voor portretten en zakelijk werk. Voor bruiloften en ruimtes komen we naar u toe, in heel Vlaanderen en daarbuiten in overleg.",
        "Elke reeks selecteren en bewerken we met de hand. U krijgt geen duizend bestanden, maar een afgewerkte verzameling die u over tien jaar nog wilt bekijken.",
      ],
      image: "about",
      highlights: ["Natuurlijk licht, studiolicht waar het moet", "Eén fotograaf van kennismaking tot levering", "Selectie en nabewerking met de hand", "Online galerij om te delen en te downloaden"],
    },
    { type: "gallery", id: "bruiloften", title: "Bruiloften", images: ["w1", "w2", "w3", "w4"] },
    { type: "gallery", id: "portretten", title: "Portretten", images: ["p1", "p2", "p3", "p4", "p5"] },
    {
      type: "showcase",
      id: "licht",
      title: "Wij wachten op *het juiste licht*",
      body: "Soms is dat het eerste uur van de dag, soms de minuut na een regenbui. Wie met ons werkt, krijgt die tijd er gewoon bij.",
      image: "show",
      cta: { label: "Plan een shoot", href: "#aanvragen" },
    },
    { type: "gallery", id: "ruimtes", title: "Ruimtes & architectuur", images: ["a1", "a2", "a3", "a4"] },
    {
      type: "services",
      id: "opdrachten",
      title: "Waarvoor u ons *vraagt*",
      intro: "Vier soorten opdrachten, één manier van werken. Beweeg over een onderwerp voor wat we daarin voor u doen.",
      items: [
        { title: "Bruiloften", description: "Van de voorbereidingen tot de eerste dans, of alleen het moment dat telt. We werken onopvallend en zoeken samen met u de mooiste plek voor de portretten.", icon: "heart", price: null, duration: "4 tot 10 uur" },
        { title: "Portretten", description: "Persoonlijke en zakelijke portretten in de studio of op een plek die bij u past. Rustig, zonder haast, met tijd om aan de camera te wennen.", icon: "user", price: null, duration: "1 tot 2 uur" },
        { title: "Ruimtes", description: "Architectuur, interieurs en vastgoed, gefotografeerd met kantelbare objectieven en geduld voor het licht. Voor architecten, ontwerpers en hotels.", icon: "home", price: null, duration: "Halve of hele dag" },
        { title: "Reportage", description: "Diners, lanceringen en kleine evenementen, verteld als een reeks: de details, de mensen en de sfeer van de avond.", icon: "camera", price: null, duration: "Vanaf 2 uur" },
      ],
    },
    {
      type: "packages",
      id: "tarieven",
      title: "Tarieven",
      intro: "Drie vertrekpunten. Elke opdracht bespreken we vooraf, zodat u precies weet wat u krijgt.",
      items: [
        { name: "Portret", price: "€ 295", unit: "per sessie", description: "Een sessie in de studio of op locatie in Gent.", features: ["Tot anderhalf uur fotograferen", "Vijftien afgewerkte beelden", "Online galerij"], featured: false },
        { name: "Bruiloft — dag", price: "€ 1.950", unit: "tot 8 uur", description: "Van de voorbereidingen tot het diner.", features: ["Kennismaking en plaatsbezoek", "Alle geselecteerde beelden, afgewerkt", "Online galerij om te delen", "Levering binnen zes weken"], featured: true },
        { name: "Ruimtes", price: "€ 650", unit: "per halve dag", description: "Voor architectuur, interieur en vastgoed.", features: ["Voorbereiding op basis van plannen", "Twaalf afgewerkte beelden", "Gebruiksrecht voor web en print"], featured: false },
      ],
      note: "Alle prijzen inclusief btw. Reiskosten buiten Gent bespreken we vooraf.",
    },
    {
      type: "process",
      id: "werkwijze",
      title: "Zo verloopt *een shoot*",
      intro: "",
      steps: [
        { title: "Kennismaken", description: "We spreken af in de studio of bellen even. U vertelt wat u voor ogen heeft, wij luisteren en stellen vragen." },
        { title: "Voorbereiden", description: "We kiezen samen plek, tijdstip en licht. Bij een bruiloft lopen we de dag vooraf met u door." },
        { title: "Fotograferen", description: "Op de dag zelf werken we rustig en onopvallend. U hoeft niets te kunnen, alleen er te zijn." },
        { title: "Afwerken", description: "We selecteren en bewerken met de hand en leveren een online galerij om te bewaren en te delen." },
      ],
    },
    { type: "statement", id: "visie", title: "Een goede foto *vraagt niets* van u — alleen dat u er even bent.", note: "Waar wij in geloven" },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om te weten",
      items: [
        { q: "Hoe ver vooruit moet ik een bruiloft vastleggen?", a: "Voor zaterdagen in het voorjaar en de zomer is een jaar vooruit geen uitzondering. Doordeweekse data en de wintermaanden zijn vaak korter van tevoren nog vrij." },
        { q: "Krijgen we alle foto's?", a: "U krijgt alle beelden die wij selecteren, volledig afgewerkt. Mislukte of dubbele opnames laten we weg, zodat u een verzameling krijgt die klopt." },
        { q: "Hoe lang duurt het voor we de beelden hebben?", a: "Een portretsessie leveren we binnen twee weken, een bruiloft binnen zes weken. Een paar voorproefjes sturen we meestal al in de eerste week." },
        { q: "Komen jullie ook buiten Gent?", a: "Zeker. Voor bruiloften en ruimtes reizen we door heel Vlaanderen en daarbuiten. De reiskosten spreken we vooraf met u af." },
        { q: "Mogen we de foto's zelf afdrukken?", a: "Ja. U krijgt de beelden in hoge resolutie en mag ze voor persoonlijk gebruik afdrukken zoveel u wilt. Voor zakelijk gebruik maken we afspraken over het gebruiksrecht." },
      ],
    },
    {
      type: "booking",
      id: "aanvragen",
      title: "Plan een *shoot*",
      body: "Vertel ons kort wat u zoekt en wanneer. We reageren binnen twee werkdagen met een voorstel of een paar vragen.",
      kind: "appointment",
      options: ["Bruiloft", "Portret", "Ruimtes & architectuur", "Reportage"],
    },
  ],
  footer: { blurb: "Fotostudio in Gent voor bruiloften, portretten en ruimtes, in natuurlijk licht." },
};
