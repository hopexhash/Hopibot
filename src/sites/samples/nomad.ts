import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Nomad template: a fictional travel agency in Ghent that plans trips to
 * measure. Everything here is invented for the demonstration and labelled as such by the demo
 * bar; prices are plain example "from" prices, and there are no reviews, ratings, awards or
 * named people. Trip photographs are named after their place in the menu: art:menu<category>-<item>.
 * The coordinates in the tags are the approximate real coordinates of the places themselves.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

const TRIPS = ["Wallis boven de wolken", "Lago di Braies & Dolomieten", "Everest-regio, Nepal", "Malediven", "Santorini", "El Nido, Palawan", "Serengeti, Tanzania", "Monument Valley", "Lapland onder het noorderlicht", "IJsland, de zuidkust"];

export const sample: SiteSpec = {
  meta: {
    title: "Verte Reizen | Reizen op maat vanuit Gent",
    description: "Verte Reizen stelt reizen op maat samen: bergen, eilanden, wildernis en het hoge noorden. Kies een bestemming en vraag vrijblijvend een reisvoorstel aan.",
    lang: "nl",
    keywords: ["reisbureau Gent", "reizen op maat", "rondreis", "huwelijksreis", "safari", "noorderlicht", "Dolomieten"],
  },
  theme: { template: "service", design: "nomad", variation: 0, primary: "#141729", accent: "#c4502a", mode: "light", font: "Gloock", radius: "soft" },
  business: {
    name: "Verte Reizen",
    tagline: "Reizen op maat, met tijd voor de verte",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 09:30 – 18:00", "Zaterdag: 10:00 – 16:00", "Zondag: Gesloten"],
  },
  images: [
    img("art:menu0-0", "1506905925346-21bda4d32df4", "Besneeuwde bergtoppen steken uit boven een zee van wolken bij zonsondergang", 1920),
    img("art:menu0-1", "1501785888041-af3ef285b470", "Een roeiboot op het turquoise water van een bergmeer tussen de Dolomieten"),
    img("art:menu0-2", "1454496522488-7a8e488e8606", "De besneeuwde piek van de Ama Dablam onder een blauwe lucht in de Himalaya"),
    img("art:menu1-0", "1573843981267-be1999ff37cd", "Paalwoningen boven een turquoise lagune in de Malediven"),
    img("art:menu1-1", "1570077188670-e3a8d69ac5ff", "Witte huizen en blauwe koepels van Oia op Santorini in het avondlicht"),
    img("art:menu1-2", "1531761535209-180857e963b9", "Een baai vol bootjes tussen groene kalksteenrotsen bij El Nido"),
    img("art:menu2-0", "1516426122078-c23e76319801", "Een safarijeep in het hoge gras van de savanne bij zonsondergang"),
    img("art:menu2-1", "1509316785289-025f5b846b35", "Rode zandsteenrotsen in de woestijn van Monument Valley"),
    img("art:menu3-0", "1531366936337-7c912a4589a7", "Groen en paars noorderlicht boven een besneeuwde vlakte"),
    img("art:menu3-1", "1504893524553-b855bce32c67", "Een diepe, bemoste kloof met een rivier in het zuiden van IJsland"),
    img("about", "1527631746610-bca00a040d60", "Een reiziger met een rugzak loopt door een smal straatje met oude gevels"),
    img("art:about2", "1530789253388-582c481c54b0", "Twee reizigers kijken naar luchtballonnen boven de rotsen van Cappadocië"),
    img("sfeer", "1494500764479-0c8f2919a3d8", "Een eenzame boom in een spiegelglad meer onder een paarse avondlucht"),
    img("art:g1", "1523906834658-6e24ef2386f9", "Een gondel vaart onder de Rialtobrug door in Venetië"),
    img("art:g2", "1526392060635-9d6019884377", "De ruïnes van Machu Picchu tussen groene bergen en wolken"),
    img("art:g3", "1528543606781-2f6e6857f318", "Een wandelaar op een hangbrug tussen beboste bergwanden"),
    img("art:g4", "1505228395891-9a51e7e86bf6", "Een wit strand en turquoise golven van bovenaf gezien"),
    img("art:g5", "1470071459604-3b5ec3a7fe05", "Groene kliffen en een kronkelende weg op het eiland Skye bij zonsopgang"),
    img("art:g6", "1539635278303-d4002c07eae3", "Een groepje reizigers met rugzakken lacht samen tussen rotspieken"),
  ],
  hero: {
    eyebrow: "Reizen op maat · vanuit Gent",
    headline: "Ga verder dan de *horizon*",
    subheadline: "Wij stellen reizen samen naar de stilste bergen, de helderste lagunes en de wijdste vlaktes. Op jouw tempo, tot in het kleinste detail geregeld.",
    primaryCta: { label: "Plan je reis", href: "#aanvragen" },
    secondaryCta: { label: "Bekijk de bestemmingen", href: "#bestemmingen" },
    image: "art:menu0-0",
    layout: "fullbleed",
  },
  sections: [
    {
      type: "menu",
      id: "bestemmingen",
      title: "Waar wil je *naartoe*?",
      intro: "Een kleine, zorgvuldige selectie reizen die we door en door kennen. Filter op reisvorm, open een reis en vraag ze met één klik aan: we passen elke reis aan op jouw data en wensen.",
      categories: [
        {
          name: "Bergen",
          items: [
            { name: TRIPS[0], description: "Wandelen tussen de vierduizenders van Zermatt en Saas-Fee, met nachten in berghutten en kleine chalethotels.", price: "€ 1.890", tags: ["8 dagen", "46°N · 7°O"] },
            { name: TRIPS[1], description: "Een rondreis langs de bergmeren en passen van de Dolomieten, met de auto en te voet.", price: "€ 1.450", tags: ["7 dagen", "46°N · 12°O"] },
            { name: TRIPS[2], description: "Een trektocht door de Khumbu-vallei met lokale gidsen, theehuizen en uitzicht op de Ama Dablam.", price: "€ 3.250", tags: ["16 dagen", "27°N · 86°O"] },
          ],
        },
        {
          name: "Eilanden",
          items: [
            { name: TRIPS[3], description: "Een villa boven de lagune, snorkelen bij het huisrif en niets op de agenda.", price: "€ 3.690", tags: ["10 dagen", "3°N · 73°O"] },
            { name: TRIPS[4], description: "Eilandhoppen in de Cycladen, met een kamer met uitzicht op de caldera als sluitstuk.", price: "€ 1.290", tags: ["9 dagen", "36°N · 25°O"] },
            { name: TRIPS[5], description: "Met een bangka langs lagunes en verborgen stranden in de Bacuit-baai.", price: "€ 2.390", tags: ["14 dagen", "11°N · 119°O"] },
          ],
        },
        {
          name: "Wildernis",
          items: [
            { name: TRIPS[6], description: "Game drives in de Serengeti en de Ngorongoro-krater, slapen in tentenkampen op de savanne.", price: "€ 4.150", tags: ["12 dagen", "2°Z · 34°O"] },
            { name: TRIPS[7], description: "Een roadtrip door het zuidwesten van de VS, van Monument Valley tot de canyons van Utah.", price: "€ 2.790", tags: ["15 dagen", "37°N · 110°W"] },
          ],
        },
        {
          name: "Hoge noorden",
          items: [
            { name: TRIPS[8], description: "Sneeuwschoenwandelen, een huskytocht en nachten in een glazen hut onder de poolhemel.", price: "€ 2.190", tags: ["6 dagen", "68°N · 27°O"] },
            { name: TRIPS[9], description: "Een rondrit langs watervallen, gletsjers en zwarte stranden met een huurauto.", price: "€ 1.990", tags: ["8 dagen", "63°N · 19°W"] },
          ],
        },
      ],
      note: "Prijzen zijn voorbeeldprijzen per persoon op basis van twee reizigers, exclusief vluchten. Elke reis wordt op maat samengesteld.",
    },
    {
      type: "about",
      id: "over-ons",
      title: "Reizen met *tijd* voor de verte",
      paragraphs: [
        "Verte Reizen is een klein reisbureau in Gent voor mensen die liever één plek goed leren kennen dan tien plekken half.",
        "We stellen elke reis samen rond jouw tempo: waar je wil wandelen, waar je wil stilstaan en hoe je het liefst slaapt. Je hebt één vast aanspreekpunt, van het eerste gesprek tot je weer thuis bent.",
      ],
      image: "about",
      highlights: ["Eén vast aanspreekpunt", "Reizen volledig op maat", "Lokale gidsen ter plaatse", "Ook voor huwelijksreizen"],
    },
    {
      type: "services",
      id: "wat-we-regelen",
      title: "Wat we voor je *regelen*",
      intro: "Van het eerste idee tot de terugvlucht: we nemen het plannen uit handen, zodat jij alleen nog hoeft te reizen.",
      items: [
        { title: "Reizen op maat", description: "Een volledig persoonlijke reis rond jouw data, budget en tempo.", icon: "globe" },
        { title: "Rondreizen met de auto", description: "Een uitgestippelde route met huurauto, overnachtingen en tips onderweg.", icon: "car" },
        { title: "Huwelijksreizen", description: "Een reis voor twee, met ruimte voor rust en een paar bijzondere momenten.", icon: "heart" },
        { title: "Trektochten & safari's", description: "Avontuurlijke reizen met ervaren lokale gidsen en kleine kampen.", icon: "sun" },
      ],
    },
    {
      type: "showcase",
      id: "sfeer",
      title: "Waar de weg *ophoudt*, begint de reis",
      body: "We zoeken de plekken op waar het stil wordt: vroeg op pad, laat terug, en altijd met tijd om te kijken.",
      image: "sfeer",
      cta: { label: "Bekijk de bestemmingen", href: "#bestemmingen" },
    },
    {
      type: "process",
      id: "werkwijze",
      title: "Van idee tot *vertrek*",
      intro: "In vier etappes naar een reis die helemaal van jou is.",
      steps: [
        { title: "Kennismaken", description: "We bespreken waar je naartoe wil, wanneer en hoe je graag reist." },
        { title: "Reisvoorstel", description: "Je ontvangt een uitgewerkt voorstel met route, verblijven en een heldere prijs." },
        { title: "Fijnslijpen", description: "We passen het voorstel aan tot alles klopt, en regelen daarna de boekingen." },
        { title: "Onderweg", description: "Je krijgt een reisboek mee en kan ons tijdens de reis altijd bereiken." },
      ],
    },
    {
      type: "statement",
      id: "visie",
      title: "Een goede reis voelt niet *ingepland*, maar is tot in het kleinste detail voorbereid.",
      note: "Zo reizen wij",
    },
    {
      type: "booking",
      id: "aanvragen",
      title: "Vraag je *reisvoorstel* aan",
      body: "Kies een bestemming of vertel ons waar je van droomt. We sturen je binnen enkele werkdagen een vrijblijvend reisvoorstel.",
      kind: "quote",
      options: TRIPS,
    },
    {
      type: "gallery",
      id: "onderweg",
      title: "Onder*weg*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om te *weten*",
      items: [
        { q: "Kan ik een reis uit het overzicht aanpassen?", a: "Altijd. De reizen in het overzicht zijn een vertrekpunt: we passen de duur, de route en de verblijven aan op jouw wensen." },
        { q: "Zijn de vluchten inbegrepen?", a: "De voorbeeldprijzen zijn zonder vluchten. In je reisvoorstel nemen we passende vluchten op, of je boekt ze zelf." },
        { q: "Hoe ver op voorhand moet ik boeken?", a: "Voor de meeste reizen is drie tot zes maanden ruim op tijd. Voor safari's en het hoogseizoen raden we aan iets vroeger te beginnen." },
        { q: "Kan ik langskomen voor een gesprek?", a: "Graag. Maak een afspraak via het formulier, dan plannen we een moment in Gent of een videogesprek." },
      ],
    },
  ],
  footer: { blurb: "Reizen op maat vanuit Gent, met tijd voor de verte." },
};
