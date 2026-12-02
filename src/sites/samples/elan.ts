import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Maison Élan template: a fictional interior architecture studio in
 * Antwerpen. Everything here is invented for the demonstration and labelled as such by the demo
 * bar; it contains no reviews, ratings, awards, client names or numbers presented as facts.
 * Gallery photographs carry their caption in the alt text: "Room — material".
 */

const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Studio Ardoise | Interieurarchitectuur in Antwerpen",
    description: "Studio Ardoise ontwerpt rustige, tactiele interieurs voor woningen en kleine hotels: interieurarchitectuur, maatwerk, materiaaladvies, licht en styling.",
    lang: "nl",
    keywords: ["interieurarchitect Antwerpen", "interieurontwerp", "maatwerk meubels", "materiaaladvies", "lichtplan", "renovatie woning"],
  },
  theme: { template: "realestate", design: "elan", variation: 0, primary: "#1c1b19", accent: "#7a5c43", mode: "light", font: "Gilda Display", radius: "sharp" },
  business: {
    name: "Studio Ardoise",
    tagline: "Interieurs met de rust van goede architectuur",
    phone: null,
    email: null,
    address: null,
    city: "Antwerpen",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag – Vrijdag: 09:30 – 18:00", "Zaterdag: Op afspraak", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1600607687920-4e2a09cf159d", "Eetkamer met een zwarte tafel naast een open trap van staal en hout, met zicht op de leefruimte", 1920),
    img("about", "1600566753051-f0b89df2dd90", "Slaapkamer met een wand in licht hout en kamerhoge ramen in de ochtendzon"),
    img("art:svc0", "1600607687939-ce8a6c25118c", "Leefruimte met een witte bank, een wand in warm hout en een glazen pui"),
    img("art:svc1", "1622372738946-62e02505feb3", "Maatwerk keukenwand in eiken met een vitrinekast en een bar van donker hout"),
    img("art:svc2", "1630585308572-f53438fc684f", "Eiken wandpaneel, een natuurstenen salontafel en een fluwelen bank"),
    img("art:svc3", "1600585152220-90363fe7e115", "Witte keuken met een eiland en drie zwarte hanglampen"),
    img("art:svc4", "1578500494198-246f612d3b3d", "Gedroogde pluimen in een glazen vaas naast een bank in kameelkleurig suède"),
    img("art:g1", "1600607688066-890987f18a86", "Badkamer — marmeren wanden, eiken meubel en een glazen pui"),
    img("art:g2", "1617325247661-675ab4b64ae2", "Slaapkamer — oud eiken, wit linnen en kussens in zandtinten"),
    img("art:g3", "1542889601-399c4f3a8402", "Ontvangstruimte — ruw beton, notelaar en zwart leder"),
    img("art:g4", "1600607686527-6fb886090705", "Keuken — wit composiet, eiken kasten en een open trap"),
    img("art:g5", "1605774337664-7a846e9cdf17", "Zitkamer — grijsgroene wol en een ovale tafel in notelaar"),
    img("art:g6", "1600607687126-8a3414349a51", "Bedhoek — grijs linnen, zwart staal en bloeiende takken"),
    img("art:g7", "1604014237800-1c9102c219da", "Leefruimte — eiken vloer, natuursteen en schuifpuien naar het terras"),
    img("art:show", "1600566753190-17f0baa2a6c3", "Woning met een gevel van verticale houten latten en zwart staal"),
  ],
  hero: {
    eyebrow: "Interieurarchitectuur — Antwerpen",
    headline: "Ruimte die *ademt*",
    subheadline: "Studio Ardoise ontwerpt interieurs voor woningen en kleine hotels: rustig, tactiel en tot in het kleinste detail doordacht — van de eerste schets tot de laatste kraan.",
    primaryCta: { label: "Plan een kennismaking", href: "#kennismaking" },
    secondaryCta: { label: "Bekijk het portfolio", href: "#portfolio" },
    image: "hero",
    layout: "fullbleed",
    note: "Eetkamer met open trap",
  },
  sections: [
    {
      type: "about",
      id: "studio",
      title: "Een studio voor *stille* luxe",
      paragraphs: [
        "Wij ontwerpen interieurs die niet om aandacht vragen, maar die u elke dag opnieuw opvallen: in het licht dat over een kalkwand strijkt, in een greep die precies goed in de hand ligt.",
        "Elk project begint bij de architectuur van de ruimte zelf. Pas als de lijnen, de zichtassen en het daglicht kloppen, kiezen we materialen en meubels — weinig, maar met zorg.",
        "We werken met een vaste kring van schrijnwerkers, steenhouwers en stoffeerders uit de regio en volgen de uitvoering zelf op, tot de sleutel terug in uw hand ligt.",
      ],
      image: "about",
      highlights: ["Eén ontwerper van schets tot oplevering", "Materiaalbibliotheek in de studio", "Maatwerk met ambachtslui uit de regio", "Werkzaam in het Nederlands, Frans en Engels"],
    },
    {
      type: "services",
      id: "disciplines",
      title: "Van grondplan tot *greep*",
      intro: "Vijf disciplines die we los of samen aanbieden. De meeste opdrachtgevers kiezen een volledig traject; voor een kleinere vraag kunt u ook één onderdeel aanvragen.",
      items: [
        { title: "Interieurarchitectuur", description: "Indeling, zichtassen en daglicht: we herdenken de ruimte voordat er één meubel staat, met plannen en details voor aannemer en schrijnwerker.", icon: "ruler", price: null, duration: null },
        { title: "Maatwerk & meubelontwerp", description: "Keukens, kastenwanden, badmeubels en tafels, ontworpen voor de plek en gemaakt door ambachtslui met wie we al jaren samenwerken.", icon: "tool", price: null, duration: null },
        { title: "Materiaal & kleur", description: "Natuursteen, hout, kalkverf en textiel, samengesteld tot één rustig palet. Met stalen die u thuis in uw eigen licht kunt bekijken.", icon: "brush", price: "€ 450", duration: "2 sessies" },
        { title: "Lichtplan", description: "Daglicht, sfeerlicht en werklicht in lagen, met armaturen die verdwijnen waar ze moeten en blijven waar ze iets toevoegen.", icon: "sun", price: null, duration: null },
        { title: "Styling & aankoop", description: "De laatste laag: kunst, keramiek, linnen en meubels, geselecteerd en geplaatst zodat het huis af voelt op de dag dat u erin trekt.", icon: "home", price: null, duration: "op maat" },
      ],
    },
    {
      type: "gallery",
      id: "portfolio",
      title: "Geselecteerd *werk*",
      images: ["art:g1", "art:g2", "art:g3", "art:g4", "art:g5", "art:g6", "art:g7"],
    },
    {
      type: "statement",
      id: "overtuiging",
      title: "Luxe is geen kwestie van méér. Het is de juiste steen, het juiste licht — en de *rust* om ze te laten spreken.",
      note: "Waar wij voor staan",
    },
    {
      type: "process",
      id: "werkwijze",
      title: "Zo ontstaat *een interieur*",
      intro: "Een traject verloopt in vijf fasen. Na elke fase beslist u of we verdergaan, zodat u nooit meer vastlegt dan u wilt.",
      steps: [
        { title: "Kennismaking", description: "We bezoeken de woning, luisteren naar hoe u leeft en bespreken budget, timing en wat u zelf wilt blijven doen." },
        { title: "Concept", description: "Een eerste ruimtelijke lijn met plannen, referentiebeelden en een materiaalvoorstel dat u in de studio kunt aanraken." },
        { title: "Ontwerp", description: "Uitgewerkte plannen, aanzichten en details voor maatwerk, licht en sanitair, met een raming per onderdeel." },
        { title: "Uitvoering", description: "We vragen offertes op, plannen de vakmensen in en volgen de werf wekelijks op, zodat u niet alles zelf hoeft te bewaken." },
        { title: "Styling & oplevering", description: "We plaatsen meubels, licht en accessoires en lopen samen door de ruimte voordat we het project afsluiten." },
      ],
    },
    {
      type: "showcase",
      id: "architectuur",
      title: "Van gevel *tot greep*",
      body: "We werken graag samen met architecten, al vanaf het voorontwerp. Zo lopen binnen en buiten in één lijn door — van de houten latten aan de gevel tot het eiken van de trap.",
      image: "art:show",
      cta: { label: "Bespreek uw project", href: "#kennismaking" },
    },
    {
      type: "packages",
      id: "trajecten",
      title: "Drie manieren om *samen te werken*",
      intro: "Van één gericht advies tot een volledig begeleid project. Elk traject start met een vrijblijvend gesprek over wat u voor ogen heeft.",
      items: [
        { name: "Advies aan huis", price: "€ 295", unit: "per bezoek", description: "Een bezoek van twee uur met concreet advies over indeling, kleur, materiaal en licht.", features: ["Bezoek ter plaatse", "Schriftelijk verslag met schetsen", "Lijst met materialen en leveranciers"], featured: false },
        { name: "Ontwerptraject", price: null, unit: "", description: "Concept en uitgewerkt ontwerp voor één of meer ruimtes, klaar om zelf te laten uitvoeren.", features: ["Concept met materiaalvoorstel", "Plannen, aanzichten en details", "Lichtplan en ramingen"], featured: true },
        { name: "Integraal traject", price: null, unit: "", description: "Van eerste schets tot styling: wij ontwerpen, plannen in en volgen de uitvoering op.", features: ["Alles uit het ontwerptraject", "Werfopvolging en planning", "Styling en oplevering"], featured: false },
      ],
      note: "Ontwerp- en integrale trajecten worden geprijsd op basis van een offerte na het eerste gesprek.",
    },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om *te weten*",
      items: [
        { q: "Werken jullie ook buiten Antwerpen?", a: "Ja. De meeste projecten liggen in Antwerpen en omgeving, maar we werken ook elders in Vlaanderen en in het zuiden van Nederland. Voor projecten verder weg spreken we de werfbezoeken vooraf af." },
        { q: "Vanaf welk budget kunnen we samenwerken?", a: "Dat hangt af van de vraag. Een advies aan huis kan voor één ruimte; voor een integraal traject bespreken we in het eerste gesprek welk budget realistisch is voor wat u wilt bereiken." },
        { q: "Kiezen wij zelf de aannemer?", a: "Dat mag. U kunt met uw eigen aannemer werken of met vakmensen uit ons netwerk. In beide gevallen leveren we de plannen en details die zij nodig hebben." },
        { q: "Kunnen we bestaande meubels behouden?", a: "Graag zelfs. Een interieur met stukken die al een geschiedenis hebben, wordt vaak het mooiste. We nemen ze mee in het ontwerp vanaf het begin." },
        { q: "Hoe lang duurt een traject?", a: "Een ontwerp voor één ruimte vraagt meestal enkele weken; een volledige renovatie loopt vaak over meerdere maanden. U krijgt bij de start een planning per fase." },
      ],
    },
    {
      type: "booking",
      id: "kennismaking",
      title: "Plan een *kennismaking*",
      body: "Vertel in een paar zinnen over de ruimte en wat u voor ogen heeft. We nemen binnen twee werkdagen contact op om een eerste gesprek te plannen, in de studio of bij u thuis.",
      kind: "quote",
      options: ["Volledige woning", "Keuken", "Badkamer", "Leefruimte", "Slaapkamer & suite", "Hotel of horeca", "Advies aan huis"],
    },
    {
      type: "hours",
      id: "bezoek",
      title: "Bezoek *de studio*",
      note: "De studio en materiaalbibliotheek zijn open op afspraak. Zo nemen we de tijd om samen stalen te bekijken in daglicht.",
    },
  ],
  footer: { blurb: "Studio Ardoise — interieurarchitectuur, maatwerk en styling voor woningen en kleine hotels in Antwerpen en omgeving." },
};
