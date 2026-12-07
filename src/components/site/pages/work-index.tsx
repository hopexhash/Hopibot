import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactSection, CtaBand, JsonLd, SiteFooter } from "@/components/site/parts";
import { SiteHeader } from "@/components/site/site-client";
import { Words } from "@/components/site/split";
import type { Locale } from "@/lib/site/i18n";
import { allProjects, clientCount, inLang, projectPathIn } from "@/lib/site/projects";
import { breadcrumbLd } from "@/lib/site/seo";
import { seoMeta } from "@/lib/site/seo-meta";
import { demoHref, shot } from "@/lib/site/work";
import { getSiteData } from "@/server/site";
import "@/components/site/work.css";

const PATH = { nl: "/werk", en: "/en/work" };

/** The number of demos written out ("twaalf"), or as digits above twelve. */
const WORDS = {
  nl: ["nul", "een", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien", "elf", "twaalf"],
  en: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"],
};
const word = (lang: Locale, n: number) => WORDS[lang][n] ?? String(n);
const count = (lang: Locale) => word(lang, allProjects().length);
/** Number of demos (the portfolio without the client projects), written out. */
const demoCount = (lang: Locale) => word(lang, allProjects().length - clientCount());
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const T = {
  nl: {
    title: (n: string) => `Werk: ${n} websites van HOPI, live te bekijken | HOPI`,
    description: (n: string) => `Bekijk ons werk: ${n} complete websites, van elektricien tot advocatenkantoor. Een echte klantwebsite en demo-websites, elk met een eigen ontwerp, op desktop en mobiel.`,
    label: "(Werk)",
    demos: "websites",
    h1: "Werk dat blijft hangen",
    lead: (n: string, demos: string) =>
      `${capital(n)} complete websites, elk met een eigen ontwerp, eigen letters en een eigen karakter. De eerste is een echte klantwebsite, live voor een bestaand bedrijf. De andere ${demos} zijn demo's: wij ontwierpen en bouwden ze voor fictieve bedrijven, om te laten zien wat we leveren. Elke website werkt echt: open hem en klik door alle onderdelen, ook op je telefoon.`,
    index: "Al het werk",
    list: "Websites",
    demo: "Demo",
    client: "Klantproject",
    liveClient: "Bekijk website",
    viewClient: "Open website",
    moreClient: "Over dit project",
    concept: "Ontwerpconcept",
    type: "Typografie",
    live: "Bekijk demo",
    view: "Open demo",
    want: "Ik wil deze website",
    more: "Over dit ontwerp",
    band: "Jouw website als volgende?",
    crumb: "Werk",
  },
  en: {
    title: (n: string) => `Work: ${n} websites by HOPI, viewable live | HOPI`,
    description: (n: string) => `See our work: ${n} complete websites, from electrician to law firm. A real client website and demo websites, each with its own design, on desktop and mobile.`,
    label: "(Work)",
    demos: "websites",
    h1: "Work that sticks",
    lead: (n: string, demos: string) =>
      `${capital(n)} complete websites, each with its own design, its own typefaces and its own character. The first is a real client website, live for an existing business. The other ${demos} are demos: we designed and built them for fictional businesses to show what we deliver. Every website really works: open it and click through every part, on your phone too. The demo websites themselves are in Dutch.`,
    index: "All work",
    list: "Websites",
    demo: "Demo",
    client: "Client project",
    liveClient: "View website",
    viewClient: "Open website",
    moreClient: "About this project",
    concept: "Design concept",
    type: "Typography",
    live: "View demo",
    view: "Open demo",
    want: "I want this website",
    more: "About this design",
    band: "Your website next?",
    crumb: "Work",
  },
};

export function workIndexMetadata(lang: Locale) {
  const t = T[lang];
  const n = count(lang);
  return seoMeta({ title: t.title(n), description: t.description(n), path: PATH[lang] });
}

export async function WorkIndexPage({ lang }: { lang: Locale }) {
  const data = await getSiteData();
  const t = T[lang];
  const path = PATH[lang];
  const projects = allProjects().map((p) => inLang(p, lang));
  return (
    <>
      <SiteHeader />
      <main id="inhoud">
        <section className="wk-hero">
          <div className="wrap3">
            <p className="lbl mono">
              <span>{t.label}</span> {projects.length} {t.demos}
            </p>
            <h1 className="disp" data-in>
              <Words text={t.h1} />
            </h1>
            <p className="wk-lead">{t.lead(count(lang), demoCount(lang))}</p>
            <nav className="pf-index mono" aria-label={t.index}>
              {projects.map((p, i) => (
                <a key={p.key} href={`#${p.key}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span> {p.industry}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="sg" aria-label={t.list}>
          <div className="sg-grid">
            {projects.map((p, i) => {
              const href = demoHref(p.key);
              const live = p.concept ? t.live : t.liveClient;
              const view = p.concept ? t.view : t.viewClient;
              const wide = Math.floor(i / 2) % 2 === 0 ? i % 2 === 0 : i % 2 === 1;
              return (
                <article key={p.key} id={p.key} className={`sg-card${wide ? " is-wide" : ""}`} style={{ "--tone": p.tone, "--on": p.on } as CSSProperties} data-in>
                  <a href={href} target="_blank" rel="noopener" className="sg-shot" data-track="portfolio_click" data-track-label={p.key} data-track-location={path} aria-label={`${live}: ${p.work.name}`} data-cursor={view}>
                    <span className="sg-frame">
                      <img
                        className="sg-desk"
                        src={shot(p.key, "d-1440")}
                        srcSet={`${shot(p.key, "d-720")} 720w, ${shot(p.key, "d-1440")} 1440w`}
                        sizes={wide ? "(min-width: 1000px) 58vw, 100vw" : "(min-width: 1000px) 40vw, 100vw"}
                        alt=""
                        width={1440}
                        height={900}
                        loading={i < 2 ? "eager" : "lazy"}
                        fetchPriority={i === 0 ? "high" : undefined}
                        decoding="async"
                      />
                    </span>
                    <span className="sg-phone" aria-hidden="true">
                      <img src={shot(p.key, "m-390")} alt="" width={390} height={844} loading="lazy" decoding="async" />
                    </span>
                    <span className="sg-pill mono" aria-hidden="true">
                      {view} <ArrowUpRight />
                    </span>
                  </a>
                  <div className="sg-meta">
                    <p className="sg-n mono">
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <i aria-hidden="true" />
                      {p.industry}
                      <span className={`sg-kind${p.concept ? "" : " is-client"}`}>{p.concept ? t.demo : t.client}</span>
                    </p>
                    <h2 className="sg-name">{p.work.name}</h2>
                    <p className="sg-line">{p.line}</p>
                    <div className="sg-actions">
                      <a href={href} target="_blank" rel="noopener" className="btn btn-dark" data-track="portfolio_click" data-track-label={p.key} data-track-location={path}>
                        {live} <ArrowUpRight aria-hidden="true" />
                      </a>
                      <Link href={projectPathIn(p.key, lang)} className="sg-more mono" data-pt={p.work.name}>
                        {p.concept ? t.more : t.moreClient} <ArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <CtaBand location={path} title={t.band} lang={lang} />
        <ContactSection data={data} source={path} lang={lang} />
      </main>
      <SiteFooter data={data} lang={lang} />
      <JsonLd data={breadcrumbLd([{ name: t.crumb, path }])} />
    </>
  );
}
