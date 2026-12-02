import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Golden Hour template: a fictional hair salon and barbershop in Gent.
 * Everything here is invented for the demonstration and labelled as such by the demo bar.
 * Prices are plain example prices; there are no reviews, ratings, awards or named people:
 * the team is introduced by speciality, the way the booking card lets a visitor choose.
 */

const u = (id: string, w = 1100) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Avondgoud | Kapsalon & barbier in Gent",
    description: "Knippen, kleuren en barberen in een warme salon in Gent. Stylisten en barbiers onder één dak. Bekijk de prijzen en boek online je afspraak.",
    lang: "nl",
    keywords: ["kapsalon Gent", "barbier Gent", "balayage", "knippen en föhnen", "baard trimmen", "online afspraak kapper"],
  },
  theme: { template: "beauty", design: "goldenhour", variation: 0, primary: "#dc6a2f", accent: "#f0a04b", mode: "dark", font: "Playfair Display", radius: "soft" },
  business: {
    name: "Avondgoud",
    tagline: "Kapsalon & barbier in Gent",
    phone: null,
    email: null,
    address: null,
    city: "Gent",
    mapsUrl: null,
    openingHours: ["Maandag: Gesloten", "Dinsdag: 09:30 – 18:00", "Woensdag: 09:30 – 18:00", "Donderdag: 11:00 – 21:00", "Vrijdag: 09:30 – 19:00", "Zaterdag: 09:00 – 17:00", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1567894340315-735d7c361db0", "Een barbier werkt krullend haar bij met een tondeuse, in warm licht", 1920),
    img("about", "1585747860715-2ba37e788b70", "Een rij leren stoelen voor spiegels en een bakstenen muur onder hanglampen"),
    img("art:about2", "1621607512214-68297480165e", "Föhn, schaar en kam op een donker houten werkblad"),
    img("art:svc0", "1580618672591-eb180b1a973f", "Een stylist föhnt halflang haar met een ronde borstel"),
    img("art:svc1", "1634449571010-02389ed0f9b0", "Haar wordt gewassen en verzorgd bij de wasbak"),
    img("art:svc2", "1582095133179-bfd08e2fc6b3", "Handen zetten lang donker haar vast in een opgestoken kapsel"),
    img("art:svc3", "1647140655214-e4a2d914971f", "Een barbier knipt met schaar en kam boven het oor"),
    img("art:svc4", "1503951914875-452162b0f3f1", "Een scheerbeurt met het open mes in de schemering van de zaak"),
    img("team0", "1562322140-8baeececf3df", "Een lachende stylist föhnt het haar van een klant bij het raam"),
    img("team1", "1605497788044-5a32c7078486", "Een barbier föhnt het haar van een man met baard"),
    img("team2", "1622286342621-4bd786c2447c", "Getatoeëerde handen knippen het bovenhaar van een klant"),
    img("g1", "1572663459735-75425e957ab9", "Donker interieur van een klassieke barbershop met spiegels en lampen"),
    img("g2", "1524504388940-b1c1722653e1", "Portret van een vrouw met golvend, warmblond haar"),
    img("g3", "1512690459411-b9245aed614b", "Leren barbierstoel met chromen details in warm licht"),
    img("g4", "1544005313-94ddf0286df2", "Portret van een vrouw met lang haar in het licht van de ondergaande zon"),
    img("g5", "1598524374912-6b0b0bab43dd", "Een barbier zet een kapsel vast met haarspray"),
    img("g6", "1520338661084-680395057c93", "Handen van een kapper met schaar en kam bij een klant"),
  ],
  hero: {
    eyebrow: "Kapsalon & barbier · Gent",
    headline: "Haar in het *mooiste licht*",
    subheadline: "Knippen, kleuren en barberen in een warme salon aan de Leie. Stylisten en barbiers onder één dak — kies je behandeling, kies wie je knipt en boek online het moment dat jou past.",
    primaryCta: { label: "Boek je afspraak", href: "#afspraak" },
    secondaryCta: { label: "Bekijk de prijzen", href: "#prijzen" },
    image: "hero",
    layout: "split",
  },
  sections: [
    {
      type: "services",
      id: "behandelingen",
      title: "Vijf dingen die we *graag* doen",
      intro: "Elke behandeling begint met een gesprek in de spiegel: wat wil je, wat doet je haar zelf, en wat houd je thuis vol.",
      items: [
        { title: "Knippen & föhnen", description: "Wassen, knippen op je haartype en in model föhnen. Met uitleg hoe je het thuis zelf zo krijgt.", icon: "scissors", price: "vanaf € 46", duration: "45 min" },
        { title: "Balayage", description: "Met de hand geschilderde, zachte lichtpartijen die mooi uitgroeien. Inclusief toner en verzorging.", icon: "sun", price: "vanaf € 145", duration: "2,5 uur" },
        { title: "Opsteken & styling", description: "Voor een bruiloft, gala of gewoon omdat het kan. Graag met een foto van wat je in gedachten hebt.", icon: "spark", price: "vanaf € 55", duration: "60 min" },
        { title: "Barbercut", description: "Schaar of tondeuse, van klassieke taper tot skin fade, afgewerkt met strakke contouren.", icon: "scissors", price: "€ 34", duration: "40 min" },
        { title: "Baard & hot towel", description: "Baard in model, contouren met het mes en een warme handdoek om af te sluiten.", icon: "drop", price: "€ 29", duration: "30 min" },
      ],
    },
    {
      type: "about",
      id: "salon",
      title: "Eén salon, *twee ambachten*",
      paragraphs: [
        "Aan de ene kant de wasbakken en het daglicht van de stylisten, aan de andere kant de leren stoelen van de barbiers. Avondgoud is één ruimte waar iedereen welkom is, ongeacht de lengte van je haar.",
        "We werken op afspraak, zodat er tijd is om te luisteren voor de schaar erin gaat. Je kiest zelf of je een vaste stylist wilt of gewoon het eerste vrije moment.",
        "De koffie komt van de branderij om de hoek, de producten kiezen we op wat ze doen in plaats van op hoe ze ruiken.",
      ],
      image: "about",
      highlights: ["Stylisten en barbiers onder één dak", "Donderdag open tot 21:00", "Online boeken bij wie jij wilt"],
    },
    {
      type: "menu",
      id: "prijzen",
      title: "De *prijslijst*",
      intro: "Prijzen zijn richtprijzen voor kort tot halflang haar. Bij lang of heel dik haar overleggen we vooraf wat het wordt.",
      categories: [
        {
          name: "Dames",
          items: [
            { name: "Knippen & föhnen", description: "Wassen, knippen en in model föhnen", price: "€ 46" },
            { name: "Pony bijwerken", description: "Tussendoor, zonder wassen", price: "€ 12" },
            { name: "Wassen & föhnen", description: "Glad, golvend of met volume", price: "€ 32" },
            { name: "Opsteken & styling", description: "Inclusief proefmoment bij een bruiloft", price: "€ 55", tags: ["Op afspraak"] },
          ],
        },
        {
          name: "Kleur",
          items: [
            { name: "Uitgroei kleuren", description: "Tot 3 cm, inclusief verzorging", price: "€ 58" },
            { name: "Volledige kleuring", price: "€ 72", description: "Eén tint van aanzet tot punt" },
            { name: "Balayage", description: "Met toner en verzorgende kuur", price: "€ 145" },
            { name: "Glossing", description: "Glans en kleurcorrectie in één", price: "€ 38" },
          ],
        },
        {
          name: "Heren & barbier",
          items: [
            { name: "Barbercut", description: "Schaar of tondeuse, met contouren", price: "€ 34" },
            { name: "Skin fade", description: "Strak tot op de huid uitgelopen", price: "€ 38" },
            { name: "Knippen & baard", description: "De complete behandeling", price: "€ 52", tags: ["Favoriet"] },
            { name: "Kinderen tot 12 jaar", description: "Rustig en zonder haast", price: "€ 22" },
          ],
        },
        {
          name: "Baard & verzorging",
          items: [
            { name: "Baard in model", description: "Trimmen en contouren met het mes", price: "€ 24" },
            { name: "Hot towel shave", description: "Klassiek scheren met warme handdoek", price: "€ 29" },
            { name: "Hoofdhuidbehandeling", description: "Reinigen, masseren en voeden", price: "€ 26" },
          ],
        },
      ],
      note: "Voorbeeldprijzen voor deze demonstratie. Betalen kan met kaart of contant.",
    },
    {
      type: "team",
      id: "team",
      title: "Kies wie je *knipt*",
      intro: "Drie stoelen, drie specialismen. In de boekingskaart kies je zelf bij wie, of laat het aan ons.",
      members: [
        { name: "Snit & föhn", role: "Stylist", bio: "Precisiewerk met de schaar, van bob tot lange lagen. Föhnt je haar zo dat je weet hoe het thuis moet.", image: "team0" },
        { name: "Fades & baard", role: "Barbier", bio: "Tapers, skin fades en baarden in model. Werkt het liefst met wat je haar zelf al doet.", image: "team1" },
        { name: "Kleur & textuur", role: "Kleurspecialist", bio: "Balayage, glossing en kleur op krullend haar. Begint altijd met een strengtest.", image: "team2" },
      ],
    },
    { type: "gallery", id: "lookbook", title: "Uit het *lookbook*", images: ["g1", "g2", "g3", "g4", "g5", "g6"] },
    {
      type: "booking",
      id: "afspraak",
      title: "Boek je *moment*",
      body: "Kies je behandeling, bij wie je wilt zitten en wanneer het je past. We bevestigen je afspraak binnen een werkdag.",
      kind: "appointment",
      options: ["Knippen & föhnen", "Balayage", "Opsteken & styling", "Barbercut", "Baard & hot towel", "Uitgroei kleuren", "Knippen & baard"],
    },
    { type: "hours", id: "openingstijden", title: "Open tot de *zon* zakt", note: "Op donderdag knippen we door tot 21:00, voor wie overdag niet weg kan. Op maandag en zondag is de salon dicht." },
    {
      type: "faq",
      id: "vragen",
      title: "Goed om te weten",
      items: [
        { q: "Kan ik ook zonder afspraak binnenlopen?", a: "Bij de barbiers soms wel, als er een stoel vrij is. Voor kleur en langere behandelingen werken we altijd op afspraak." },
        { q: "Hoe werkt een kleuradvies?", a: "Voor een eerste kleuring of balayage plannen we tien minuten extra om je haar te bekijken en een strengtest te doen." },
        { q: "Wat als ik mijn afspraak moet verzetten?", a: "Laat het ons uiterlijk een dag van tevoren weten, dan zoeken we samen een nieuw moment." },
      ],
    },
    { type: "cta", id: "boek", title: "Klaar voor je *gouden uur*?", body: "Kies een behandeling en een moment. Wij zorgen voor de rest, en voor de koffie.", cta: { label: "Boek je afspraak", href: "#afspraak" } },
  ],
  footer: { blurb: "Kapsalon en barbier in Gent. Knippen, kleuren en barberen op afspraak, in het mooiste licht van de dag." },
};
