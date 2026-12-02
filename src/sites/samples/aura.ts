import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Aura Studio template: a fictional skin and beauty studio in Gent.
 * Everything here is invented for the demonstration and labelled as such by the demo bar.
 * Prices are plain example prices; there are no reviews, ratings, certifications or named people.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

const TREATMENTS = ["Signature gezichtsbehandeling", "Hydraterende glow-facial", "Lash lift & tint", "Brow styling", "Manicure met gellak", "Gua sha-massage"];

export const sample: SiteSpec = {
  meta: {
    title: "Studio Lou | Huid- & beautystudio in Gent",
    description: "Gezichtsbehandelingen, lash lifts, brow styling en manicures in een lichte studio in Gent. Op afspraak, zonder haast. Boek je behandeling online.",
    lang: "nl",
    keywords: ["schoonheidssalon Gent", "gezichtsbehandeling Gent", "lash lift Gent", "brow styling", "manicure gellak", "huidstudio"],
  },
  theme: { template: "beauty", design: "aura", variation: 0, primary: "#7d4f5e", accent: "#f5e6e3", mode: "light", font: "Instrument Serif", radius: "round" },
  business: {
    name: "Studio Lou",
    tagline: "Zachte zorg voor een stralende huid",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 10:00 – 19:00", "Zaterdag: 09:30 – 16:00", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1498843053639-170ff2122f35", "Een hand waarover zachte crème loopt, tegen een poederroze achtergrond", 1000),
    img("art:side1", "1519699047748-de8e457a634e", "Portret van een vrouw met krullend haar tegen een poederroze achtergrond", 800),
    img("art:side2", "1576426863848-c21f53c60b19", "Een wit flesje serum met gouden dop op een plaat van wit marmer", 800),
    img("art:side3", "1503236823255-94609f598e71", "Een penseel in een glazen potje met roze poeder", 800),
    img("about", "1614283233556-f35b0c801ef1", "Een vrouw met gesloten ogen en een stralende huid, in profiel tegen een lichte muur"),
    img("art:about2", "1540555700478-4be289fbecef", "Een opgerolde handdoek, een flacon en roze tulpen op een witte tafel", 800),
    img("art:svc0", "1512290923902-8a9f81dc236c", "Een schoonheidsspecialiste geeft een ontspannen klant een gezichtsmassage"),
    img("art:svc1", "1620916297397-a4a5402a3c6c", "Een hand met een klein flesje serum boven zacht linnen"),
    img("art:svc2", "1487412947147-5cebf100ffc2", "Close-up van een gezicht met verzorgde wimpers en zachtroze oogschaduw"),
    img("art:svc3", "1515688594390-b649af70d282", "Potjes met poeder in zachte tinten en twee kwasten"),
    img("art:svc4", "1607779097040-26e80aa78e66", "Nagels met gellak in lila, wit en zilver tegen een witte gebreide trui"),
    img("art:svc5", "1600428877878-1a0fd85beda8", "Een gezichtsroller en gua sha-steen van rozenkwarts naast een flesje olie"),
    img("art:g1", "1556228453-efd6c1ff04f6", "Een lichte wachtruimte met roze fauteuils, een cognackleurige bank en planten"),
    img("art:g2", "1522337360788-8b13dee7a37e", "Een vrouw met lang golvend haar, van achteren, tegen een roze muur"),
    img("art:g3", "1617897903246-719242758050", "Een flesje gezichtsolie met een takje eucalyptus op wit linnen"),
    img("art:g4", "1610992015732-2449b76344bc", "Handen met zachtroze gelakte nagels op een witte vacht"),
    img("art:g5", "1590439471364-192aa70c0b53", "Een opgerolde handdoek, een borstel en zeep op een lichte ondergrond"),
    img("art:g6", "1608571423902-eed4a5ad8108", "Een amberkleurig flesje op een houten sokkel met de schaduw van bladeren"),
  ],
  hero: {
    eyebrow: "Huid- & beautystudio in Gent",
    headline: "Ruimte om te *stralen*",
    subheadline: "Gezichtsbehandelingen, wimpers, wenkbrauwen en nagels in een lichte studio. Op afspraak en zonder haast, met aandacht voor wat jouw huid nodig heeft.",
    primaryCta: { label: "Boek een behandeling", href: "#boeken" },
    secondaryCta: { label: "Bekijk de behandelingen", href: "#behandelingen" },
    image: "hero",
    layout: "centered",
    note: "neem je tijd",
  },
  sections: [
    {
      type: "services",
      id: "behandelingen",
      title: "Behandelingen *op maat*",
      intro: "Elke gezichtsbehandeling begint met een korte huidanalyse. Zo weten we wat je huid vraagt, en wat ze juist niet nodig heeft.",
      items: [
        { title: TREATMENTS[0], description: "Reinigen, exfoliëren, een masker dat bij je huid past en een lange, rustige gezichtsmassage. Onze meest complete behandeling.", icon: "spark", duration: "75 min", price: "€ 95" },
        { title: TREATMENTS[1], description: "Een intensieve vochtboost met serum en een koelende massage met een jaderoller. Fijn voor een vermoeide, droge huid.", icon: "drop", duration: "60 min", price: "€ 79" },
        { title: TREATMENTS[2], description: "Je eigen wimpers geliftt en gekleurd, voor een open blik zonder extensions of dagelijkse mascara.", icon: "star", duration: "50 min", price: "€ 62" },
        { title: TREATMENTS[3], description: "Epileren, harsen en verven in een vorm die bij je gezicht past, met advies om ze thuis mooi te houden.", icon: "brush", duration: "30 min", price: "€ 34" },
        { title: TREATMENTS[4], description: "Nagels in vorm, verzorgde nagelriemen en een gellak in een zachte kleur naar keuze.", icon: "heart", duration: "60 min", price: "€ 45" },
        { title: TREATMENTS[5], description: "Een ontspannende massage van gezicht, hals en nek met een gua sha-steen en warme olie.", icon: "leaf", duration: "45 min", price: "€ 58" },
      ],
    },
    {
      type: "about",
      id: "studio",
      title: "Een lichte studio, *alle tijd*",
      paragraphs: [
        "Studio Lou is een kleine studio met één behandelkamer, veel daglicht en geen haast. We plannen ruim, zodat er voor en na je behandeling tijd is om rustig te praten.",
        "We werken met milde, huidvriendelijke producten en leggen altijd uit wat we doen en waarom. Liever een eerlijk advies dan een extra potje.",
        "Kom je voor het eerst? Dan starten we met een korte huidanalyse, zodat je behandeling echt bij je past.",
      ],
      image: "about",
      highlights: ["Huidanalyse bij je eerste bezoek", "Eén behandelkamer, nooit druk", "Cadeaubonnen in de studio"],
    },
    {
      type: "statement",
      id: "belofte",
      title: "Geen haast en geen verkooppraatje. *Alleen aandacht* voor jouw huid.",
      note: "Zo werken wij",
    },
    {
      type: "process",
      id: "eerste-bezoek",
      title: "Je eerste *bezoek*",
      intro: "Zo verloopt een afspraak bij Studio Lou, van aanvraag tot nazorg.",
      steps: [
        { title: "Aanvragen", description: "Kies online een behandeling en een moment. We bevestigen je afspraak persoonlijk." },
        { title: "Huidanalyse", description: "We bekijken je huid en bespreken je wensen, je gewoontes en eventuele gevoeligheden." },
        { title: "Behandeling", description: "Lig, adem en laat je verzorgen. We vertellen onderweg wat we doen." },
        { title: "Nazorg", description: "Je krijgt eenvoudig advies mee voor thuis, afgestemd op jouw huid." },
      ],
    },
    {
      type: "packages",
      id: "rituelen",
      title: "Rituelen & *kuren*",
      intro: "Voor wie meer wil dan één moment: combinaties en reeksen met een vaste prijs.",
      items: [
        { name: "Glow-ritueel", price: "€ 135", unit: "per sessie", description: "De signature gezichtsbehandeling, gevolgd door een gua sha-massage van hals en nek.", features: ["Twee behandelingen na elkaar", "Huidanalyse inbegrepen", "Thee en een rustmoment na afloop"], featured: false },
        { name: "Kuur van drie", price: "€ 225", unit: "3 sessies", description: "Drie hydraterende glow-facials, met telkens vier weken ertussen.", features: ["Vaste momenten in je agenda", "Huidanalyse bij start en einde", "Thuisadvies na elke sessie"], featured: true },
        { name: "Lash & brow", price: "€ 89", unit: "per sessie", description: "Lash lift & tint gecombineerd met brow styling, in één afspraak.", features: ["Wimpers en wenkbrauwen samen", "Vorm afgestemd op je gezicht"], featured: false },
      ],
      note: "Cadeaubonnen voor elke behandeling en elk ritueel zijn verkrijgbaar in de studio.",
    },
    {
      type: "gallery",
      id: "sfeer",
      title: "Licht, linnen & *rust*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om te *weten*",
      items: [
        { q: "Wat als ik een gevoelige huid heb?", a: "Vertel het ons vooraf of tijdens de huidanalyse. We passen de producten en de intensiteit van de behandeling aan, en testen bij twijfel eerst op een klein stukje huid." },
        { q: "Hoe lang van tevoren moet ik boeken?", a: "Doordeweeks lukt het vaak binnen een week. Zaterdagen zijn sneller vol, dus plan die liever wat eerder." },
        { q: "Kan ik mijn afspraak verzetten?", a: "Ja, tot 24 uur van tevoren kan dat kosteloos. Laat het ons gewoon weten, dan zoeken we samen een nieuw moment." },
        { q: "Mag ik make-up dragen naar mijn afspraak?", a: "Dat mag: we reinigen je huid altijd eerst. Na een gezichtsbehandeling raden we aan de rest van de dag geen make-up te dragen." },
        { q: "Verkopen jullie cadeaubonnen?", a: "Ja, voor een bedrag naar keuze of voor een specifieke behandeling. Je koopt ze in de studio." },
      ],
    },
    {
      type: "booking",
      id: "boeken",
      title: "Boek je *moment*",
      body: "Kies een behandeling en een moment dat jou past. We bevestigen je afspraak persoonlijk, meestal binnen een werkdag.",
      kind: "appointment",
      options: TREATMENTS,
    },
    {
      type: "hours",
      id: "bezoek",
      title: "Bezoek de *studio*",
      note: "Behandelingen enkel op afspraak. Kom gerust tien minuten vroeger voor een kop thee.",
    },
  ],
  footer: { blurb: "Studio Lou is een kleine huid- en beautystudio in Gent: gezichtsbehandelingen, wimpers, wenkbrauwen en nagels, op afspraak." },
};
