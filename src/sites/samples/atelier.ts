import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Atelier template: a fictional architecture studio in Rotterdam. Everything
 * here is invented for the demonstration and labelled as such by the demo bar; it contains no
 * reviews, awards, client names, built projects presented as fact or named people.
 */

const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Ruim Architecten | Architectuur en interieur in Rotterdam",
    description: "Ruim Architecten ontwerpt woonhuizen, verbouwingen, transformaties en interieurs in en rond Rotterdam: van kavelstudie tot bouwbegeleiding.",
    lang: "nl",
    keywords: ["architect Rotterdam", "architectenbureau", "woonhuis ontwerpen", "verbouwing architect", "interieurarchitect", "kavelstudie"],
  },
  theme: { template: "realestate", design: "atelier", variation: 0, primary: "#111111", accent: "#d93a1c", mode: "light", font: "Schibsted Grotesk", radius: "sharp" },
  business: {
    name: "Ruim Architecten",
    tagline: "Architectuur en interieur met aandacht voor licht, maat en materiaal",
    phone: null,
    email: null,
    address: null,
    city: "Rotterdam",
    mapsUrl: null,
    openingHours: ["Maandag – Vrijdag: 09:00 – 17:30", "Zaterdag: Op afspraak", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1479839672679-a46483c0e7c8", "Gestapelde witte woonvolumes met diepe loggia's tegen een lichte lucht", 1920),
    img("about", "1503387762-592deb58ef4e", "Een ontwerper tekent met potlood en liniaal een plattegrond op de tekentafel"),
    img("art:svc0", "1600566753190-17f0baa2a6c3", "Woonhuis met een houten gevel, een zwarte plint en een grote glazen pui"),
    img("art:svc1", "1517581177682-a085bb7ffb15", "Interieur tijdens een verbouwing, met open wanden en zichtbare constructie"),
    img("art:svc2", "1600607686527-6fb886090705", "Strak interieur met een kookeiland, eiken kasten en een open trap"),
    img("art:svc3", "1459679749680-18eb1eb37418", "Rij historische koopmanshuizen die weerspiegelen in het water"),
    img("art:svc4", "1460574283810-2aab119d8511", "Gestapelde witte betonnen balkons van een woongebouw"),
    img("art:svc5", "1581092160562-40aa08e78837", "Bovenaanzicht van iemand die schetsen en tekeningen uitwerkt aan een werktafel"),
    img("art:g1", "1600607688969-a5bfcd646154", "Moderne woning met zwarte gevels en een oude boom in de tuin"),
    img("art:g2", "1497604401993-f2e922e5cb0a", "Witte gevelpanelen in een golvend patroon, van dichtbij"),
    img("art:g3", "1542889601-399c4f3a8402", "Ruwe betonnen ruimte met een lange houten bank onder een open plafond"),
    img("art:g4", "1523217582562-09d0def993a6", "Wit gestucte woning met kleine ramen en een pad door het gras"),
    img("art:g5", "1488972685288-c3fd157d7c7a", "Diagonale balkonplaten van een woongebouw tegen de lucht, scherp in licht en schaduw"),
    img("art:g6", "1600573472550-8090b5e0745e", "Zwevende trap achter een glazen gevel met zicht op het zwembad"),
    img("show", "1600585154526-990dced4db0d", "Donkere gevel met houten lamellen en een verlichte entree in de avond", 1920),
  ],
  hero: {
    eyebrow: "Architectuur & interieur",
    headline: "Ruimte die *klopt*, tot in de kleinste maat",
    subheadline: "Ruim Architecten ontwerpt woonhuizen, verbouwingen en interieurs in en rond Rotterdam — van de eerste schets aan uw keukentafel tot de laatste detailtekening op de bouwplaats.",
    primaryCta: { label: "Plan een kennismaking", href: "#intake" },
    secondaryCta: { label: "Bekijk het werk", href: "#werk" },
    image: "hero",
    layout: "split",
    note: "Sfeerbeeld",
  },
  sections: [
    {
      type: "services",
      id: "werkvelden",
      title: "Werkvelden",
      intro: "Wij werken aan opgaven die klein genoeg zijn om persoonlijk te blijven en groot genoeg om echt iets te veranderen. Elk werkveld begint bij dezelfde vraag: hoe wilt u er leven of werken?",
      items: [
        { title: "Woonhuizen", description: "Nieuwbouw van vrijstaande woningen, ontworpen vanuit het kavel, de zon en de manier waarop u wilt wonen — niet vanuit een catalogus.", icon: "home", duration: "Nieuwbouw", price: null },
        { title: "Verbouw & uitbreiding", description: "Een aanbouw, een nieuwe kap of een woning die opnieuw wordt ingedeeld. We zoeken de ingreep die het meeste licht en ruimte oplevert.", icon: "tool", duration: "Bestaande bouw", price: null },
        { title: "Interieurarchitectuur", description: "Keukens, trappen, kasten en vaste inrichting als één geheel met het gebouw ontworpen, tot en met de werktekening voor de maker.", icon: "ruler", duration: "Interieur", price: null },
        { title: "Restauratie", description: "Zorgvuldig werk aan historische panden en monumenten: bouwhistorie respecteren en tegelijk een huis maken waarin het nu prettig wonen is.", icon: "key", duration: "Monumenten", price: null },
        { title: "Transformatie", description: "Leegstaande bedrijfsruimte, een kerk of een oud schoolgebouw ombouwen tot woningen of werkplekken, met behoud van wat het gebouw bijzonder maakt.", icon: "spark", duration: "Herbestemming", price: null },
        { title: "Kavelstudie", description: "Voordat u een kavel of pand koopt: wat mag er, wat past er en wat kost het ongeveer? Een compacte studie met schetsen en een eerste kostenraming.", icon: "chart", duration: "Vooraf", price: "€ 1.450" },
      ],
    },
    {
      type: "about",
      id: "studio",
      title: "Een klein bureau voor *grote* zorgvuldigheid",
      paragraphs: [
        "Wij geloven dat een goed gebouw begint met goed luisteren: naar de bewoners, naar de plek en naar wat er al staat. Pas daarna pakken we het potlood.",
        "Ruim is bewust klein gehouden. U werkt van de eerste schets tot de oplevering met dezelfde architect, die uw project kent tot in de details en weet waarom elke keuze is gemaakt.",
        "We tekenen met de hand en in 3D, bouwen maquettes van karton en hout en nemen u mee naar materialen die u kunt aanraken voordat ze worden besteld.",
      ],
      image: "about",
      highlights: ["Eén vaste architect van schets tot oplevering", "Maquettes en materiaalproeven bij elk ontwerp", "Kostenbewust ontwerpen vanaf de eerste schets", "Begeleiding van vergunning tot bouwplaats"],
    },
    {
      type: "gallery",
      id: "werk",
      title: "Geselecteerd *werk*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "statement",
      id: "houding",
      title: "Wij ontwerpen niet voor de foto, maar voor *het licht om half acht* op een dinsdagochtend in november.",
      note: "Uitgangspunt",
    },
    {
      type: "process",
      id: "werkwijze",
      title: "Werkwijze",
      intro: "Elk project doorloopt dezelfde heldere fasen. Na elke fase beslist u of we verdergaan, zodat u nooit voor verrassingen komt te staan.",
      steps: [
        { title: "Kennismaking", description: "We bezoeken u op de plek zelf, luisteren naar uw wensen en spreken af wat u van ons kunt verwachten." },
        { title: "Schetsontwerp", description: "Varianten in schetsen en maquettes, met een eerste kostenindicatie per richting. Samen kiezen we er één." },
        { title: "Definitief ontwerp", description: "Plattegronden, gevels, materialen en details worden uitgewerkt tot een ontwerp waarop u kunt bouwen." },
        { title: "Vergunning", description: "Wij verzorgen de aanvraag omgevingsvergunning en het overleg met gemeente en welstand." },
        { title: "Bouwbegeleiding", description: "Wij helpen bij de keuze van een aannemer en bewaken op de bouwplaats dat er wordt gebouwd wat is getekend." },
      ],
    },
    {
      type: "showcase",
      id: "materiaal",
      title: "Hout, steen en *daglicht*",
      body: "Wij kiezen materialen die mooier worden met de jaren en details die eerlijk laten zien hoe iets in elkaar zit. Weinig middelen, zorgvuldig toegepast.",
      image: "show",
      cta: { label: "Plan een kennismaking", href: "#intake" },
    },
    {
      type: "features",
      id: "principes",
      title: "Waar u op kunt rekenen",
      intro: "Geen beloftes over prijzen van anderen of opleverdata die we niet zelf in de hand hebben, wel over de manier waarop wij werken.",
      items: [
        { title: "Eén aanspreekpunt", description: "Uw architect blijft van eerste schets tot oplevering dezelfde persoon, ook als er specialisten meedenken.", icon: "user" },
        { title: "Kosten vanaf het begin", description: "Bij elke ontwerpstap hoort een kostenindicatie. Zo blijft het ontwerp in verhouding tot uw budget.", icon: "chart" },
        { title: "Tastbaar ontwerpen", description: "Maquettes en echte materiaalmonsters, zodat u ruimte en materiaal kunt beoordelen voordat er gebouwd wordt.", icon: "ruler" },
        { title: "Heldere fasen", description: "Na elke fase beslist u of we verdergaan. U betaalt alleen voor de fasen waarvoor u opdracht geeft.", icon: "check" },
      ],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Vragen",
      items: [
        { q: "Wat kost een architect?", a: "Dat hangt af van de omvang en de fasen waarvoor u ons inschakelt. Na de kennismaking ontvangt u een voorstel met een vaste prijs per fase, zodat u vooraf weet waar u aan toe bent." },
        { q: "Werken jullie ook aan kleine projecten?", a: "Ja. Een slimme aanbouw of een nieuwe trap en keuken als één ontwerp kan een huis meer veranderen dan een grote verbouwing. Vertel ons wat u van plan bent." },
        { q: "Regelen jullie de omgevingsvergunning?", a: "Ja. Wij stellen de tekeningen op, dienen de aanvraag in en voeren het overleg met de gemeente en de welstandscommissie." },
        { q: "Kunnen jullie ook een aannemer zoeken?", a: "Wij vragen op basis van het bestek offertes op bij aannemers die bij uw project passen, vergelijken ze met u en begeleiden de bouw." },
        { q: "Hoe ver van Rotterdam werken jullie?", a: "Vooral in Rotterdam en de regio Zuid-Holland. Voor een bijzondere opgave verder weg gaan we graag in gesprek." },
      ],
    },
    {
      type: "booking",
      id: "intake",
      title: "Plan een *kennismaking*",
      body: "Vertel kort wat u van plan bent en waar het om gaat. We nemen binnen twee werkdagen contact op om een eerste gesprek op locatie te plannen.",
      kind: "quote",
      options: ["Nieuwbouw woonhuis", "Verbouwing of uitbreiding", "Interieur", "Restauratie", "Transformatie", "Kavelstudie"],
    },
    {
      type: "hours",
      id: "atelier",
      title: "Het atelier",
      note: "Ons atelier is op werkdagen geopend. Op zaterdag ontvangen we u op afspraak, bijvoorbeeld om samen maquettes en materialen te bekijken.",
    },
  ],
  footer: { blurb: "Ruim Architecten — architectuur en interieur voor woonhuizen, verbouwingen en transformaties in en rond Rotterdam." },
};
