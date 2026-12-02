import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Casa Verde template: a fictional Mediterranean restaurant in Gent.
 * Everything here is invented for the demonstration and labelled as such by the demo bar;
 * prices are marked as example prices, and there are no reviews, ratings, awards or named
 * people. Course photographs are named after the course: art:menu<category>.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Taverna Olea | Mediterrane keuken in Gent",
    description: "Mezze, vis en vlees van de houtskoolgrill en paella om te delen, in een oud herenhuis in hartje Gent. Bekijk de kaart en reserveer uw tafel.",
    lang: "nl",
    keywords: ["mediterraan restaurant Gent", "mezze Gent", "houtskoolgrill", "paella Gent", "restaurant reserveren Gent", "gerechten om te delen"],
  },
  theme: { template: "restaurant", design: "casaverde", variation: 0, primary: "#45532a", accent: "#a84a28", mode: "light", font: "Young Serif", radius: "round" },
  business: {
    name: "Taverna Olea",
    tagline: "Mediterrane keuken om te delen",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag: Gesloten", "Woensdag – Zaterdag: 18:00 – 22:30", "Zondag: 12:00 – 21:00"],
  },
  images: [
    img("hero", "1555939594-58d7cb561ad1", "Spiesen, gegrilde paprika en aardappeltjes van de grill op een plank, met dipsauzen in schaaltjes", 1600),
    img("about", "1551218808-94e220e084d2", "Een kok snijdt verse kruiden en groenten op een witte snijplank"),
    img("art:about2", "1474979266404-7eaacbcd87c5", "Een glazen fles olijfolie met kurk naast olijven op een donkere tafel"),
    img("art:menu0", "1541529086526-db283c563270", "Een plank met kazen, vleeswaren, olijven, druiven en een stokbrood"),
    img("art:menu1", "1603073163308-9654c3fb70b5", "Gegrild vlees met groenten op een gedekte tafel, met een glas rode wijn erachter"),
    img("art:menu2", "1515443961218-a51367888e4b", "Een pan paella met mosselen, gamba's en partjes citroen"),
    img("art:menu3", "1544510808-91bcbee1df55", "Dessert van verse vijgen, granaatappel en bessen op een wit bord"),
    img("art:menu4", "1474722883778-792e7990302f", "Een glas rode wijn met trossen blauwe druiven en een wijnblad"),
    img("art:g1", "1572695157366-5e585ab2b69f", "Bruschetta met tomaat, olijven en kruiden op een houten plank"),
    img("art:g2", "1563379926898-05f4575a45d8", "Spaghetti met gamba's en kerstomaatjes in een zwarte pan"),
    img("art:g3", "1533777857889-4be7c70b33f7", "Een gast proeft van haar gerecht aan een tafel in warm avondlicht"),
    img("art:g4", "1592417817098-8fd3d9eb14a5", "Salade van tomaat, geroosterd brood, mozzarella en basilicum op een wit bord"),
    img("art:g5", "1615141982883-c7ad0e69fd62", "Verse vis, kreeft en schelpdieren op ijs"),
    img("art:g6", "1452195100486-9cc805987862", "Blauwe kaas met vijgen, walnoten en kruiden op een donkere plank"),
    img("art:show", "1414235077428-338989a2e8c0", "Een gedekte tafel met wijnglazen, brood en een gerecht dat wordt opgediend", 1920),
  ],
  hero: {
    eyebrow: "Mediterrane keuken · Gent",
    headline: "Lange tafels, *vuur* en olijfolie",
    subheadline: "Gerechten van rond de Middellandse Zee om te delen: van de houtskoolgrill, uit de oven en uit de tuin. Schuif aan in een oud herenhuis in hartje Gent.",
    primaryCta: { label: "Reserveer een tafel", href: "#reserveren" },
    secondaryCta: { label: "Bekijk de kaart", href: "#kaart" },
    image: "hero",
    layout: "split",
    note: "Elke avond vers van de grill",
  },
  sections: [
    {
      type: "about",
      id: "verhaal",
      title: "Een keuken *zonder haast*",
      paragraphs: [
        "Taverna Olea is een ode aan de tafels rond de Middellandse Zee: lang, vol en zonder haast. We koken met eenvoudige ingrediënten, veel olijfolie en het vuur van de houtskoolgrill.",
        "Op de kaart staan kleine en grote gerechten om te delen, van mezze en gegrilde vis tot een paella die midden op tafel wordt gezet. Wat er die week op de markt ligt, bepaalt mee wat we koken.",
        "Kom voor een glas en een paar schaaltjes aan de bar, of blijf de hele avond. Bij Olea bepaalt u zelf het tempo.",
      ],
      image: "about",
      highlights: ["Houtskoolgrill", "Gerechten om te delen", "Vegetarisch van harte", "Lunch op zondag"],
    },
    {
      type: "menu",
      id: "kaart",
      title: "De *kaart*",
      intro: "Kies een paar gerechten per persoon en laat ze rondgaan. Tik op een gang om de kaart te bekijken.",
      categories: [
        {
          name: "Mezze",
          items: [
            { name: "Hummus met geroosterde kikkererwten", description: "Tahin, citroen, gerookte paprika en warm platbrood", price: "€ 9,50", tags: ["Vegan"] },
            { name: "Burrata met tomaat en oregano", description: "Tomaten van de week, oregano en een scheut olijfolie", price: "€ 13,00", tags: ["Vega"] },
            { name: "Gegrilde octopus", description: "Met krieltjes, kappertjes en paprikaolie", price: "€ 16,50" },
            { name: "Pimientos de Padrón", description: "Gebakken groene pepertjes met grof zeezout", price: "€ 7,50", tags: ["Vegan"] },
            { name: "Olijven en amandelen", description: "Gemarineerd met sinaasappelschil en rozemarijn", price: "€ 5,50", tags: ["Vegan"] },
          ],
        },
        {
          name: "Van de grill",
          items: [
            { name: "Lamskoteletjes met za'atar", description: "Van de houtskoolgrill, met yoghurt en munt", price: "€ 26,00" },
            { name: "Hele dorade", description: "Gegrild, met citroen, venkel en salsa verde", price: "€ 27,50" },
            { name: "Kippenspiesjes met sumak", description: "Gemarineerde kippendij, gegrilde ui en knoflookcrème", price: "€ 21,00" },
            { name: "Gegrilde aubergine", description: "Met tahin, granaatappel en pijnboompitten", price: "€ 18,50", tags: ["Vegan"] },
          ],
        },
        {
          name: "Uit pan & oven",
          items: [
            { name: "Paella van de zee", description: "Bomba-rijst, mosselen, gamba's en saffraan, vanaf twee personen", price: "€ 29,00 p.p." },
            { name: "Orzo met venkel en citroen", description: "Romig, met pecorino en verse kruiden", price: "€ 19,50", tags: ["Vega"] },
            { name: "Gestoofde lamsschouder", description: "Zeven uur in de oven, met kikkererwten en ras el hanout", price: "€ 25,00" },
          ],
        },
        {
          name: "Zoet",
          items: [
            { name: "Vijgen met honing en labneh", description: "Geroosterde vijgen, tijmhoning en pistache", price: "€ 9,00", tags: ["Vega"] },
            { name: "Crema catalana", description: "Met gekarameliseerde suiker en sinaasappel", price: "€ 8,50" },
            { name: "Olijfoliecake", description: "Met citroen en een bol yoghurtijs", price: "€ 8,00" },
          ],
        },
        {
          name: "Wijn",
          items: [
            { name: "Huiswijn wit, rosé of rood", description: "Per glas, uit Spanje, Italië en Griekenland", price: "€ 6,00" },
            { name: "Wit uit Santorini", description: "Mineraal en strak, bij vis van de grill — per fles", price: "€ 48,00" },
            { name: "Wijnarrangement", description: "Drie glazen bij uw gerechten, door ons gekozen", price: "€ 24,00" },
          ],
        },
      ],
      note: "Voorbeeldkaart en voorbeeldprijzen — dit is een ontwerpconcept. Heeft u een allergie? Laat het ons gerust weten.",
    },
    {
      type: "statement",
      id: "werkwijze",
      title: "Wat de zee, de tuin en het vuur vandaag geven, staat vanavond *op tafel*.",
      note: "Onze keuken in één zin",
    },
    {
      type: "gallery",
      id: "sfeer",
      title: "Aan *tafel*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "features",
      id: "keuken",
      title: "Zo koken *wij*",
      intro: "Geen ingewikkelde trucs, wel een paar vaste gewoontes.",
      items: [
        { title: "Houtskool en vuur", description: "Vis, vlees en groenten gaan over de houtskoolgrill: eenvoudig en vol smaak.", icon: "flame" },
        { title: "Om te delen", description: "Bestel een paar schaaltjes en laat ze rondgaan. Zo proeft u meer van de kaart.", icon: "heart" },
        { title: "Met het seizoen", description: "De kaart verandert mee met wat de markt en de tuin ons brengen.", icon: "leaf" },
        { title: "Wijn uit het zuiden", description: "Een kleine wijnkaart uit Spanje, Italië, Griekenland en Zuid-Frankrijk.", icon: "wine" },
      ],
    },
    {
      type: "showcase",
      id: "avond",
      title: "Lange tafels, *lange avonden*",
      body: "Met z'n tweeën of met een tafel vol vrienden: schuif aan, deel de schalen en neem de tijd. De keuken is open tot half elf.",
      image: "art:show",
      cta: { label: "Reserveer een tafel", href: "#reserveren" },
    },
    {
      type: "booking",
      id: "reserveren",
      title: "Reserveer *uw tafel*",
      body: "Kies een dag, een tijd en met hoeveel u komt. Voor gezelschappen vanaf acht personen nemen we graag even persoonlijk contact met u op.",
      kind: "reservation",
      options: [],
    },
    {
      type: "hours",
      id: "bezoek",
      title: "Kom *langs*",
      note: "U vindt ons in een oud herenhuis in hartje Gent. Op zondag serveren we ook lunch; zonder reservering bent u welkom aan de bar, zolang er plaats is.",
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om te *weten*",
      items: [
        { q: "Moet ik reserveren?", a: "Dat raden we aan, zeker in het weekend. Zonder reservering bent u welkom aan de bar, zolang er plaats is." },
        { q: "Zijn er vegetarische en veganistische gerechten?", a: "Ja. Op de kaart staat bij elk gerecht of het vegetarisch of veganistisch is, en de keuken past graag iets aan." },
        { q: "Kan ik met een groep komen?", a: "Voor gezelschappen vanaf acht personen stellen we graag een menu om te delen samen. Laat het weten via het reserveringsformulier." },
        { q: "Houden jullie rekening met allergieën?", a: "Zeker. Vermeld uw allergie bij de reservering en meld het bij aankomst, dan bespreken we samen de mogelijkheden." },
      ],
    },
  ],
  footer: { blurb: "Taverna Olea — mediterrane keuken in Gent. Gerechten om te delen, van de grill, uit de oven en uit de tuin." },
};
