import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Sweet Theory template: a fictional patisserie in Gent. Everything here is
 * invented for the demonstration and labelled as such by the demo bar; prices are example
 * prices, and there are no reviews, ratings, awards or named people.
 * Pastry photographs are named after their place in the display: art:menu<category>-<item>.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Patisserie Lila | Gebak, macarons en taarten in Gent",
    description: "Petits gâteaux, macarons, viennoiserie en taarten op bestelling, elke ochtend vers gemaakt in ons atelier in Gent. Kom proeven of bestel vooruit.",
    lang: "nl",
    keywords: ["patisserie Gent", "macarons Gent", "taart bestellen Gent", "gebak", "croissants", "verjaardagstaart"],
  },
  theme: { template: "service", design: "sweettheory", variation: 0, primary: "#3d2218", accent: "#b8365c", mode: "light", font: "DM Serif Display", radius: "round" },
  business: {
    name: "Patisserie Lila",
    tagline: "Franse patisserie met een knipoog",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 08:00 – 17:30", "Zaterdag: 08:00 – 17:00", "Zondag: 08:30 – 13:00"],
  },
  images: [
    img("hero", "1558326567-98ae2405596b", "Een torentje macarons in roze, lila en pistachegroen voor een zachtroze achtergrond", 1600),
    img("about", "1586985289688-ca3cf47d3e6e", "Een hand spuit room in laagjes van chocolade tot vanille op een taart op een witte etagère"),
    img("art:about2", "1623334044303-241021148842", "Rijen goudbruine croissants op bakpapier"),
    img("art:menu0-0", "1565958011703-44f9829ba187", "Een punt biscuittaart met frambozenroom en verse frambozen op een donker bord"),
    img("art:menu0-1", "1519915028121-7d3463d20b13", "Een citroentaart met krullen gebrande meringue, één punt is eruit gesneden"),
    img("art:menu0-2", "1488477181946-6428a0291777", "Glaasjes panna cotta met verse aardbeien op een witte doek"),
    img("art:menu1-0", "1530610476181-d83430b64dcd", "Een schaal vol glanzende roomboter croissants"),
    img("art:menu1-1", "1509365465985-25d11c17e812", "Kaneelbroodjes met poedersuiker op een donkere bakplaat"),
    img("art:menu1-2", "1483695028939-5bb13f8648b0", "Een bakplaat met pains au chocolat en andere viennoiserie"),
    img("art:menu2-0", "1569864358642-9d1684040f43", "Macarons in pastelkleuren dicht op elkaar"),
    img("art:menu2-1", "1612201142855-7873bc1661b4", "Lichtroze macarons met een satijnen lint"),
    img("art:menu3-0", "1621303837174-89787a7d4729", "Een roze taart met druipglazuur en een ijshoorntje op een etagère"),
    img("art:menu3-1", "1488477304112-4944851de03d", "Een naked cake met room en bloedsinaasappel op een witte taartstandaard"),
    img("art:menu3-2", "1464305795204-6f5bbfc7fb81", "Twee bessentaartjes met een deeg-rooster tussen verse bessen"),
    img("art:g1", "1495147466023-ac5c588e2e94", "Fruittaartjes met bloemen en bessen netjes in rijen, van bovenaf"),
    img("art:g2", "1563729784474-d77dbb933a9e", "Cupcakes met roze room en een aardbei op een zacht roze ondergrond"),
    img("art:g3", "1568254183919-78a4f43a2877", "Een vitrine vol croissants, broodjes en gebak"),
    img("art:g4", "1486427944299-d1955d23e34d", "Een rij cupcakes met muntgroene room en hagelslag voor een lichtblauwe muur"),
    img("art:g5", "1571115177098-24ec42ed204d", "Een plak laagjestaart met koffieroom en cacao op een houten plank"),
    img("terras", "1559925393-8be0ec4767c8", "Een zonnig terras met tafeltjes en een krijtbord voor een café in een oude straat"),
  ],
  hero: {
    eyebrow: "Patisserie in Gent",
    headline: "Gebak dat je *laat glimlachen*",
    subheadline: "Petits gâteaux, macarons en boterzachte viennoiserie, elke ochtend vers gemaakt in ons atelier in Gent. Kom proeven aan de toonbank of bestel je taart vooruit.",
    primaryCta: { label: "Bekijk de vitrine", href: "#vitrine" },
    secondaryCta: { label: "Taart bestellen", href: "#bestellen" },
    image: "hero",
    layout: "split",
    note: "elke ochtend vers!",
  },
  sections: [
    {
      type: "menu",
      id: "vitrine",
      title: "Vandaag in de *vitrine*",
      intro: "Een kleine kaart die met de seizoenen meedraait. Kies een categorie en tik op een gebakje voor de details.",
      categories: [
        {
          name: "Petits gâteaux",
          items: [
            { name: "Framboos-vanillebiscuit", description: "Luchtige biscuit met vanilleroom, frambozencompote en verse frambozen.", price: "€ 5,80", tags: ["Favoriet"] },
            { name: "Citroen-meringuetaartje", description: "Krokante zanddeegbodem, frisse citroencrème en gebrande Italiaanse meringue.", price: "€ 5,40" },
            { name: "Panna cotta met aardbei", description: "Romige vanille-panna cotta in een glaasje, met aardbeien en een vleugje basilicum.", price: "€ 4,90", tags: ["Glutenvrij"] },
          ],
        },
        {
          name: "Viennoiserie",
          items: [
            { name: "Croissant pur beurre", description: "Drie dagen gelaagd deeg met Normandische roomboter. Knapperig vanbuiten, zacht vanbinnen.", price: "€ 2,20" },
            { name: "Kaneelknoop", description: "Gedraaid brioche-deeg met kaneelsuiker en een glazuur van bruine boter.", price: "€ 3,10", tags: ["Nieuw"] },
            { name: "Pain au chocolat", description: "Met twee staafjes pure chocolade, zoals het hoort.", price: "€ 2,50" },
          ],
        },
        {
          name: "Macarons",
          items: [
            { name: "Doosje van zes", description: "Zes smaken naar keuze uit de vitrine, in een cadeaudoosje met lint.", price: "€ 13,50", tags: ["Cadeau"] },
            { name: "Framboos-lychee", description: "Roze schelpjes met een ganache van framboos en lychee.", price: "€ 2,30" },
            { name: "Pistache", description: "Met een vulling van geroosterde Siciliaanse pistache.", price: "€ 2,30" },
          ],
        },
        {
          name: "Taarten",
          items: [
            { name: "Verjaardagstaart Suikerspin", description: "Roze druipglazuur, vanillebiscuit en hagelslag tussen elke laag. Vanaf 8 personen.", price: "€ 42,00", tags: ["Op bestelling"] },
            { name: "Naked cake met sinaasappel", description: "Laagjes biscuit en mascarponeroom, afgewerkt met bloedsinaasappel.", price: "€ 38,00" },
            { name: "Bessentaart met rooster", description: "Zanddeeg, een vulling van bosbessen en bramen en een gevlochten deegrooster.", price: "€ 26,00" },
          ],
        },
      ],
      note: "Voorbeeldprijzen — dit is een ontwerpconcept. Het aanbod wisselt dagelijks; wat op is, is op.",
    },
    {
      type: "about",
      id: "atelier",
      title: "Een atelier vol *botercrème*",
      paragraphs: [
        "Patisserie Lila begon als een droom op een keukentafel: Franse technieken, maar dan met een glimlach. Geen stijve gebakjes onder glas, wel taartjes waar je vrolijk van wordt.",
        "Elke ochtend om vijf uur gaat de oven aan. We lamineren ons eigen deeg, koken confituren van fruit uit het seizoen en spuiten elke toef room met de hand.",
        "Iets te vieren? We denken graag mee over een taart die past bij het feest, van een klein verjaardagstaartje tot een etagère voor een bruiloft.",
      ],
      image: "about",
      highlights: ["Alles met de hand gemaakt", "Fruit van het seizoen", "Taarten op bestelling", "Ook glutenvrij"],
    },
    {
      type: "statement",
      id: "theorie",
      title: "Onze theorie is simpel: alles is beter met *een beetje suiker* en veel aandacht.",
      note: "en een kop koffie erbij",
    },
    {
      type: "gallery",
      id: "proeverij",
      title: "Een kijkje in de *keuken*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5"],
    },
    {
      type: "process",
      id: "taart-bestellen",
      title: "Zo komt je *taart* tot stand",
      intro: "Van het eerste idee tot de taart op tafel, in vier stappen.",
      steps: [
        { title: "Vertel ons je wensen", description: "Voor hoeveel personen, welke smaak en welk feest? Laat het weten via het formulier." },
        { title: "We maken een voorstel", description: "Je krijgt een voorstel met smaken, decoratie en prijs. Aanpassen kan altijd." },
        { title: "Bakken met aandacht", description: "Je taart wordt de dag ervoor gebakken en op de dag zelf afgewerkt." },
        { title: "Ophalen en genieten", description: "Haal je taart op in de winkel, veilig verpakt in een taartdoos." },
      ],
    },
    {
      type: "hours",
      id: "bezoek",
      title: "Kom *proeven* in de winkel",
      note: "Op zondag zijn we alleen in de ochtend open: kom vroeg, want de croissants gaan snel.",
    },
    {
      type: "faq",
      id: "vragen",
      title: "Vragen over *taart & co*",
      items: [
        { q: "Hoe ver vooruit moet ik een taart bestellen?", a: "Voor de meeste taarten is drie dagen genoeg. Voor grote taarten en etagères vragen we graag een week." },
        { q: "Hebben jullie glutenvrij of vegan gebak?", a: "Er ligt altijd iets glutenvrij in de vitrine. Vegan gebak maken we op bestelling: vraag gerust wat er kan." },
        { q: "Kan ik een tekst of naam op de taart laten zetten?", a: "Ja, geef de tekst door bij je bestelling. We schrijven hem met de hand in chocolade." },
        { q: "Kan ik ook in de winkel iets drinken?", a: "We hebben een paar tafeltjes binnen en buiten, met koffie, thee en warme chocolademelk." },
      ],
    },
    {
      type: "booking",
      id: "bestellen",
      title: "Bestel je *taart* vooruit",
      body: "Vertel wat je wilt bestellen en wanneer je het wilt ophalen. We bevestigen je bestelling zo snel mogelijk.",
      kind: "order",
      options: [],
    },
  ],
  footer: { blurb: "Patisserie Lila — Franse patisserie met een knipoog in Gent. Gebak, macarons, viennoiserie en taarten op bestelling." },
};
