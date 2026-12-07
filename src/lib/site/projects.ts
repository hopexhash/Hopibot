import { ALL_DEMOS, type Demo } from "@/demos/catalog";
import { DEMO_EN } from "@/demos/catalog.en";
import { clientByKey, type Client } from "./clients";
import type { Locale } from "./i18n";
import { workByKey, type Work } from "./work";

/**
 * Selected work of the public website. Most entries are a CONCEPT: a complete demo website HOPI
 * made for a fictional business to show what we deliver, labelled as a demo wherever it is shown.
 * A real client website (./clients.ts) has `concept: false`, its own texts and a link to the
 * live site, and is labelled as a client project.
 */
export type Project = {
  key: string;
  /** Industry as shown on the site. */
  industry: string;
  city: string;
  services: string[];
  /** Dominant colour of the design, used for the accent of its panel and page. */
  tone: string;
  on: string;
  line: string;
  summary: string;
  /** The design concept: what was decided and why. */
  idea: string;
  /** What the website contains. */
  sections: string[];
  /** Typefaces of the design. */
  type: string;
  concept: boolean;
  /** The live website of a client project. */
  url?: string;
};

const SERVICES = ["Concept", "Webdesign", "Development", "Copy"];

const project = (d: Demo): Project => ({ key: d.slug, industry: d.category, city: d.city, services: SERVICES, tone: d.tone, on: d.on, line: d.line, summary: d.summary, idea: d.concept, sections: d.sections, type: d.type, concept: true });
const clientProject = (c: Client): Project => ({ key: c.key, industry: c.category, city: c.city, services: c.services, tone: c.tone, on: c.on, line: c.line, summary: c.summary, idea: c.concept, sections: c.sections, type: c.type, concept: false, url: c.url });

/**
 * The portfolio, in this order (the first six are on the homepage): the client project first,
 * then demos chosen for range. Demos that are not listed stay available at /demos/<slug>.
 */
const PORTFOLIO = ["krz-elektrotechniek", "noire", "casaverde", "veloce", "atelier", "aura", "pulseclub", "haven", "forma", "goldenhour", "vitalis", "legalis"];

export const PROJECTS: Project[] = PORTFOLIO.map((key) => {
  const c = clientByKey(key);
  if (c) return clientProject(c);
  return project(ALL_DEMOS.find((d) => d.slug === key)!);
});
/** The client projects in the portfolio. */
export const clientCount = () => PROJECTS.filter((p) => !p.concept).length;

export type ProjectView = Project & { work: Work };
const view = (p: Project): ProjectView => ({ ...p, work: workByKey(p.key)! });

export const allProjects = (): ProjectView[] => PROJECTS.map(view);
/** The six shown on the homepage. */
export const selectedProjects = (): ProjectView[] => PROJECTS.slice(0, 6).map(view);
export const projectByKey = (key: string): ProjectView | undefined => {
  const p = PROJECTS.find((x) => x.key === key);
  return p ? view(p) : undefined;
};
export const projectPath = (key: string) => `/werk/${key}`;

/** A project with its texts in the given language (names, cities and typefaces stay as they are). */
export function inLang<T extends Project & { work?: Work }>(p: T, lang: Locale): T {
  if (lang === "nl") return p;
  const c = clientByKey(p.key);
  if (c) return { ...p, industry: c.en.category, line: c.en.line, summary: c.en.summary, idea: c.en.concept, sections: c.en.sections, ...(p.work ? { work: { ...p.work, type: c.en.category, note: c.en.line } } : {}) };
  const e = (DEMO_EN as Record<string, (typeof DEMO_EN)[keyof typeof DEMO_EN] | undefined>)[p.key];
  if (!e) return p;
  return { ...p, industry: e.category, line: e.line, summary: e.summary, idea: e.concept, sections: e.sections, ...(p.work ? { work: { ...p.work, type: e.category, note: e.line } } : {}) };
}
/** Address of a project page in the given language. */
export const projectPathIn = (key: string, lang: Locale) => (lang === "en" ? `/en/work/${key}` : `/werk/${key}`);
