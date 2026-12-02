import type { SiteSpec } from "@/lib/site-spec";

/**
 * Demo content of the Legalis template: a fictional law firm in The Hague. Everything here is
 * invented for the demonstration and labelled as such by the demo bar; it contains no reviews,
 * ratings, awards, track records or numbers presented as facts.
 */

const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const img = (key: string, id: string, alt: string, w?: number) => ({ key, src: u(id, w), alt, license: "stock" as const, credit: "Unsplash" });

export const sample: SiteSpec = {
  meta: {
    title: "Hofstede Lambrecht Advocaten | Advocatenkantoor in Den Haag",
    description: "Advocatenkantoor in Den Haag voor ondernemers, instellingen en bestuurders: ondernemingsrecht, contracten, arbeidsrecht, bestuursrecht en procesrecht.",
    lang: "nl",
    keywords: ["advocaat Den Haag", "advocatenkantoor Den Haag", "ondernemingsrecht", "arbeidsrecht", "bestuursrecht", "procesrecht"],
  },
  theme: { template: "corporate", design: "legalis", variation: 0, primary: "#0f1c2e", accent: "#b8914a", mode: "light", font: "Cormorant Garamond", radius: "sharp" },
  business: {
    name: "Hofstede Lambrecht Advocaten",
    tagline: "Advocaten voor ondernemers, instellingen en bestuurders",
    phone: null,
    email: null,
    address: null,
    city: "Den Haag",
    mapsUrl: null,
    openingHours: ["Maandag – Vrijdag: 08:30 – 17:30", "Zaterdag: Gesloten", "Zondag: Gesloten"],
  },
  images: [
    img("hero", "1505664194779-8beaceb93744", "Donkere bibliotheek met rijen oude juridische boeken en marmeren borstbeelden", 1600),
    img("about", "1590381105924-c72589b9ef3f", "Spreekkamer met houten lambrisering, boekenkasten en lampen met warm licht"),
    img("art:svc0", "1431540015161-0bf868a2d407", "Lege vergaderzaal met leren stoelen rond een lange tafel en hoge ramen"),
    img("art:svc1", "1450101499163-c8848c66ca85", "Een hand ondertekent een overeenkomst met een pen"),
    img("art:svc2", "1551836022-d5d88e9218df", "Twee vrouwen in gesprek aan een houten tafel met een laptop"),
    img("art:svc3", "1436450412740-6b988f486c6b", "Zuilen en fronton van een klassiek gerechtsgebouw van onderaf"),
    img("art:svc4", "1497366754035-f200968a6e72", "Lichte kantoorgang met glazen wanden en zwarte kozijnen"),
    img("art:svc5", "1589829545856-d10d557cf95f", "Bronzen beeld van Vrouwe Justitia met weegschaal en zwaard"),
    img("art:team0", "1573497019940-1c28c88b4f3e", "Portret van een vrouw met krullend haar in een gestreept vest op kantoor"),
    img("art:team1", "1519085360753-af0119f7cbe7", "Portret van een man in donker pak met das, de armen over elkaar"),
    img("art:team2", "1560250097-0b93528c311a", "Portret van een man met bril in een donker colbert"),
    img("art:team3", "1573496359142-b8d87734a5a2", "Portret van een vrouw in een grijs colbert met een laptop op schoot"),
    img("art:g1", "1479142506502-19b3a3b7ff33", "Oude ingebonden boeken op een houten plank in warm licht"),
    img("art:g2", "1507679799987-c73779587ccf", "Man in donker pak knoopt zijn colbert dicht op een trap"),
    img("art:g3", "1521791055366-0d553872125f", "Ondertekening van een document aan een houten tafel"),
  ],
  hero: {
    eyebrow: "Advocatenkantoor",
    headline: "Recht doen aan *uw zaak*",
    subheadline: "Hofstede Lambrecht Advocaten staat ondernemers, instellingen en bestuurders bij: met helder advies vooraf, scherpe stukken onderweg en een vaste advocaat die het overzicht houdt — tot in de rechtszaal als het moet.",
    primaryCta: { label: "Vertrouwelijk contact", href: "#contact" },
    secondaryCta: { label: "Praktijkgebieden", href: "#praktijk" },
    image: "hero",
    layout: "split",
    note: "De kantoorbibliotheek",
  },
  sections: [
    {
      type: "services",
      id: "praktijk",
      title: "Zes praktijken, *één* vaste advocaat",
      intro: "Wij werken voor ondernemingen, instellingen en hun bestuurders. Elke zaak heeft één vaste advocaat, die de juiste specialist aanschuift wanneer uw vraag daarom vraagt.",
      items: [
        { title: "Ondernemingsrecht", description: "Oprichting, aandeelhoudersovereenkomsten, herstructureringen en overnames: juridisch sluitend, en afgestemd op hoe uw onderneming werkelijk werkt.", icon: "chart", price: null, duration: null },
        { title: "Contractenrecht", description: "Leverings-, samenwerkings- en licentieovereenkomsten en algemene voorwaarden die helder zijn opgesteld en standhouden wanneer het erop aankomt.", icon: "check", price: null, duration: null },
        { title: "Arbeidsrecht", description: "Advies aan werkgevers over arbeidsovereenkomsten, reorganisaties, ontslag en medezeggenschap — zorgvuldig in de uitvoering, nuchter in de toon.", icon: "user", price: null, duration: null },
        { title: "Procesrecht", description: "Onderhandelen waar het kan, procederen waar het moet. Wij voeren procedures bij de rechtbank, het gerechtshof en in arbitrage, en bereiden ze grondig voor.", icon: "shield", price: null, duration: null },
        { title: "Huur & vastgoed", description: "Huurovereenkomsten voor kantoor- en winkelruimte, aan- en verkoop van bedrijfsvastgoed en geschillen tussen huurder en verhuurder.", icon: "home", price: null, duration: null },
        { title: "Bestuursrecht", description: "Vergunningen, subsidies, handhaving en aanbestedingen: wij staan u bij in bezwaar en beroep tegen de overheid, en adviseren vóórdat een besluit valt.", icon: "key", price: null, duration: null },
      ],
    },
    {
      type: "about",
      id: "kantoor",
      title: "Een kantoor met *het overzicht*",
      paragraphs: [
        "Goed juridisch advies is pas waardevol als u er iets mee kunt. Daarom eindigt elke analyse bij ons met een keuze die u kunt maken, met de risico's en de kansen naast elkaar op tafel.",
        "Ons kantoor is bewust overzichtelijk gehouden. U werkt met een vaste advocaat die uw organisatie kent en die collega's betrekt zodra een vraagstuk dat vraagt. Zo hoeft u uw verhaal maar één keer te vertellen.",
        "Wij schrijven in begrijpelijke taal, maken vooraf afspraken over aanpak en kosten, en laten tijdig weten als een zaak een andere wending neemt.",
      ],
      image: "about",
      highlights: ["Eén vaste advocaat per zaak", "Opdrachtbevestiging met heldere afspraken vooraf", "Adviezen die beginnen met de conclusie", "Werkzaam in het Nederlands en het Engels"],
    },
    {
      type: "statement",
      id: "overtuiging",
      title: "Een goede advocaat zoekt eerst *de juiste vraag* — het antwoord volgt daarna vanzelf.",
      note: "Waar wij voor staan",
    },
    {
      type: "team",
      id: "advocaten",
      title: "De advocaten",
      intro: "Een compact team, ingericht rond de vragen van ondernemers en instellingen. Open een profiel om te lezen waar elke advocaat zich op richt.",
      members: [
        { name: "mr. Eva Hofstede", role: "Partner · Ondernemingsrecht", bio: "Begeleidt ondernemers en investeerders bij oprichtingen, herstructureringen en overnames, en adviseert over de verhoudingen tussen aandeelhouders.", image: "art:team0" },
        { name: "mr. Joris Lambrecht", role: "Partner · Procesrecht", bio: "Voert procedures en arbitrages en adviseert over de strategie voordat een geschil escaleert. Bereidt elke zitting voor alsof het de enige is.", image: "art:team1" },
        { name: "mr. Ruben Kalff", role: "Advocaat · Bestuursrecht", bio: "Staat ondernemers en instellingen bij in vergunningstrajecten, handhaving en aanbestedingen, in bezwaar en in beroep.", image: "art:team2" },
        { name: "mr. Lotte Verwey", role: "Advocaat · Arbeidsrecht", bio: "Adviseert werkgevers over arbeidsovereenkomsten, reorganisaties en de samenwerking met de ondernemingsraad.", image: "art:team3" },
      ],
    },
    {
      type: "process",
      id: "werkwijze",
      title: "Zo verloopt *een zaak*",
      intro: "Elke opdracht volgt dezelfde zorgvuldige lijn, zodat u op elk moment weet waar u staat en wat er van u wordt gevraagd.",
      steps: [
        { title: "Intake", description: "U schetst uw vraag in een vertrouwelijk gesprek. Wij controleren eerst of we u onafhankelijk kunnen bijstaan." },
        { title: "Analyse", description: "We brengen de feiten, uw juridische positie en de belangen in kaart en leggen de mogelijke routes naast elkaar." },
        { title: "Afspraken", description: "U ontvangt een opdrachtbevestiging met de aanpak, de planning en de tariefafspraken, voordat er werk wordt verricht." },
        { title: "Uitvoering", description: "We onderhandelen, stellen op of procederen, en houden u op vaste momenten op de hoogte van de voortgang." },
      ],
    },
    {
      type: "gallery",
      id: "kantoor-in-beeld",
      title: "Het kantoor *in beeld*",
      images: ["art:g1", "art:g2", "art:g3"],
    },
    {
      type: "faq",
      id: "vragen",
      title: "Veelgestelde *vragen*",
      items: [
        { q: "Hoe verloopt een eerste gesprek?", a: "In het intakegesprek bespreken we uw vraag en de betrokken partijen, en bepalen we of en hoe wij u kunnen helpen. Over de kosten van dat gesprek maken we vooraf een duidelijke afspraak." },
        { q: "Hoe worden de kosten berekend?", a: "Afhankelijk van de opdracht werken we op basis van een uurtarief, een vaste prijs voor een afgebakende opdracht of een combinatie daarvan. U ontvangt de afspraken altijd vooraf schriftelijk." },
        { q: "Wat is een conflictcheck?", a: "Voordat wij een opdracht aannemen, controleren we of we niet al voor een andere betrokken partij werken. Zo kunnen we u onafhankelijk bijstaan." },
        { q: "Staan jullie ook particulieren bij?", a: "Ons kantoor richt zich op ondernemingen, instellingen en bestuurders. Voor particuliere vragen verwijzen we u graag door naar een passend kantoor." },
        { q: "Kunnen we in het Engels samenwerken?", a: "Ja. Adviezen, contracten en correspondentie kunnen in het Nederlands of in het Engels worden opgesteld." },
      ],
    },
    {
      type: "contact",
      id: "contact",
      title: "Vertrouwelijk *contact*",
      body: "Beschrijf in een paar zinnen waar uw vraag over gaat en welke partijen erbij betrokken zijn. Wij gebruiken uw gegevens alleen voor een conflictcheck en een eerste reactie, binnen één werkdag.",
      showForm: true,
      showMap: false,
    },
  ],
  footer: { blurb: "Hofstede Lambrecht Advocaten — advocaten voor ondernemers, instellingen en bestuurders in Den Haag." },
};
