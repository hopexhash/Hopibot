import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Brewhaus template: a fictional specialty coffee roaster with a café in
 * Ghent. Everything here is invented for the demonstration and labelled as such by the demo
 * bar; prices are marked as example prices, and there are no reviews, ratings, certifications,
 * years or named people. The opening's story photographs are art:story1 and art:story2, the
 * menu's category photographs art:menu<category>, the visit card's photograph art:visit.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Kiem Koffiebranders | Branderij & koffiebar in Gent",
    description: "Specialty koffie, in kleine porties gebrand in Gent. Proef onze bonen aan de bar, neem een zak mee voor thuis of bestel vooruit en haal op.",
    lang: "nl",
    keywords: ["koffiebranderij Gent", "specialty koffie", "koffiebar Gent", "koffiebonen kopen", "filterkoffie", "espresso"],
  },
  theme: { template: "service", design: "brewhaus", variation: 0, primary: "#2a1d15", accent: "#1f3b30", mode: "light", font: "Bricolage Grotesque", radius: "soft" },
  business: {
    name: "Kiem Koffiebranders",
    tagline: "Kleine porties, met geduld gebrand",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 08:00 – 17:00", "Zaterdag: 09:00 – 18:00", "Zondag: 09:00 – 15:00"],
  },
  images: [
    img("hero", "1447933601403-0c6688de566e", "Vers gebrande koffiebonen in close-up, diep bruin en glanzend", 1600),
    img("art:story1", "1511537190424-bbbab87ac5eb", "Vers gebrande bonen vallen uit de trommel van een koffiebrander in het koelbad", 1600),
    img("art:story2", "1509042239860-f550ce710b93", "Twee cappuccino's met latte art op een houten tafel tussen groene planten", 1600),
    img("about", "1442512595331-e89e73853f31", "Een barista giet heet water uit een ketel op een filterkoffie aan de bar"),
    img("art:about2", "1541167760496-1628856ab772", "Melk wordt in een cappuccino geschonken en vormt een tulp van latte art"),
    img("art:menu0", "1587734195503-904fca47e0e9", "Een witte kop vol koffiebonen op een lichte ondergrond"),
    img("art:menu1", "1534778101976-62847782c213", "Een cappuccino met latte art op een houten tafel in het zonlicht"),
    img("art:menu2", "1555507036-ab1f4038808a", "Croissants worden bestoven met poedersuiker op een donkere plank"),
    img("art:visit", "1453614512568-c4024d13c247", "Een lichte koffiebar met hanglampen, houten toog en een espressomachine"),
    img("art:g1", "1521017432531-fbd92d768814", "Het interieur van een koffiebar met lange houten tafels en grote ramen"),
    img("art:g2", "1495774856032-8b90bbb32b32", "Twee handen houden een kop koffie met een rozet van latte art vast"),
    img("art:g3", "1504627298434-2119d6928e93", "Koffie loopt door een papieren filter in een glazen karaf"),
    img("art:g4", "1517701604599-bb29b565090c", "Een ijskoffie met melk in een glas op een houten toog"),
    img("art:g5", "1442975631115-c4f7b05b8a2c", "Een drukke koffiebar met krijtborden boven de toog en daglicht door de ramen"),
    img("art:g6", "1514432324607-a09d9b4aefdd", "Een kop zwarte koffie met crema, van bovenaf gezien op een houten tafel"),
  ],
  hero: {
    eyebrow: "Koffiebranderij & bar in Gent",
    headline: "Koffie, met *geduld* gebrand",
    subheadline: "We branden in kleine porties, laten de bonen rustig rusten en zetten elke kop met aandacht. Proef aan de bar, of neem een zak mee voor thuis.",
    primaryCta: { label: "Bekijk de bonen", href: "#koffie" },
    secondaryCta: { label: "Kom langs", href: "#langskomen" },
    image: "hero",
    layout: "split",
  },
  sections: [
    {
      type: "menu",
      id: "koffie",
      title: "Bonen & *bar*",
      intro: "Een kleine kaart die meebeweegt met de oogst. Elke boon proeven we eerst als espresso én als filter, pas daarna komt hij in de zak.",
      categories: [
        {
          name: "Bonen",
          items: [
            { name: "Huila, Colombia", description: "Gewassen arabica van kleine boeren in de bergen van Huila. Licht gebrand, voor filter en V60.", price: "€ 13,50", tags: ["Rood fruit", "Rietsuiker", "Filter"] },
            { name: "Sidamo, Ethiopië", description: "Natuurlijk verwerkt: bloemig, sappig en verrassend zoet. Op zijn mooist in een Chemex.", price: "€ 14,50", tags: ["Bosbes", "Jasmijn", "Filter"] },
            { name: "Huisblend Kiem", description: "Brazilië en Guatemala, iets donkerder gebrand. De espresso die we aan de bar schenken.", price: "€ 12,00", tags: ["Chocolade", "Hazelnoot", "Espresso"] },
            { name: "Cafeïnevrij, Peru", description: "Ontcafeïneerd met water en niets anders. Rond, zacht en ook 's avonds een plezier.", price: "€ 13,00", tags: ["Karamel", "Melkchocolade"] },
          ],
        },
        {
          name: "Aan de bar",
          items: [
            { name: "Espresso", description: "Onze huisblend, kort en rond.", price: "€ 2,80", tags: ["Zwart"] },
            { name: "Cortado", description: "Espresso met een scheutje warme melk.", price: "€ 3,40", tags: ["Melk"] },
            { name: "Flat white", description: "Dubbele shot met zijdezachte melk.", price: "€ 4,20", tags: ["Melk", "Dubbel"] },
            { name: "Cappuccino", description: "Met volle melk of havermelk, net wat je wilt.", price: "€ 3,80", tags: ["Melk", "Haver kan"] },
            { name: "Filter van de dag", description: "Met de hand gezet, wisselt met de bonen in de molen.", price: "€ 3,80", tags: ["Zwart", "Wisselend"] },
          ],
        },
        {
          name: "Erbij",
          items: [
            { name: "Kardemombroodje", description: "Gedraaid deeg met kardemom en parelsuiker, elke ochtend vers.", price: "€ 3,50", tags: ["Vers"] },
            { name: "Kaneelknoop", description: "Zacht, kruidig en net iets te groot.", price: "€ 3,50" },
            { name: "Haverkoek", description: "Met donkere chocolade en een snuf zeezout.", price: "€ 2,50", tags: ["Vegan"] },
          ],
        },
      ],
      note: "Voorbeeldprijzen — dit is een ontwerpconcept. Bonen per 250 g, heel of gemalen voor jouw manier van zetten.",
    },
    {
      type: "about",
      id: "verhaal",
      title: "Een kleine branderij met een *grote tafel*",
      paragraphs: [
        "Kiem begon met een tweedehands brander, een stapel jutezakken en de wens om koffie te maken die je niet hoeft uit te leggen.",
        "Achter de bar staat de brander nog altijd in het zicht. We branden een paar keer per week, in kleine porties, zodat de bonen die je meeneemt nooit lang op de plank liggen.",
        "Vooraan staat één lange tafel. Voor wie even komt werken, wie een boek meeneemt of wie gewoon wil weten waarom deze kop naar bosbes smaakt. Vraag het gerust: we vertellen er graag over.",
      ],
      image: "about",
      highlights: ["Kleine porties, vers gebrand", "Bonen heel of gemalen mee", "Havermelk zonder meerprijs", "Eén lange tafel voor iedereen"],
    },
    {
      type: "statement",
      id: "belofte",
      title: "Goede koffie heeft geen haast. *Wij ook niet.*",
      note: "Waar we voor staan",
    },
    {
      type: "process",
      id: "van-boon-tot-kop",
      title: "Van boon *tot kop*",
      intro: "Vier stappen, elke week opnieuw. Zo smaakt een kop bij ons naar de plek waar hij vandaan komt.",
      steps: [
        { title: "Inkopen", description: "We kiezen kleine partijen bij importeurs die weten van welke boer en welke helling de bonen komen." },
        { title: "Branden", description: "In kleine porties, licht voor filter en iets donkerder voor espresso. Elke partij proeven we na." },
        { title: "Rusten", description: "Vers gebrande bonen hebben een paar dagen nodig. Pas daarna gaan ze de molen of de zak in." },
        { title: "Zetten", description: "Aan de bar wegen en timen we elke kop. Thuis helpen we je graag op weg met de juiste maling." },
      ],
    },
    {
      type: "gallery",
      id: "binnen",
      title: "Aan de *bar*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "hours",
      id: "langskomen",
      title: "Kom *langs*",
      note: "Op zaterdagochtend draait de brander: kom kijken, ruik de eerste bonen van een nieuwe partij en proef mee aan de bar.",
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om *te weten*",
      items: [
        { q: "Kan ik mijn bonen laten malen?", a: "Zeker. Zeg hoe je thuis koffie zet — espresso, filter, French press of moka — en we malen ze daarvoor." },
        { q: "Hoe lang blijven gebrande bonen lekker?", a: "Bewaar ze luchtdicht, koel en donker en drink ze binnen een paar weken na de branddatum. Die staat op elke zak." },
        { q: "Hebben jullie plantaardige melk?", a: "Ja, havermelk staat altijd klaar en kost niets extra." },
        { q: "Kan ik bij jullie werken met een laptop?", a: "Op weekdagen ben je welkom aan de lange tafel. Op zaterdag houden we die liever vrij voor wie komt proeven." },
        { q: "Bezorgen jullie ook?", a: "In Gent brengen we bestellingen met de fiets. Daarbuiten kun je je bonen in de branderij ophalen." },
      ],
    },
    {
      type: "booking",
      id: "bestellen",
      title: "Bonen *bestellen*",
      body: "Laat weten welke bonen je wilt, heel of gemalen, en of je ze ophaalt of laat brengen. We zetten ze klaar en sturen een bericht zodra ze er liggen.",
      kind: "order",
      options: [],
    },
  ],
  footer: { blurb: "Kiem Koffiebranders — een kleine branderij met koffiebar in Gent. Bonen, filter en espresso, met geduld gebrand." },
};
