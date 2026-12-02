import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Veloce template: a fictional premium occasion dealer in Antwerpen.
 * Everything here is invented for the demonstration and labelled as such by the demo bar; the
 * prices and mileages are example figures, and there are no reviews, ratings, awards or named
 * people. Vehicle photographs are named after their place in the collection: art:menu<cat>-<item>.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Ravel Automobielen | Premium occasions in Antwerpen",
    description: "Een kleine, scherp geselecteerde collectie premium occasions in Antwerpen. Nagekeken in eigen werkplaats, eerlijk beschreven en klaar voor een proefrit.",
    lang: "nl",
    keywords: ["premium occasions Antwerpen", "tweedehands sportwagen", "Porsche occasion", "Audi RS", "proefrit", "inruil"],
  },
  theme: { template: "automotive", design: "veloce", variation: 0, primary: "#0e1012", accent: "#ff5a1f", mode: "dark", font: "Big Shoulders Display", radius: "sharp" },
  business: {
    name: "Ravel Automobielen",
    tagline: "Premium occasions, scherp geselecteerd",
    phone: null,
    email: null,
    address: null,
    city: "Antwerpen",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 10:00 – 18:30", "Zaterdag: 10:00 – 17:00", "Zondag: Op afspraak"],
  },
  images: [
    img("hero", "1503376780353-7e6692767b70", "Een zwarte Porsche Panamera Turbo rijdt in de schemering over de snelweg", 1920),
    img("about", "1615906655593-ad0386982a0f", "Een monteur controleert met een zaklamp de motorruimte van een auto"),
    img("art:about2", "1492144534655-ae79c964c9d7", "Een zilveren sportwagen in een donkere garage met auto's op de bruggen"),
    img("art:menu0-0", "1614162692292-7ac56d7f7f1e", "Een witte Porsche 911 GT3 op een parkeerterrein tussen besneeuwde bergen"),
    img("art:menu0-1", "1580273916550-e323be2ae537", "Een grijze BMW M4 coupé met brandende koplampen in de avond"),
    img("art:menu0-2", "1618843479313-40f8afb4b4d8", "Een grijze Mercedes-AMG GT R met gele accenten onder een bewolkte lucht"),
    img("art:menu0-3", "1603584173870-7f23fdae1b7a", "Een grijze Audi R8 op een bergweg bij zonsondergang"),
    img("art:menu1-0", "1606664515524-ed2f786a0bd6", "Voorzijde van een zwarte Audi RS 6 Avant in het veld bij schemering"),
    img("art:menu1-1", "1616422285623-13ff0162193c", "Een witte Audi RS 7 Sportback op een bergpas"),
    img("art:menu1-2", "1601362840469-51e4d8d58785", "Een grijze BMW 7-serie geparkeerd aan het water"),
    img("art:menu2-0", "1563720223185-11003d516935", "Een zwarte Range Rover Sport voor een donkere garagedeur"),
    img("art:menu2-1", "1520031441872-265e4ff70366", "Een grijze Mercedes-Benz G-Klasse in een straat met kasseien"),
    img("art:menu3-0", "1560958089-b8a1929cea89", "Een witte Tesla Model 3 in een heuvelachtig landschap"),
    img("show", "1485291571150-772bcfc10da5", "Het silhouet van een donkere sedan, alleen de lijnen vangen het licht"),
    img("art:g1", "1542282088-fe8426682b8f", "Een blauw oplichtende led-koplamp in het donker"),
    img("art:g2", "1493238792000-8113da705763", "Rode achterlichten van een sportwagen in een straat bij avondlicht"),
    img("art:g3", "1606577924006-27d39b132ae2", "Een open motorruimte met een rode carrosserie eromheen"),
    img("art:g4", "1611016186353-9af58c69a533", "Een zwarte Ford Mustang voor een vervallen industrieel gebouw"),
  ],
  hero: {
    eyebrow: "Premium occasions",
    headline: "Rijden begint met *kijken*",
    subheadline: "Een kleine, scherp geselecteerde collectie premium occasions. Nagekeken in onze eigen werkplaats, eerlijk beschreven en klaar voor een proefrit in onze showroom in Antwerpen.",
    primaryCta: { label: "Plan een proefrit", href: "#proefrit" },
    secondaryCta: { label: "Bekijk de collectie", href: "#collectie" },
    image: "hero",
    layout: "fullbleed",
    note: "Op afspraak, ook op zondag",
  },
  sections: [
    {
      type: "menu",
      id: "collectie",
      title: "De *collectie*",
      intro: "Geen parking vol auto's, maar een handvol die we zelf hebben uitgekozen. Open een auto voor het specificatieblad, of zet er tot drie naast elkaar.",
      categories: [
        {
          name: "Sport & GT",
          items: [
            { name: "Porsche 911 GT3", description: "Atmosferische zescilinder, PDK-bak en clubsportpakket. Eén eigenaar, volledig onderhoudsboekje.", price: "€ 179.900", tags: ["2019", "Benzine", "21.300 km"] },
            { name: "BMW M4 Competition", description: "Coupé in Mineral Grey met carbon dak, M-stoelen en adaptief onderstel.", price: "€ 74.950", tags: ["2020", "Benzine", "36.800 km"] },
            { name: "Mercedes-AMG GT R", description: "Achterwielbesturing, keramische remmen en de karakteristieke Panamericana-grille.", price: "€ 139.500", tags: ["2018", "Benzine", "28.500 km"] },
            { name: "Audi R8 V10 Performance", description: "Quattro, matgrijze lak en het volledig digitale virtual cockpit-dashboard.", price: "€ 159.000", tags: ["2020", "Benzine", "15.900 km"] },
          ],
        },
        {
          name: "Sedan & Break",
          items: [
            { name: "Audi RS 6 Avant", description: "Gezinsauto met het hart van een sportwagen: V8 biturbo, panoramadak en trekhaak.", price: "€ 84.900", tags: ["2019", "Benzine", "58.200 km"] },
            { name: "Audi RS 7 Sportback", description: "Glacier White, dynamic-pakket plus en een Bang & Olufsen-geluidsinstallatie.", price: "€ 109.500", tags: ["2021", "Mild hybrid", "34.100 km"] },
            { name: "BMW 745e", description: "Stille plug-in hybride met massagezetels, achterasbesturing en Executive Lounge.", price: "€ 69.900", tags: ["2020", "Plug-in hybride", "41.700 km"] },
          ],
        },
        {
          name: "SUV",
          items: [
            { name: "Range Rover Sport HSE", description: "Luchtvering, Meridian-audio en een interieur in zwart Windsor-leder.", price: "€ 54.900", tags: ["2018", "Diesel", "76.400 km"] },
            { name: "Mercedes-Benz G 500", description: "De klassieke G in grijs, met drie sperdifferentiëlen en een pas vernieuwd interieur.", price: "€ 119.000", tags: ["2017", "Benzine", "88.000 km"] },
          ],
        },
        {
          name: "Elektrisch",
          items: [{ name: "Tesla Model 3 Long Range", description: "Dual motor, witte vegan bekleding en een gecontroleerde batterijconditie.", price: "€ 36.900", tags: ["2021", "Elektrisch", "42.600 km"] }],
        },
      ],
      note: "Voorbeeldaanbod — dit is een ontwerpconcept. Prijzen, kilometerstanden en beschikbaarheid zijn ter illustratie.",
    },
    {
      type: "statement",
      id: "belofte",
      title: "We verkopen alleen auto's die we *zelf* zouden willen rijden.",
      note: "Daarom staan er nooit meer dan een handvol in de showroom",
    },
    {
      type: "about",
      id: "showroom",
      title: "Eerst de werkplaats, *dan* de showroom",
      paragraphs: [
        "Elke auto die bij Ravel binnenkomt, gaat eerst de werkplaats in. We lezen de historiek, rijden een testrit en kijken alles na wat je bij een premium auto wil weten.",
        "Pas als we zelf tevreden zijn, krijgt een auto een plek in de showroom en op deze pagina. Wat we vinden, staat in de beschrijving: ook de kleine dingen.",
        "Kom gerust kijken. Een proefrit plannen we op een moment dat u past, met de tijd die zo'n keuze verdient.",
      ],
      image: "about",
      highlights: ["Nagekeken in eigen werkplaats", "Volledige historiek ter inzage", "Inruil van uw huidige auto", "Proefrit op afspraak"],
    },
    {
      type: "services",
      id: "diensten",
      title: "Meer dan *verkopen*",
      intro: "Alles rond de aankoop van uw volgende auto, onder één dak in Antwerpen.",
      items: [
        { title: "Inruil", description: "We taxeren uw huidige auto bij uw bezoek en verrekenen die met uw aankoop.", icon: "key", price: null, duration: null },
        { title: "Financiering & lease", description: "We zoeken mee naar een financiering of private lease die past bij uw situatie.", icon: "chart", price: null, duration: null },
        { title: "Zoekopdracht", description: "Staat uw auto er niet tussen? Vertel ons wat u zoekt, dan gaan we voor u op zoek.", icon: "globe", price: null, duration: null },
        { title: "Onderhoud", description: "Ook na de aankoop blijft uw auto welkom in onze werkplaats voor onderhoud en controle.", icon: "tool", price: null, duration: null },
      ],
    },
    {
      type: "process",
      id: "aankoop",
      title: "Zo koopt u bij ons",
      intro: "Rustig, duidelijk en zonder verrassingen.",
      steps: [
        { title: "Kiezen", description: "Bekijk de collectie en vraag het volledige dossier op van de auto die u interesseert." },
        { title: "Proefrit", description: "Plan een moment in de showroom. We nemen de tijd voor uitleg en een rit." },
        { title: "Voorstel", description: "U krijgt een helder voorstel, inclusief eventuele inruil en financiering." },
        { title: "Aflevering", description: "Uw auto staat gepoetst en volledig nagekeken klaar op de afgesproken dag." },
      ],
    },
    {
      type: "showcase",
      id: "lijnen",
      title: "Het verschil zit in de *lijnen*",
      body: "Elke auto in onze collectie is gekozen op karakter, staat en historiek. Kom ze in het echt bekijken.",
      image: "show",
      cta: { label: "Plan een bezoek", href: "#proefrit" },
    },
    { type: "gallery", id: "details", title: "In *detail*", images: ["art:g1", "art:g2", "art:g3", "art:g4"] },
    {
      type: "cta",
      id: "rijden",
      title: "Klaar om *in te stappen*?",
      body: "Kies een auto uit de collectie en plan uw proefrit. We zetten hem voor u klaar.",
      cta: { label: "Plan een proefrit", href: "#proefrit" },
    },
    {
      type: "booking",
      id: "proefrit",
      title: "Plan een *proefrit*",
      body: "Kies wat u wilt doen en een moment dat u past. We bevestigen de afspraak persoonlijk en zetten de auto voor u klaar.",
      kind: "appointment",
      options: ["Proefrit", "Bezichtiging in de showroom", "Inruiltaxatie", "Gesprek over financiering"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om te *weten*",
      items: [
        { q: "Kan ik zonder afspraak langskomen?", a: "Tijdens de openingsuren bent u welkom. Voor een proefrit plannen we liever een moment, zodat de auto klaarstaat en we tijd voor u hebben." },
        { q: "Neemt u mijn huidige auto in?", a: "Ja. We taxeren uw auto bij uw bezoek en verrekenen de inruilwaarde met uw aankoop." },
        { q: "Kan ik het onderhoudsdossier inkijken?", a: "Natuurlijk. Van elke auto ligt de volledige historiek klaar, die we graag samen met u doornemen." },
        { q: "Zoekt u ook een specifieke auto voor mij?", a: "Vertel ons merk, model en wensen. We laten het u weten zodra we een auto vinden die aan uw eisen voldoet." },
      ],
    },
    { type: "hours", id: "bezoek", title: "Bezoek de *showroom*", note: "Op zondag ontvangen we u graag op afspraak." },
    { type: "contact", id: "contact", title: "Een vraag over *een auto*?", body: "Stel uw vraag over een auto uit de collectie of over een zoekopdracht. We antwoorden zo snel mogelijk.", showForm: true, showMap: false },
  ],
  footer: { blurb: "Ravel Automobielen — premium occasions in Antwerpen. Nagekeken, eerlijk beschreven en klaar voor een proefrit." },
};
