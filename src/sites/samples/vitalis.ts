import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Vitalis template: a fictional dental practice for the whole family in
 * Utrecht-Oost. Everything here is invented for the demonstration and labelled as such by the
 * demo bar. It contains no reviews, ratings, awards or numbers presented as facts; prices are
 * plain example prices.
 */

const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Tandartsen Lindehof | Tandarts in Utrecht-Oost",
    description: "Tandartsen Lindehof in Utrecht-Oost: controle, mondhygiëne, vullingen, bleken en onzichtbare beugels. Met uitleg vooraf en een duidelijke begroting.",
    lang: "nl",
    keywords: ["tandarts Utrecht", "tandarts Utrecht-Oost", "mondhygiëne", "onzichtbare beugel", "tanden bleken", "tandartspraktijk"],
  },
  theme: { template: "dental", design: "vitalis", variation: 0, primary: "#0c1e3c", accent: "#2a5bd7", mode: "light", font: "Sora", radius: "soft" },
  business: {
    name: "Tandartsen Lindehof",
    tagline: "Heldere mondzorg voor het hele gezin",
    phone: null,
    email: null,
    address: null,
    city: "Utrecht",
    mapsUrl: null,
    openingHours: ["Maandag: 08:00 – 17:30", "Dinsdag: 08:00 – 17:30", "Woensdag: 08:00 – 17:30", "Donderdag: 08:00 – 20:00", "Vrijdag: 08:00 – 16:00", "Zaterdag: Gesloten", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1629909615184-74f495363b67", "Lichte behandelkamer met een aquablauwe tandartsstoel bij grote ramen", 1920),
    img("about", "1606811841689-23dfddce3e95", "Tandarts legt een patiënte in de stoel uit wat er op het scherm te zien is"),
    img("art:svc0", "1588776813677-77aaf5595b83", "Tandarts met loepbril en mondkapje bij een controle"),
    img("art:svc1", "1606265752439-1f18756aa5fc", "Mondhygiënist met mondkapje houdt een spiegeltje en sonde vast"),
    img("art:svc2", "1606811971618-4486d14f3f99", "Close-up van een gebit dat met spiegeltje en sonde wordt nagekeken"),
    img("art:svc3", "1580489944761-15a19d654956", "Glimlachende vrouw in een wit shirt tegen een lichte achtergrond"),
    img("art:svc4", "1564420228450-d9a5bc8d6565", "Handen houden doorzichtige aligners en een bewaardoosje omhoog"),
    img("art:svc5", "1600170311833-c2cf5280ce49", "Hand in handschoen wijst een 3D-scan van een gebit aan op een tablet"),
    img("art:team0", "1612349317150-e413f6a5b16d", "Portret van een tandarts met bril in een witte jas"),
    img("art:team1", "1594824476967-48c8b964273f", "Portret van een mondhygiënist in een petrolblauw uniform"),
    img("art:team2", "1622253692010-333f2da6031d", "Portret van een assistent in blauwe kleding met een stethoscoop"),
    img("art:g1", "1629909613654-28e377c37b09", "Ruime behandelkamer met witte kasten en lamellen voor de ramen"),
    img("art:g2", "1519494026892-80bbd2d6fd0d", "Lichte ontvangstbalie met een blauwe wand"),
    img("art:g3", "1445527815219-ecbfec67492e", "Twee witte behandelstoelen in een open, lichte praktijkruimte"),
    img("art:g4", "1607613009820-a29f7bb81c04", "Bamboe tandenborstels in een glas naast een takje eucalyptus"),
  ],
  hero: {
    eyebrow: "Tandartsenpraktijk in Utrecht-Oost",
    headline: "Een gezond gebit begint met een *goed gesprek*",
    subheadline: "Tandartsen Lindehof is een praktijk voor het hele gezin. U krijgt uitleg vóór elke behandeling, een begroting op papier en, als u dat wilt, gewoon even bedenktijd.",
    primaryCta: { label: "Afspraak aanvragen", href: "#afspraak" },
    secondaryCta: { label: "Bekijk de tarieven", href: "#tarieven" },
    image: "hero",
    layout: "split",
  },
  sections: [
    {
      type: "services",
      id: "behandelingen",
      title: "Behandelingen, *stap voor stap* uitgelegd",
      intro: "Kies een behandeling voor wat u kunt verwachten, hoe lang het duurt en wat het ongeveer kost. Twijfelt u? Dan kijken we eerst samen.",
      items: [
        { title: "Periodieke controle", description: "We bekijken uw tanden, kiezen en tandvlees, maken zo nodig een foto en bespreken wat we zien. Geen haast: vragen stellen mag altijd.", icon: "check", price: "€ 29,50", duration: "20 minuten" },
        { title: "Mondhygiëne", description: "Tandsteen en verkleuringen verwijderen, het tandvlees meten en praktisch advies voor thuis. Op een tempo dat voor u prettig is.", icon: "drop", price: "vanaf € 48,30", duration: "15–45 minuten" },
        { title: "Witte vullingen", description: "Gaatjes herstellen we met composiet in de kleur van uw eigen tand. We verdoven alleen als u dat wilt en leggen vooraf uit wat we gaan doen.", icon: "tooth", price: "vanaf € 62", duration: "30–60 minuten" },
        { title: "Tanden bleken", description: "Bleken onder begeleiding, met op maat gemaakte bitjes voor thuis. Eerst een controle, zodat we zeker weten dat bleken bij u past.", icon: "spark", price: "€ 395", duration: "2 afspraken" },
        { title: "Onzichtbare beugel", description: "Scheve tanden rechtzetten met doorzichtige aligners. Na een 3D-scan ziet u vooraf hoe uw gebit stap voor stap verandert.", icon: "shield", price: "vanaf € 2.450", duration: "6–18 maanden" },
        { title: "Kronen en bruggen", description: "Een sterk beschadigde tand herstellen met een porseleinen kroon. U krijgt vooraf een begroting en weet wat uw verzekering vergoedt.", icon: "award-free", price: "vanaf € 640", duration: "2–3 afspraken" },
      ],
    },
    {
      type: "about",
      id: "praktijk",
      title: "Een praktijk die *eerst luistert*",
      paragraphs: [
        "Bij Tandartsen Lindehof begint elke behandeling met een gesprek. We laten u zien wat we zien, op het scherm naast de stoel, en leggen uit welke keuzes er zijn.",
        "De praktijk is licht en rustig ingericht, met drie behandelkamers op de begane grond. Kinderen komen mee met hun ouders, en wie spannend vindt om te komen, plant gewoon een extra lange eerste afspraak.",
      ],
      image: "about",
      highlights: ["Uitleg vóór elke behandeling", "Begroting vooraf op papier", "Rolstoeltoegankelijk", "Donderdag open tot 20:00"],
    },
    {
      type: "menu",
      id: "tarieven",
      title: "Tarieven zonder *kleine lettertjes*",
      intro: "De belangrijkste behandelingen op een rij. Voor alles boven € 250 ontvangt u vooraf een begroting die u rustig thuis kunt bekijken.",
      categories: [
        {
          name: "Controle & preventie",
          items: [
            { name: "Periodieke controle", description: "Inclusief advies en verslag", price: "€ 29,50" },
            { name: "Röntgenfoto (bitewing)", description: "Per foto, alleen als het nodig is", price: "€ 21,40" },
            { name: "Mondhygiëne, per 15 minuten", description: "Reinigen en tandvlees meten", price: "€ 48,30" },
            { name: "Fluoridebehandeling", description: "Extra bescherming van het glazuur", price: "€ 22,80" },
          ],
        },
        {
          name: "Herstel",
          items: [
            { name: "Witte vulling, één vlak", description: "Composiet in tandkleur", price: "€ 62,00" },
            { name: "Witte vulling, drie vlakken", description: "Composiet in tandkleur", price: "€ 118,50" },
            { name: "Wortelkanaalbehandeling", description: "Per kanaal, exclusief foto's", price: "vanaf € 160" },
            { name: "Porseleinen kroon", description: "Exclusief techniekkosten", price: "vanaf € 640" },
          ],
        },
        {
          name: "Esthetiek",
          items: [
            { name: "Bleken, thuisbehandeling", description: "Bitjes op maat en gel voor drie weken", price: "€ 395" },
            { name: "Composiet facing", description: "Per tand, in één afspraak", price: "vanaf € 210" },
            { name: "Polijsten en vlekken verwijderen", description: "Bij mondhygiëne", price: "€ 32,50" },
          ],
        },
        {
          name: "Orthodontie",
          items: [
            { name: "Intake en 3D-scan", description: "Met uitleg over het behandelplan", price: "€ 85" },
            { name: "Onzichtbare beugel", description: "Totaalprijs, inclusief controles", price: "vanaf € 2.450" },
            { name: "Retentiebeugel", description: "Vaste draad achter de tanden", price: "€ 145" },
          ],
        },
      ],
      note: "Voorbeeldtarieven 2026. Techniekkosten (zoals voor een kroon) worden apart berekend en staan altijd op uw begroting.",
    },
    {
      type: "features",
      id: "zorg",
      title: "Zo houden we het *rustig*",
      intro: "Geen beloftes over wonderen, wel duidelijke afspraken over hoe we met u omgaan.",
      items: [
        { title: "Eerst uitleg, dan de stoel", description: "U hoort wat we zien en welke keuzes er zijn, voordat we iets doen.", icon: "chat" },
        { title: "Begroting op papier", description: "Bij grotere behandelingen krijgt u de kosten vooraf mee naar huis.", icon: "check" },
        { title: "Tijd voor spanning", description: "Vindt u de tandarts spannend? Dan plannen we ruimer en spreken we een stopteken af.", icon: "heart" },
        { title: "'s Avonds terecht", description: "Op donderdag is de praktijk open tot 20:00, handig naast werk of school.", icon: "clock" },
      ],
    },
    {
      type: "team",
      id: "team",
      title: "Wie u in de praktijk *ontmoet*",
      intro: "Een klein team, zodat u bij elke afspraak een bekend gezicht ziet.",
      members: [
        { name: "Joris Hendriks", role: "Tandarts", bio: "Neemt graag de tijd voor uitleg en is gericht op kronen, bruggen en herstel van versleten gebitten.", image: "art:team0" },
        { name: "Mila Kartosen", role: "Mondhygiënist", bio: "Begeleidt volwassenen en kinderen bij de dagelijkse verzorging, met praktische tips in plaats van een preek.", image: "art:team1" },
        { name: "Daan Pinas", role: "Preventieassistent", bio: "Uw eerste aanspreekpunt aan de balie en in de stoel, voor controles, fluoride en vragen over afspraken.", image: "art:team2" },
      ],
    },
    {
      type: "process",
      id: "eerste-bezoek",
      title: "Uw eerste bezoek",
      intro: "Nieuw bij Lindehof? Zo ziet uw eerste afspraak eruit.",
      steps: [
        { title: "Aanmelden", description: "Vraag een afspraak aan via het formulier. We bellen u terug om een moment te kiezen." },
        { title: "Kennismaken", description: "We bespreken uw wensen, eerdere ervaringen en eventuele klachten. U bepaalt het tempo." },
        { title: "Onderzoek", description: "Een complete controle, zo nodig met foto's, die we samen op het scherm bekijken." },
        { title: "Plan en begroting", description: "U krijgt een helder behandelplan mee naar huis, met de kosten erbij." },
      ],
    },
    { type: "gallery", id: "impressie", title: "Een kijkje in de *praktijk*", images: ["art:g1", "art:g2", "art:g3", "art:g4"] },
    {
      type: "faq",
      id: "vragen",
      title: "Veelgestelde vragen",
      items: [
        { q: "Neemt de praktijk nieuwe patiënten aan?", a: "Ja. Vraag een afspraak aan via het formulier en kies 'Kennismaking nieuwe patiënt'. We bellen u terug om een moment af te spreken." },
        { q: "Wordt mijn behandeling vergoed?", a: "Voor kinderen tot 18 jaar valt de meeste tandzorg onder de basisverzekering. Volwassenen hebben een aanvullende tandartsverzekering nodig. Op uw begroting ziet u per behandeling de kosten, zodat u het bij uw verzekeraar kunt navragen." },
        { q: "Ik vind de tandarts erg spannend. Kan ik toch komen?", a: "Zeker. Geef het aan bij uw aanvraag. We plannen dan een langere eerste afspraak zonder behandeling, en spreken een stopteken af voor later." },
        { q: "Wat doe ik bij pijn buiten openingstijden?", a: "Buiten openingstijden verwijst ons antwoordbandje u naar de tandartsenspoeddienst in de regio Utrecht." },
        { q: "Kan ik mijn afspraak verzetten?", a: "Dat kan tot 24 uur van tevoren, kosteloos. Bij later afzeggen kunnen we de gereserveerde tijd in rekening brengen." },
      ],
    },
    {
      type: "booking",
      id: "afspraak",
      title: "Vraag een *afspraak* aan",
      body: "Kies een behandeling en een moment dat u uitkomt. We bellen u terug om de afspraak te bevestigen.",
      kind: "appointment",
      options: ["Kennismaking nieuwe patiënt", "Periodieke controle", "Mondhygiëne", "Klacht of pijn", "Tanden bleken", "Onzichtbare beugel"],
    },
    { type: "hours", id: "bereikbaarheid", title: "Openingstijden en *bereikbaarheid*", note: "De praktijk ligt op de begane grond en is goed bereikbaar met een rolstoel of kinderwagen. Parkeren kan in de straat." },
  ],
  footer: { blurb: "Tandartsen Lindehof: heldere mondzorg voor het hele gezin in Utrecht-Oost, met uitleg vooraf en een begroting op papier." },
};
