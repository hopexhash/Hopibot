import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Pulse Club template: an invented training club in Antwerpen. Everything
 * here is made up for the demonstration and labelled as such by the demo bar: prices are plain
 * example prices and the coaches are invented people. No reviews, ratings, awards or numbers
 * about members. Service photographs are named after their place in the list: art:svc<n>.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "PULSE Club | Kracht, boksen & personal training in Antwerpen",
    description: "Trainingsclub in Antwerpen: open gym, krachttraining in kleine groepen, boksconditie en personal training. Open van vroeg tot laat. Plan een gratis proeftraining.",
    lang: "nl",
    keywords: ["sportschool Antwerpen", "personal training Antwerpen", "krachttraining", "boksen", "small group training", "proeftraining"],
  },
  theme: { template: "corporate", design: "pulseclub", variation: 0, primary: "#0b0b0b", accent: "#ccff00", mode: "dark", font: "Unbounded", radius: "sharp" },
  business: {
    name: "PULSE Club",
    tagline: "Trainen met hartslag",
    phone: null,
    email: null,
    address: null,
    city: "Antwerpen",
    mapsUrl: null,
    openingHours: ["Maandag – Vrijdag: 06:00 – 23:00", "Zaterdag: 08:00 – 20:00", "Zondag: 08:00 – 18:00"],
  },
  images: [
    img("hero", "1526506118085-60ce8714f8c5", "Een sporter trekt zich op aan de stang, van achteren gezien in zwart-wit", 1920),
    img("club", "1534438327276-14e5300c3a48", "Rijen dumbbells in een lichte trainingszaal met een sporter op de achtergrond"),
    img("art:about2", "1590487988256-9ed24133863e", "Een squatrek voor een raampartij in een industriële trainingsruimte"),
    img("art:svc0", "1517836357463-d25dfeac3438", "Een sporter pakt een halter op van de rubberen vloer"),
    img("art:svc1", "1541534741688-6078c6bfb5c5", "Een sporter drukt een halter boven het hoofd in een squatrek"),
    img("art:svc2", "1517438322307-e67111335449", "Bokstraining op de pads met een coach"),
    img("art:svc3", "1571019614242-c5c5dee9f50b", "Een coach begeleidt een sporter bij push-ups op de trainingsvloer"),
    img("art:svc4", "1518611012118-696072aa579a", "Sporters doen oefeningen op matten in een zaal met grote ramen"),
    img("art:svc5", "1599058917765-a780eda07a3e", "Een sporter werkt met battle ropes in een overdekte ruimte"),
    img("coach1", "1550345332-09e3ac987658", "Een sporter met een halter op de schouders, in zwart-wit"),
    img("coach2", "1567013127542-490d757e51fc", "Een sporter tilt een kettlebell op in een trainingszaal"),
    img("coach3", "1548690312-e3b507d8c110", "Een sporter met een battle rope over de schouder"),
    img("coach4", "1611672585731-fa10603fb9e0", "Een sporter met een koptelefoon naast het dumbbellrek in een donkere gym"),
    img("vloer", "1599058945522-28d584b6f0ff", "Een sporter rust uit tegen een hoge betonnen muur na een training buiten"),
    img("art:g1", "1599058917212-d750089bc07e", "Battle ropes op de vloer van een lange trainingshal"),
    img("art:g2", "1583454110551-21f2fa2afe61", "Een hand pakt een dumbbell uit het rek"),
    img("art:g3", "1576678927484-cc907957088c", "Een lange rij dumbbells in een rek"),
    img("art:g4", "1593079831268-3381b0db4a77", "Een donkere trainingsvloer met belijning en apparaten"),
    img("art:g5", "1549060279-7e168fcee0c2", "Een hand op de halterstang bij een gewichtsschijf"),
    img("art:g6", "1605296867724-fa87a8ef53fd", "Een sporter staat klaar voor een deadlift in een donkere zaal"),
  ],
  hero: {
    eyebrow: "Trainingsclub · Antwerpen",
    headline: "Hier telt *elke rep*",
    subheadline: "Krachttraining, boksconditie en personal training in een club zonder poespas. Kleine groepen, coaches die je techniek zien en een vloer die open is van vroeg tot laat.",
    primaryCta: { label: "Plan een proeftraining", href: "#proeftraining" },
    secondaryCta: { label: "Bekijk de tarieven", href: "#lidmaatschap" },
    image: "hero",
    layout: "fullbleed",
    note: "Eerste training op ons",
  },
  sections: [
    {
      type: "statement",
      id: "manifest",
      title: "Geen spiegels vol selfies. Wel *coaches die meekijken*, muziek die duwt en mensen die terugkomen.",
      note: "Zo trainen wij",
    },
    {
      type: "services",
      id: "trainen",
      title: "Train *jouw* stijl",
      intro: "Zes manieren om te trainen, van vrij op de vloer tot één op één met een coach. Combineer zoals het in je week past.",
      items: [
        { title: "Open gym", description: "Vrije toegang tot de vloer: racks, platforms, dumbbells en een sledbaan. Train op je eigen schema.", icon: "bolt", price: null, duration: "Hele dag" },
        { title: "Strength Club", description: "Kracht in groepjes van maximaal zes, met een coach die je gewichten bijhoudt en je techniek scherp houdt.", icon: "chart", price: null, duration: "60 min" },
        { title: "Boks & conditie", description: "Pads, zakken en intervallen. Eerst de techniek, daarna gaan we diep.", icon: "flame", price: null, duration: "45 min" },
        { title: "Personal training", description: "Eén op één, met een plan op maat en een coach die elke herhaling ziet.", icon: "user", price: "€ 65", duration: "60 min" },
        { title: "Mobility & herstel", description: "Rustiger tempo: soepel worden, herstellen en blessures voor zijn.", icon: "leaf", price: null, duration: "45 min" },
        { title: "Duo training", description: "Samen met een maatje trainen onder begeleiding van één coach. Dubbel zo leuk, half zo vrijblijvend.", icon: "heart", price: "€ 80", duration: "60 min" },
      ],
    },
    {
      type: "about",
      id: "club",
      title: "Een club, *geen fabriek*",
      paragraphs: [
        "PULSE is een trainingsclub op het Eilandje voor mensen die serieus willen trainen zonder dat het serieus voelt. Geen rijen loopbanden, wel een vloer om op te bouwen.",
        "Onze coaches staan op de vloer, niet achter een balie. Ze kennen je naam, je schema en je beste lift, en sturen bij waar dat nodig is. Of je nu voor het eerst een halter oppakt of al jaren traint.",
      ],
      image: "club",
      highlights: ["Kleine groepen", "Coaches op de vloer", "Kleedkamers & douches", "Open van vroeg tot laat"],
    },
    {
      type: "packages",
      id: "lidmaatschap",
      title: "Word *lid*",
      intro: "Drie lidmaatschappen, maandelijks opzegbaar. Begin met een gratis proeftraining en kies daarna.",
      items: [
        { name: "Flex", price: "€ 39", unit: "per maand", description: "Voor wie zelfstandig traint en de vloer wil gebruiken wanneer het past.", features: ["Open gym, 7 dagen per week", "Intake met een coach", "Kleedkamers & douches"], featured: false },
        { name: "Club", price: "€ 59", unit: "per maand", description: "Het volledige ritme van de club: vrij trainen en alle groepstrainingen.", features: ["Alles uit Flex", "Onbeperkt Strength Club", "Onbeperkt Boks & conditie", "Mobility & herstel"], featured: true },
        { name: "Coach", price: "€ 149", unit: "per maand", description: "Voor wie sneller resultaat wil, met een vaste coach naast je.", features: ["Alles uit Club", "4 personal trainings per maand", "Persoonlijk trainingsschema", "Maandelijkse voortgangscheck"], featured: false },
      ],
      note: "Inschrijfkosten € 25. Studenten trainen met 15% korting op vertoon van een geldige studentenkaart.",
    },
    {
      type: "team",
      id: "coaches",
      title: "Je *coaches*",
      intro: "Vier coaches, vier specialisaties. Je traint met wie het best bij je doel past.",
      members: [
        { name: "Jana Wouters", role: "Head coach kracht", bio: "Bouwt je squat, bench en deadlift op met geduld en een scherp oog voor techniek.", image: "coach1" },
        { name: "Youssef Benali", role: "Boksen & conditie", bio: "Geeft de bokslessen en zorgt dat je na 45 minuten weet wat conditie betekent.", image: "coach2" },
        { name: "Lotte Peeters", role: "Mobility & herstel", bio: "Helpt je soepeler bewegen en sterker terugkomen na een blessure.", image: "coach3" },
        { name: "Ruben De Clercq", role: "Personal training", bio: "Maakt je plan op maat en houdt je week na week aan je doelen.", image: "coach4" },
      ],
    },
    {
      type: "hours",
      id: "rooster",
      title: "Open van *vroeg* tot laat",
      note: "Groepstrainingen vinden plaats binnen deze uren. Het actuele lesrooster krijg je bij je proeftraining.",
    },
    {
      type: "showcase",
      id: "vloer",
      title: "Kom de vloer *voelen*",
      body: "Loop binnen tijdens de openingsuren of plan een proeftraining: een coach laat je alles zien en traint een eerste keer met je mee.",
      image: "vloer",
      cta: { label: "Plan een proeftraining", href: "#proeftraining" },
    },
    {
      type: "process",
      id: "starten",
      title: "Zo *start* je",
      intro: "Van eerste kennismaking tot je eigen ritme, in vier stappen.",
      steps: [
        { title: "Proeftraining", description: "Je traint een keer gratis mee en ziet hoe het er bij ons aan toe gaat." },
        { title: "Intake", description: "Een coach bespreekt je doelen, je ervaring en eventuele blessures." },
        { title: "Je eerste schema", description: "Je krijgt een plan dat past bij je week en je niveau." },
        { title: "Trainen & bijsturen", description: "We kijken regelmatig samen terug en passen je schema aan." },
      ],
    },
    {
      type: "gallery",
      id: "beelden",
      title: "Op de *vloer*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Vragen voor je *start*",
      items: [
        { q: "Ik heb nog nooit met gewichten getraind. Kan ik toch beginnen?", a: "Zeker. Tijdens de intake kijken we naar je ervaring, en in de eerste weken leer je de basisbewegingen rustig aan onder begeleiding." },
        { q: "Hoe lang loopt een lidmaatschap?", a: "Alle lidmaatschappen lopen per maand en zijn maandelijks opzegbaar. Je zit nergens aan vast." },
        { q: "Moet ik groepstrainingen vooraf reserveren?", a: "Ja, de groepen zijn klein. Na je proeftraining krijg je toegang tot het lesrooster en reserveer je je plek." },
        { q: "Wat neem ik mee naar mijn proeftraining?", a: "Sportkleding, schone schoenen voor binnen, een handdoek en een drinkfles. Kleedkamers en douches zijn er." },
        { q: "Kan ik personal training combineren met een ander lidmaatschap?", a: "Ja. Losse personal trainings kun je bij elk lidmaatschap bijboeken, of je kiest voor het Coach-lidmaatschap." },
      ],
    },
    {
      type: "booking",
      id: "proeftraining",
      title: "Plan je *proeftraining*",
      body: "Laat weten wanneer je wilt komen en wat je wilt proberen. We bevestigen je proeftraining binnen een werkdag.",
      kind: "appointment",
      options: ["Open gym", "Strength Club", "Boks & conditie", "Personal training", "Mobility & herstel", "Duo training"],
    },
  ],
  footer: { blurb: "Trainingsclub op het Eilandje in Antwerpen. Kracht, boksconditie en personal training, van vroeg tot laat." },
};
