import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Pet & Co template: a fictional pet shop with a grooming salon in Haarlem.
 * Everything here is invented for the demonstration and labelled as such by the demo bar; the
 * prices are example prices, and there are no reviews, ratings, certifications or named people.
 * Product photographs are named after their place on the shelf: art:menu<category>-<item>.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Bobbie & Bles | Dierenwinkel en trimsalon in Haarlem",
    description: "Trimsalon, dagopvang en een zorgvuldig gekozen winkel voor honden en katten in Haarlem. Plan online een afspraak voor een was- of trimbeurt.",
    lang: "nl",
    keywords: ["trimsalon Haarlem", "dierenwinkel Haarlem", "hondentrimsalon", "kattenverzorging", "hondendagopvang", "hondenvoer"],
  },
  theme: { template: "service", design: "petco", variation: 0, primary: "#123f3c", accent: "#ad452c", mode: "light", font: "Fredoka", radius: "round" },
  business: {
    name: "Bobbie & Bles",
    tagline: "Dierenwinkel & trimsalon",
    phone: null,
    email: null,
    address: null,
    city: "Haarlem",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 09:00 – 18:00", "Zaterdag: 09:00 – 17:00", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1625794084867-8ddd239946b1", "Een golden retriever-pup ligt op een grijze bank en knipoogt naar de camera", 1600),
    img("art:hero2", "1573865526739-10659fec78a5", "Een rode kater ligt uitgestrekt op een houten tafel en kijkt omhoog"),
    img("art:svc0", "1611173622933-91942d394b04", "Een hond met een roze handdoek om zijn kop wordt na het wassen gekamd"),
    img("art:svc1", "1527526029430-319f10814151", "Een pas getrimde shih tzu met een strikje in zijn haar"),
    img("art:svc2", "1606425271394-c3ca9aa1fc06", "Close-up van een zacht pootje met roze kussentjes"),
    img("art:svc3", "1592769606534-fe78d27bf450", "Een jonge golden retriever-pup zit in een lichte kamer"),
    img("art:svc4", "1513360371669-4adf3dd7dff8", "Een witte kat wordt onder zijn kin gekriebeld"),
    img("art:svc5", "1548199973-03cce0bbc87b", "Twee kleine honden rennen samen over een zandpad in de zon"),
    img("about", "1516734212186-a967f81ad0d7", "Een golden retriever wordt in de salon rustig geborsteld"),
    img("art:menu0-0", "1589924691995-400dc9ecc119", "Een kom hondenbrokken op een houten vloer naast twee pootjes"),
    img("art:menu0-1", "1568640347023-a616a30bc3bd", "Hondenkoekjes in de vorm van een botje op een roze ondergrond"),
    img("art:menu1-0", "1647002380358-fc70ed2f04e0", "Een hond in bad naast een fles milde shampoo en een groene handdoek"),
    img("art:menu3-0", "1600369671236-e74521d4b6ad", "Een pup zit in een rieten mand met een zacht kussen"),
    img("art:menu3-1", "1535294435445-d7249524ef2e", "Een rood speelbot van rubber op een blauwgroene ondergrond"),
    img("art:g1", "1588269845464-8993565cac3a", "Een afghaanse windhond met een lange zijdezachte vacht voor een gele achtergrond"),
    img("art:g2", "1596854407944-bf87f6fdd49e", "Een rode kat kijkt over zijn schouder tegen een okergele muur"),
    img("art:g3", "1625316708582-7c38734be31d", "Een pas getrimde schnauzer likt zijn neus voor een gele achtergrond"),
    img("art:g4", "1583512603805-3cc6b41f3edb", "Een franse bulldog ligt met grote oren op een gele ondergrond"),
    img("art:g5", "1544568100-847a948585b9", "Een rode retriever met zijn tong uit zijn bek tussen het hoge gras"),
    img("art:g6", "1570018144715-43110363d70a", "Drie gestreepte kittens zitten naast elkaar op een houten vloer"),
  ],
  hero: {
    eyebrow: "Dierenwinkel & trimsalon in Haarlem",
    headline: "Verzorgd van *snuit tot staart*",
    subheadline: "Een rustige trimsalon, dagopvang voor je hond en een winkel vol goed gekozen voer en verzorging. Plan je afspraak online, wij doen de rest.",
    primaryCta: { label: "Plan een afspraak", href: "#afspraak" },
    secondaryCta: { label: "Bekijk de winkel", href: "#winkel" },
    image: "hero",
    layout: "split",
    note: "Salon & winkel onder één dak",
  },
  sections: [
    {
      type: "services",
      id: "salon",
      title: "De *trimsalon*",
      intro: "Rustig, met de tijd en altijd één dier tegelijk op de tafel. Prijzen zijn vanafprijzen; we stemmen alles af op ras, vacht en karakter.",
      items: [
        { title: "Wassen & föhnen", description: "Een warm bad met milde shampoo, zorgvuldig drogen en uitborstelen tot de vacht weer glanst.", icon: "drop", price: "vanaf € 35", duration: "± 60 min" },
        { title: "Complete trimbeurt", description: "Wassen, knippen of plukken in model, oren schoonmaken en nagels knippen. Helemaal fris naar huis.", icon: "scissors", price: "vanaf € 55", duration: "± 2 uur" },
        { title: "Nagels & pootjes", description: "Nagels knippen, de haartjes tussen de kussentjes bijwerken en een laagje pootbalsem.", icon: "heart", price: "€ 12", duration: "± 15 min" },
        { title: "Puppy-kennismaking", description: "Een eerste, speelse kennismaking met de tafel, de borstel en de föhn. Zo wordt trimmen iets leuks.", icon: "star", price: "€ 20", duration: "± 30 min" },
        { title: "Kattenverzorging", description: "Klitten verwijderen, borstelen en nagels knippen, in een stil moment van de dag.", icon: "brush", price: "vanaf € 45", duration: "± 60 min" },
        { title: "Dagopvang", description: "Een dag spelen, wandelen en rusten in een kleine groep, met een frisse borstelbeurt voor het ophalen.", icon: "sun", price: "€ 32", duration: "per dag" },
      ],
    },
    {
      type: "about",
      id: "verhaal",
      title: "Een salon met *de deur open*",
      paragraphs: [
        "Bobbie & Bles is een kleine dierenwinkel met een trimsalon achterin. Je ziet vanaf de toonbank hoe je hond geholpen wordt, en wij zien meteen wie er binnenkomt.",
        "We werken op afspraak en plannen genoeg tijd in, zodat niemand haast heeft. Spannend? Dan bouwen we het rustig op, desnoods over twee bezoekjes.",
        "In de winkel liggen alleen dingen die we zelf gebruiken in de salon of aan onze eigen dieren geven. Vraag gerust naar advies: dat kost niets.",
      ],
      image: "about",
      highlights: ["Eén dier tegelijk op de tafel", "Milde, parfumvrije producten", "Advies over vacht en voeding", "Honden én katten welkom"],
    },
    {
      type: "menu",
      id: "winkel",
      title: "Uit de *winkel*",
      intro: "Een kleine, zorgvuldige selectie. Wat je hier ziet, ligt in de winkel klaar of zetten we voor je apart.",
      categories: [
        {
          name: "Voeding",
          items: [
            { name: "Graanvrije brokken met zalm", description: "Volledige voeding met zalm, zoete aardappel en erwten. Zakken van 2 en 6 kg.", price: "€ 18,95", tags: ["Graanvrij"] },
            { name: "Hondenkoekjes met pindakaas", description: "Knapperige koekjes met haver, zonder toegevoegde suiker. Gebakken in kleine batches.", price: "€ 5,95", tags: ["Snack"] },
            { name: "Natvoer voor katten, 12 × 85 g", description: "Malse stukjes kip in saus, met taurine en zonder kunstmatige kleurstoffen.", price: "€ 13,95" },
          ],
        },
        {
          name: "Verzorging",
          items: [
            { name: "Milde vachtshampoo", description: "Dezelfde shampoo als in onze salon: met havermout en aloë vera, zonder parfum.", price: "€ 11,95", tags: ["Uit de salon"] },
            { name: "Zachte borstel met houten greep", description: "Natuurlijke haren voor een glanzende vacht, ook voor gevoelige huid.", price: "€ 15,00" },
            { name: "Pootbalsem met sheabutter", description: "Beschermt kussentjes tegen strooizout, hete tegels en ruwe paden.", price: "€ 8,95" },
          ],
        },
        {
          name: "Op pad",
          items: [
            { name: "Leren halsband", description: "Plantaardig gelooid leer met een messing gesp. In vijf maten.", price: "€ 29,50" },
            { name: "Verstelbare looplijn", description: "Drie lengtes in één lijn, van stevig touw met leren afwerking.", price: "€ 34,00" },
            { name: "Opvouwbare drinkbak", description: "Licht, klein en makkelijk aan de riem te klikken.", price: "€ 7,50" },
          ],
        },
        {
          name: "Rust & spel",
          items: [
            { name: "Rieten mand met kussen", description: "Met de hand gevlochten, met een kussen dat in de wasmachine mag.", price: "€ 59,00", tags: ["Favoriet"] },
            { name: "Speelbot van natuurrubber", description: "Stevig, stuitert onvoorspelbaar en is te vullen met een snoepje.", price: "€ 9,95" },
            { name: "Kattenhengel met veren", description: "Een buigzame hengel met een veren staart die blijft dansen.", price: "€ 6,95" },
          ],
        },
      ],
      note: "Voorbeeldprijzen — dit is een ontwerpconcept. Prijzen en voorraad in de winkel kunnen afwijken.",
    },
    {
      type: "statement",
      id: "belofte",
      title: "Geen lopende band, maar *aandacht voor elk dier* dat bij ons op de tafel springt.",
      note: "Zo werken wij",
    },
    {
      type: "process",
      id: "trimbeurt",
      title: "Zo gaat een *trimbeurt*",
      intro: "Van de eerste snuffel tot het ophalen: zo weet je precies wat er gebeurt.",
      steps: [
        { title: "Kennismaken", description: "We bekijken samen de vacht en bespreken wat je wilt, van kort en praktisch tot netjes in model." },
        { title: "Wassen", description: "Een warm bad met milde shampoo en rustig föhnen, met pauzes als dat nodig is." },
        { title: "Trimmen", description: "Knippen, plukken of scheren, plus oren, ogen en nagels. Op het tempo van je dier." },
        { title: "Ophalen", description: "We sturen een bericht als je hond of kat klaar is, met tips voor de verzorging thuis." },
      ],
    },
    {
      type: "gallery",
      id: "gasten",
      title: "Onze *gasten*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om *te weten*",
      items: [
        { q: "Hoe vaak moet mijn hond getrimd worden?", a: "Dat hangt af van ras en vacht. Bij de meeste honden adviseren we eens per zes tot tien weken; bij de kennismaking maken we een plan dat bij jouw hond past." },
        { q: "Mag ik blijven tijdens de trimbeurt?", a: "Bij een puppy-kennismaking graag. Bij een volledige trimbeurt werken de meeste honden rustiger als hun baasje even weggaat; we sturen een bericht zodra hij klaar is." },
        { q: "Wat als mijn hond angstig is?", a: "Dan nemen we meer tijd en bouwen we het op, eventueel over twee afspraken. Laat het weten bij het plannen, dan houden we er rekening mee." },
        { q: "Knippen jullie ook katten?", a: "Ja, op rustige momenten in de week. We verwijderen klitten, borstelen en knippen nagels; scheren doen we alleen als het echt nodig is." },
        { q: "Kan ik producten uit de winkel laten reserveren?", a: "Zeker. Laat bij je afspraak of in de winkel weten wat je zoekt, dan zetten we het voor je apart." },
      ],
    },
    {
      type: "hours",
      id: "langskomen",
      title: "Kom gerust *binnen*",
      note: "Voor de winkel hoef je geen afspraak te maken. Voor de trimsalon en dagopvang werken we op afspraak, zodat er altijd tijd is voor jouw dier.",
    },
    {
      type: "booking",
      id: "afspraak",
      title: "Plan een *afspraak*",
      body: "Kies je dier, de behandeling en een moment dat je past. We bevestigen je afspraak zo snel mogelijk en bellen even als we nog iets willen weten.",
      kind: "appointment",
      options: ["Wassen & föhnen", "Complete trimbeurt", "Nagels & pootjes", "Puppy-kennismaking", "Kattenverzorging", "Dagopvang"],
    },
  ],
  footer: { blurb: "Bobbie & Bles — dierenwinkel en trimsalon in Haarlem. Verzorging, dagopvang en goed gekozen spullen voor honden en katten." },
};
