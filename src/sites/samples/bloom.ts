import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Bloom template: a fictional flower atelier in Ghent. Everything here is
 * invented for the demonstration and labelled as such by the demo bar; prices are marked as
 * example prices, and there are no reviews, ratings, awards or named people.
 * Photographs of the collection are named after their place in it: art:menu<category>-<item>.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Atelier Pluk | Bloemen & planten in Gent",
    description: "Seizoensboeketten, planten en bruidswerk uit een bloemenatelier in Gent. Bestel een boeket om af te halen of te laten bezorgen, of kies een bloemenabonnement.",
    lang: "nl",
    keywords: ["bloemist Gent", "boeket bestellen Gent", "bloemenatelier", "bruidsboeket", "bloemenabonnement", "kamerplanten Gent"],
  },
  theme: { template: "service", design: "bloom", variation: 0, primary: "#3d4f33", accent: "#e7a59b", mode: "light", font: "Fraunces Soft", radius: "round" },
  business: {
    name: "Atelier Pluk",
    tagline: "Bloemen die het seizoen volgen",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 09:30 – 18:30", "Zaterdag: 09:00 – 18:00", "Zondag: 09:00 – 13:00"],
  },
  images: [
    img("hero", "1563241527-3004b7be0ffd", "Een losgebonden boeket van perzikkleurige rozen en groen in een vaas met een roze lint, op een houten tafel", 1920),
    img("art:side1", "1520763185298-1b434c919102", "Een roze tulp tegen een zachtroze achtergrond", 600),
    img("art:side2", "1582794543139-8ac9cb0f7b11", "Een weelderige bos zachtroze pioenrozen", 800),
    img("about", "1589244159943-460088ed5c92", "Emmers vol rozen, ranonkels en seizoensbloemen voor de etalage van een bloemenwinkel"),
    img("art:about2", "1567696153798-9111f9cd3d0d", "Een hand houdt een boeket met een zonnebloem en olijftakken in bruin papier"),
    img("show", "1527061011665-3652c757a4d4", "Een fuchsia pioenroos met donkergroen blad op een witte achtergrond", 1400),
    img("art:cta", "1518895949257-7621c3c786d7", "Eén roze roos in een glazen vaas tegen een oudroze muur"),
    img("art:menu0-0", "1572454591674-2739f30d8c40", "Een boeket van perzikkleurige rozen, anjers en gras in een glazen vaas"),
    img("art:menu0-1", "1591886960571-74d43a9d4166", "Een bos crème en roze tuinrozen in een glazen vaas"),
    img("art:menu0-2", "1533616688419-b7a585564566", "Een boeket met oranje rozen, leeuwenbek en tulpen in een vaas"),
    img("art:menu0-3", "1561181286-d3fee7d55364", "Roze tulpen met een strik in een glazen vaas in het zonlicht"),
    img("art:menu1-0", "1453904300235-0f2f60b15b5d", "Een vioolbladplant op een stam in een gevlochten mand"),
    img("art:menu1-1", "1600411833196-7c1f6b1a8b90", "Een hangende pothos met gemarmerd blad in een witte pot"),
    img("art:menu1-2", "1485955900006-10f4d324d411", "Een kleine vetplant in een mintgroene pot"),
    img("art:menu2-0", "1525258946800-98cfd641d0de", "Een bruidsboeket van zachtroze rozen en gipskruid tegen een witte jurk"),
    img("art:menu2-1", "1529636798458-92182e662485", "Een houten ceremonieboog met wit linnen en een weelderig bloemstuk"),
    img("art:g1", "1487070183336-b863922373d4", "Een bloemenkraam op de stoep vol emmers met verse bloemen"),
    img("art:g2", "1469259943454-aa100abba749", "Roze calla's tussen hun lange groene bladeren"),
    img("art:g3", "1495908333425-29a1e0918c5f", "Twee handen houden drie potjes met jonge zaailingen"),
    img("art:g4", "1416879595882-3373a0480b5b", "Een schepje potgrond op een werktafel tussen potjes en een snoeischaar"),
  ],
  hero: {
    eyebrow: "Bloemenatelier in Gent",
    headline: "Bloemen die *het seizoen* volgen",
    subheadline: "Losgebonden boeketten, planten en bruidswerk uit ons atelier in Gent — gebonden met wat er nu op zijn mooist is. Bestel vandaag, haal op of laat bezorgen.",
    primaryCta: { label: "Bestel een boeket", href: "#bestellen" },
    secondaryCta: { label: "Bekijk de collectie", href: "#collectie" },
    image: "hero",
    layout: "centered",
  },
  sections: [
    {
      type: "menu",
      id: "collectie",
      title: "De *collectie*",
      intro: "Elk boeket wordt op de dag zelf gebonden met de bloemen van die week. Kleuren en soorten wisselen dus mee met het seizoen — de sfeer blijft.",
      categories: [
        {
          name: "Boeketten",
          items: [
            { name: "Perzik & gras", description: "Tuinrozen, anjers en wuivend siergras in zachte perziktinten. Los gebonden, zoals ze in de tuin zouden staan.", price: "€ 45", tags: ["Favoriet"] },
            { name: "Oude tuinrozen", description: "Geurende tuinrozen in crème en oudroze, met een beetje groen. Klein en verfijnd of royaal en vol.", price: "€ 55" },
            { name: "Zonnig oranje", description: "Oranje rozen, leeuwenbek en tulpen: een vrolijk boeket voor een verjaardag of zomaar.", price: "€ 39" },
            { name: "Roze tulpen", description: "Een bos tulpen van de kweker uit de buurt, met een linnen strik. Van januari tot april.", price: "€ 24", tags: ["Seizoen"] },
          ],
        },
        {
          name: "Planten",
          items: [
            { name: "Vioolbladplant op stam", description: "Een statige ficus lyrata in een gevlochten mand. Houdt van licht, maar niet van felle zon.", price: "€ 69" },
            { name: "Hangende pothos", description: "Makkelijk, snel groeiend en mooi hoog in een hoek of boven een kast. Inclusief pot.", price: "€ 32" },
            { name: "Vetplant in kleur", description: "Een kleine aloë in een glazen mintgroene pot: het kleinste cadeau met het langste leven.", price: "€ 14", tags: ["Cadeau"] },
          ],
        },
        {
          name: "Bruiloft",
          items: [
            { name: "Bruidsboeket", description: "Samen gekozen in een persoonlijk gesprek, gebonden op de ochtend van jullie dag. Corsages in dezelfde stijl.", price: "vanaf € 145" },
            { name: "Ceremoniestuk", description: "Een bloemstuk voor boog, tafel of trap, met bloemen die passen bij de jurk en de plek.", price: "op aanvraag" },
          ],
        },
      ],
      note: "Voorbeeldprijzen — dit is een ontwerpconcept. Elk boeket is uniek, de samenstelling volgt het aanbod van de week.",
    },
    {
      type: "about",
      id: "verhaal",
      title: "Een klein atelier met *grote emmers*",
      paragraphs: [
        "Pluk begon met één werktafel en een fiets met een kist voorop. Nog steeds gaan we elke week zelf naar de kwekers om de bloemen uit te kiezen die op dat moment het mooist zijn.",
        "In het atelier binden we alles met de hand: geen vaste recepten, wel een vaste hand. We werken zo veel mogelijk met bloemen van dichtbij, en zonder steekschuim.",
        "Twijfel je wat je wilt geven? Vertel ons voor wie het is en waarom. Dan maken we er samen iets van.",
      ],
      image: "about",
      highlights: ["Gebonden op de dag zelf", "Bloemen van kwekers uit de buurt", "Zonder steekschuim", "Afhalen of bezorgen in Gent"],
    },
    {
      type: "showcase",
      id: "seizoen",
      title: "De *pioenen* zijn er weer",
      body: "Maar een paar weken per jaar, en dan alleen in hun mooiste kleuren: zacht roze, koraal en room. Bestel ze los, of als boeket met wat groen uit de tuin.",
      image: "show",
      cta: { label: "Bestel een pioenboeket", href: "#bestellen" },
    },
    {
      type: "services",
      id: "maatwerk",
      title: "Voor *elk moment*",
      intro: "Naast de boeketten van de week maken we ook bloemwerk op maat — voor de grote en de stille momenten.",
      items: [
        { title: "Bruiloften", description: "Bruidsboeket, corsages en het bloemwerk voor ceremonie en diner. We beginnen met een kennismaking in het atelier.", icon: "heart" },
        { title: "Afscheid & rouw", description: "Rouwstukken en bloemen voor een afscheid, rustig en persoonlijk afgestemd. Bel gerust, ook op korte termijn.", icon: "leaf" },
        { title: "Bedrijven & horeca", description: "Wekelijkse bloemen voor de balie, de tafels of de etalage, telkens in de stijl van jullie zaak.", icon: "home" },
        { title: "Workshops", description: "Leer zelf een seizoensboeket of krans binden aan onze grote werktafel, met koffie en alles wat je nodig hebt.", icon: "sprout" },
      ],
    },
    {
      type: "statement",
      id: "werkwijze",
      title: "Liever één bloem die *klopt* dan tien die alleen maar vullen.",
      note: "Zo binden wij",
    },
    {
      type: "packages",
      id: "abonnement",
      title: "Elke week *vers*",
      intro: "Een bloemenabonnement voor thuis of op het werk: elke week of om de week een nieuw boeket, gebonden met wat er die week op zijn best is.",
      items: [
        { name: "Klein", price: "€ 25", unit: "per boeket", description: "Een bescheiden bos voor de keukentafel of het nachtkastje.", features: ["Wekelijks of om de week", "Ophalen in het atelier", "Altijd pauzeren"], featured: false },
        { name: "Royaal", price: "€ 39", unit: "per boeket", description: "Het boeket dat de meeste mensen kiezen: vol, los en seizoensgebonden.", features: ["Wekelijks of om de week", "Bezorgd in Gent", "Vaasje bij de eerste levering", "Altijd pauzeren"], featured: true },
        { name: "Zaak", price: null, unit: "", description: "Bloemen voor kantoor, praktijk of horeca, afgestemd op de ruimte.", features: ["Advies ter plaatse", "Vaste bezorgdag", "Vazen in bruikleen"], featured: false },
      ],
      note: "Voorbeeldprijzen — dit is een ontwerpconcept. Opzeggen of pauzeren kan altijd.",
    },
    {
      type: "process",
      id: "zo-bestel-je",
      title: "Zo *bestel* je",
      intro: "Van je keuze tot een boeket op tafel, in vier stappen.",
      steps: [
        { title: "Kies een boeket", description: "Uit de collectie, of vertel ons de gelegenheid en de kleuren die je mooi vindt." },
        { title: "Afhalen of bezorgen", description: "Haal je boeket op in het atelier of laat het bezorgen in Gent." },
        { title: "Wij binden", description: "Op de dag zelf, met de mooiste bloemen van dat moment." },
        { title: "Een kaartje erbij", description: "Laat ons weten wat erop moet, dan schrijven we het met de hand." },
      ],
    },
    {
      type: "gallery",
      id: "atelier",
      title: "Een kijkje *in het atelier*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4"],
    },
    {
      type: "booking",
      id: "bestellen",
      title: "Bestel een *boeket*",
      body: "Laat weten wat je zoekt en wanneer je het nodig hebt. We bellen je terug om de bestelling te bevestigen.",
      kind: "order",
      options: ["Verjaardag", "Zomaar", "Bedankt", "Beterschap", "Liefde", "Afscheid"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om te *weten*",
      items: [
        { q: "Hoe laat moet ik bestellen voor dezelfde dag?", a: "Bestel je vóór de middag, dan kunnen we je boeket meestal dezelfde dag nog binden. Voor grotere stukken vragen we wat meer tijd." },
        { q: "Bezorgen jullie ook buiten Gent?", a: "We bezorgen zelf binnen Gent. Voor een adres daarbuiten kijken we graag wat mogelijk is." },
        { q: "Kan ik een kaartje laten meesturen?", a: "Zeker. Zet je tekst bij de opmerkingen, dan schrijven we hem met de hand op een kaartje." },
        { q: "Hoe blijft mijn boeket lang mooi?", a: "Snij de stelen schuin af, gebruik een schone vaas met vers water en zet de bloemen niet in de volle zon of naast fruit." },
      ],
    },
    {
      type: "hours",
      id: "bezoek",
      title: "Kom langs *in het atelier*",
      note: "Loop gerust binnen om te kijken wat er deze week binnen is. Op zondagochtend zijn we er voor wie nog snel iets wil meenemen.",
    },
    {
      type: "cta",
      id: "tot-snel",
      title: "Iets te *vieren*?",
      body: "Of gewoon zin in bloemen op tafel. Bestel vandaag, en we binden je boeket met wat er nu op zijn mooist is.",
      cta: { label: "Bestel een boeket", href: "#bestellen" },
    },
  ],
  footer: { blurb: "Een klein bloemenatelier in Gent. Seizoensboeketten, planten en bloemwerk op maat, met de hand gebonden." },
};
