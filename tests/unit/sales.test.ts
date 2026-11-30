import { describe, expect, it } from "vitest";
import { DEFAULT_CATALOG, priceOrder, recommendedAddons } from "@/lib/catalog";
import { writtenEmail } from "@/lib/email/templates";
import { isSupportedCountry, languageFor, marketCountry, resolveMarket } from "@/lib/markets";
import { opportunityScore } from "@/lib/opportunity";
import { assessOutreach } from "@/lib/outreach-compliance";
import { nextBatch, withinWorkingHours } from "@/server/orchestrator/autopilot";
import { parseObjectiveHeuristically } from "@/server/orchestrator/planner";

describe("market restriction (Netherlands and Belgium only)", () => {
  it("accepts every spelling of the two markets and nothing else", () => {
    for (const c of ["Netherlands", "Nederland", "nl", "België", "Belgique", "Belgium"]) expect(isSupportedCountry(c), c).toBe(true);
    for (const c of ["Germany", "Duitsland", "France", "United Kingdom", "", null]) expect(isSupportedCountry(c), String(c)).toBe(false);
    expect(marketCountry.parse("belgië")).toBe("Belgium");
    expect(() => marketCountry.parse("Germany")).toThrow(/outside the supported markets/);
    expect(resolveMarket("Nederland")?.code).toBe("NL");
  });

  it("never plans discovery outside the supported markets", () => {
    expect(parseObjectiveHeuristically("Find 20 restaurants in Berlin, Germany").discovery!.country).toBe("Netherlands");
    expect(parseObjectiveHeuristically("Find 20 bakeries in Antwerp, Belgium").discovery!.country).toBe("Belgium");
  });

  it("chooses the language from the location", () => {
    expect(languageFor({ country: "Netherlands", city: "Rotterdam" })).toBe("nl");
    expect(languageFor({ country: "Belgium", city: "Antwerpen", postalCode: "2000" })).toBe("nl");
    expect(languageFor({ country: "Belgium", city: "Liège", postalCode: "4000" })).toBe("fr");
    expect(languageFor({ country: "Belgium", city: "Charleroi" })).toBe("fr");
    expect(languageFor({ country: "Belgium", city: "Bruxelles", postalCode: "1000" })).toBe("fr");
    expect(languageFor({ country: "Belgium", city: "Brussel", postalCode: "1000", ownText: "Welkom bij onze zaak — openingsuren" })).toBe("nl");
  });
});

describe("autopilot limits", () => {
  const base = { enabled: true, startHour: 8, endHour: 20, days: [1, 2, 3, 4, 5], country: "Netherlands" as const, cities: ["Rotterdam", "Utrecht"], otherCities: [] as string[], categories: ["restaurant", "barbershop"], dailyDiscoveryLimit: 12, dailyWebsiteLimit: 3 };
  it("takes turns between the two countries and never leaves them", () => {
    const both = { ...base, otherCities: ["Mechelen"] };
    const seq = [0, 1, 2, 3].map((i) => nextBatch(both, { discovered: 0, websites: 0 }, i));
    expect(seq.map((b) => `${b?.city}/${b?.country}`)).toEqual(["Rotterdam/Netherlands", "Mechelen/Belgium", "Utrecht/Netherlands", "Rotterdam/Netherlands"]);
    expect(seq.every((b) => b?.country === "Netherlands" || b?.country === "Belgium")).toBe(true);
  });
  it("never plans beyond the daily allowance and rotates cities and industries", () => {
    expect(nextBatch(base, { discovered: 0, websites: 0 }, 0)).toEqual({ city: "Rotterdam", country: "Netherlands", category: "restaurant", limit: 10, topN: 2 });
    expect(nextBatch(base, { discovered: 10, websites: 2 }, 1)).toEqual({ city: "Utrecht", country: "Netherlands", category: "restaurant", limit: 2, topN: 1 });
    expect(nextBatch(base, { discovered: 4, websites: 3 }, 2)).toMatchObject({ city: "Rotterdam", category: "barbershop", topN: 0 });
    expect(nextBatch(base, { discovered: 12, websites: 0 }, 3)).toBeNull();
    expect(nextBatch({ ...base, enabled: false }, { discovered: 0, websites: 0 }, 0)).toBeNull();
    expect(nextBatch({ ...base, cities: [] }, { discovered: 0, websites: 0 }, 0)).toBeNull();
  });
  it("only works inside the configured hours (Amsterdam time)", () => {
    expect(withinWorkingHours(base, new Date("2026-11-25T10:00:00Z"))).toBe(true); // Wednesday 11:00
    expect(withinWorkingHours(base, new Date("2026-11-25T21:30:00Z"))).toBe(false); // 22:30
    expect(withinWorkingHours(base, new Date("2026-11-28T10:00:00Z"))).toBe(false); // Saturday
  });
});

describe("price catalogue", () => {
  it("ships the agreed default prices", () => {
    const price = (list: { key: string; priceCents: number | null }[], k: string) => list.find((x) => x.key === k)?.priceCents;
    expect([price(DEFAULT_CATALOG.packages, "starter"), price(DEFAULT_CATALOG.packages, "business"), price(DEFAULT_CATALOG.packages, "premium")]).toEqual([30000, 50000, 70000]);
    expect([price(DEFAULT_CATALOG.plans, "hosting"), price(DEFAULT_CATALOG.plans, "care"), price(DEFAULT_CATALOG.plans, "growth")]).toEqual([5000, 8000, 15000]);
    expect(price(DEFAULT_CATALOG.addons, "ordering")).toBeNull();
  });

  it("prices orders on the server and keeps one-time and monthly apart", () => {
    const r = priceOrder(DEFAULT_CATALOG, { packageKey: "business", planKey: "care", addons: { pages: 3, logo: 1, ordering: 1, unknown: 2 } });
    if ("error" in r) throw new Error(r.error);
    expect(r.oneTimeCents).toBe(50000 + 3 * 4000 + 10000);
    expect(r.monthlyCents).toBe(8000);
    expect(r.onRequest).toHaveLength(1);
    expect(r.lines.some((l) => l.key === "unknown")).toBe(false);
  });

  it("rejects unknown or disabled packages", () => {
    expect("error" in priceOrder(DEFAULT_CATALOG, { packageKey: "nope" })).toBe(true);
    const off = { ...DEFAULT_CATALOG, packages: DEFAULT_CATALOG.packages.map((p) => ({ ...p, enabled: p.key !== "starter" })) };
    expect("error" in priceOrder(off, { packageKey: "starter" })).toBe(true);
  });

  it("recommends add-ons that fit the industry", () => {
    expect(recommendedAddons(DEFAULT_CATALOG, ["booking", "menu", "nope"]).map((a) => a.key)).toEqual(["booking", "menu"]);
  });
});

describe("opportunity score", () => {
  it("is highest without a website and low for a healthy one", () => {
    expect(opportunityScore({ websiteStatus: "verified_none", audit: null }).score).toBeGreaterThanOrEqual(90);
    const good = opportunityScore({ websiteStatus: "has_website", audit: { https: true, responseMs: 400, bytes: 90000, hasViewport: true, h1Count: 1, hasContactForm: true, hasContactPage: true, hasStructuredData: true, hasOpenGraph: true, outdatedSignals: [], seoIssues: [], phones: ["+31"] } });
    expect(good.score).toBeLessThan(15);
    const bad = opportunityScore({ websiteStatus: "has_website", lang: "nl", audit: { https: false, responseMs: 5200, hasViewport: false, h1Count: 0, hasContactForm: false, hasContactPage: false, hasStructuredData: false, hasOpenGraph: false, outdatedSignals: ["legacy HTML tags", "no HTTPS"], seoIssues: ["missing meta description", "no H1"], phones: [] } });
    expect(bad.score).toBeGreaterThan(65);
    expect(bad.areas).toHaveLength(7);
    // Findings are observations in the prospect's language — never revenue or customer-loss estimates.
    const text = bad.areas.flatMap((a) => a.findings).join(" ");
    expect(text).toMatch(/telefoons/);
    expect(text).not.toMatch(/€|omzet|revenue|klanten verliest|lost customers/i);
  });
});

describe("permission-based outreach", () => {
  const generic = { isGeneric: true, source: "website" };
  it("needs a recorded basis before anything can be sent", () => {
    expect(assessOutreach({ country: "Netherlands", permission: "unknown", contact: generic }).decision).toBe("review");
    expect(assessOutreach({ country: "Netherlands", permission: "legitimate_interest", contact: generic }).decision).toBe("send");
    expect(assessOutreach({ country: "Belgium", permission: "consent", contact: { isGeneric: false, source: "manual" } }).decision).toBe("send");
    expect(assessOutreach({ country: "Netherlands", permission: "legitimate_interest", contact: { isGeneric: false, source: "hunter" } }).decision).toBe("review");
  });
  it("blocks opt-outs, missing addresses and unsupported countries", () => {
    expect(assessOutreach({ country: "Netherlands", permission: "opted_out", contact: generic }).decision).toBe("blocked");
    expect(assessOutreach({ country: "Netherlands", permission: "consent", contact: null }).decision).toBe("blocked");
    expect(assessOutreach({ country: "Germany", permission: "unknown", contact: generic }).decision).toBe("blocked");
  });
});

describe("HTML email", () => {
  const ctx = { lang: "nl" as const, siteUrl: "https://app.example", company: { name: "Agency", address: "Straat 1", kvk: "", website: "", email: "", phone: "" }, senderName: "Agency", replyTo: "hi@app.example", fromPrice: "€ 299", vat: "21%" };
  it("contains the calls to action, the opt-out, and escapes content", () => {
    const html = writtenEmail({
      ctx,
      kind: "intro",
      audience: "outreach",
      subject: "Een websiteconcept",
      paragraphs: ["Hoi <b>team</b>,", "Ik maakte een concept.", "Groet,"],
      businessName: "Bakkerij & Zn",
      previewUrl: "https://app.example/d/bakkerij",
      design: { bg: "#fbeee6", ink: "#3b1e24", accent: "#b8455b", displayFont: "Georgia" },
      unsubscribeUrl: "https://app.example/u/tok",
    });
    for (const s of ["Bekijk je websiteconcept", "Bekijk pakketten en prijzen", "https://app.example/d/bakkerij#order", "https://app.example/u/tok", "vanaf € 299 eenmalig, inclusief 21% btw", "openbaar vermeld"]) expect(html).toContain(s);
    expect(html).toContain("Bakkerij &amp; Zn");
    expect(html).not.toContain("<b>team</b>");
    expect(html).not.toMatch(/<script/i);
    // The written closing becomes the signature, not a stray paragraph.
    expect(html.match(/Groet,/g)).toHaveLength(1);
  });
  it("writes a plain message without a concept when there is no preview", () => {
    const html = writtenEmail({ ctx, kind: "message", audience: "outreach", subject: "Hallo", paragraphs: ["Hoi,", "Een vraag."], businessName: "X", unsubscribeUrl: "https://app.example/u/tok" });
    expect(html).not.toContain("websiteconcept");
    expect(html).toContain("Een vraag.");
  });
});

import { classify, computeRedesignScore, isConcreteProblem, isQualifiedLead, measuredLeadReasons, measuredNeeds, type AiAssessment, type Measured } from "@/lib/qualification";
import { mockInspection } from "@/server/inspection/qualify";

describe("website redesign qualification", () => {
  const good = mockInspection("https://good.example", 0);
  const broken = mockInspection("https://broken.example", 3);
  const twoProblems = { approach: true, problems: ["The footer still displays Copyright 2019 and the phone layout scrolls sideways by 240px.", "The mobile navigation overlaps the business logo on a 390px screen."], reasoning: "Visible problems." };

  it("never qualifies a professional-looking site, whatever the technical findings", () => {
    const m: Measured = { ...good.measured, https: false, legacyMarkup: ["jQuery 1.12", "table-based layout"], brokenNavLinks: ["/a", "/b"], navLinksChecked: 4, copyrightYear: 2016, loadMs: 9000, mobileLoadMs: 9000, ctaCount: 0 };
    const ai: AiAssessment = { ...good.assessment, verdict: "excellent", ratings: { mobile: 0, visual: 0, structure: 0, freshness: 8, technical: 9, conversion: 6 } };
    const s = computeRedesignScore(m, ai);
    expect(s.score).toBeLessThan(25);
    expect(s.exclusion).toBeTruthy();
    expect(classify(s.score, twoProblems).qualification).toBe("excellent");
  });

  it("caps a modern site below the lead range", () => {
    const s = computeRedesignScore(good.measured, { ...good.assessment, verdict: "modern", ratings: { mobile: 4, visual: 5, structure: 5, freshness: 9, technical: 9, conversion: 9 } });
    expect(s.score).toBeLessThan(40);
    expect(classify(s.score, twoProblems).qualification).toBe("good");
  });

  it("does not let a 'looks fine' verdict hide a measurably broken phone layout", () => {
    const s = computeRedesignScore(broken.measured, { ...broken.assessment, verdict: "modern" });
    expect(s.exclusion).toBeNull();
  });

  it("scores a visibly broken, dated site as a strong lead and reports what was measured", () => {
    const s = computeRedesignScore(broken.measured, broken.assessment);
    expect(s.score).toBeGreaterThanOrEqual(70);
    expect(measuredNeeds(broken.measured).mobile.findings.join(" ")).toMatch(/scrolls sideways/);
    expect(["qualified", "high_priority"]).toContain(classify(s.score, twoProblems).qualification);
  });

  it("requires the independent verification and two concrete problems", () => {
    expect(classify(80, { approach: false, problems: [], reasoning: "Looks professional." }).qualification).toBe("rejected");
    expect(classify(80, { approach: true, problems: ["The website could look more modern.", "The website uses WordPress."], reasoning: "x" }).qualification).toBe("rejected");
    expect(classify(80, null).qualification).toBe("review");
    expect(classify(80, twoProblems).qualification).toBe("qualified");
    expect(classify(90, twoProblems).qualification).toBe("high_priority");
  });

  it("keeps 55–59 at 'needs review', qualifies from 60, never below 55", () => {
    expect(classify(57, twoProblems).qualification).toBe("review");
    expect(classify(62, twoProblems).qualification).toBe("qualified");
    expect(classify(50, twoProblems).qualification).toBe("average");
    expect(classify(30, twoProblems).qualification).toBe("good");
    expect(classify(10, twoProblems).qualification).toBe("excellent");
  });

  it("rejects generic remarks as problems", () => {
    expect(isConcreteProblem("The website could benefit from animations.")).toBe(false);
    expect(isConcreteProblem("The website uses WordPress.")).toBe(false);
    expect(isConcreteProblem("The mobile navigation overlaps the business logo, and the page needs horizontal scrolling.")).toBe(true);
  });
});

import { categoryFor, categoryTag, statusFor } from "@/lib/activity";

describe("activity events", () => {
  it("files website inspection under its own stage even though the discovery agent runs it", () => {
    expect(categoryFor("lead_finder", "inspection.open")).toBe("analysis");
    expect(categoryFor("lead_finder", "discovery.search")).toBe("discovery");
    expect(categoryFor("lead_finder", "contact.found")).toBe("contacts");
    expect(categoryFor("orchestrator", null)).toBe("system");
    expect(categoryTag("analysis")).toBe("WEBSITE ANALYZER");
  });
  it("derives the status from the level unless the agent stated one", () => {
    expect(statusFor("error")).toBe("failed");
    expect(statusFor("warn")).toBe("warning");
    expect(statusFor("info")).toBe("info");
    expect(statusFor("info", "running")).toBe("running");
    expect(statusFor("info", "made-up")).toBe("info");
  });
});

import { extractEmails } from "@/server/audit/website-audit";

describe("public email extraction", () => {
  it("reads addresses written with HTML character codes and drops malformed ones", () => {
    const html = '<a href="mailto:info@bakker.nl">mail</a> <p>i&#110;&#102;&#111;&#064;t&#104;&#101;pan&#116;&#114;y.&#110;l</p> <img src="logo@2x.png">';
    expect(extractEmails(html).sort()).toEqual(["info@bakker.nl", "info@thepantry.nl"]);
  });
});

import { classifyFailure } from "@/server/inspection/reachability";

describe("dead website detection", () => {
  it("counts only failures a visitor would also hit", () => {
    expect(classifyFailure(Object.assign(new Error("fetch failed"), { cause: { code: "ENOTFOUND" } })).hard).toBe(true);
    expect(classifyFailure(Object.assign(new Error("fetch failed"), { cause: { code: "ECONNREFUSED" } })).hard).toBe(true);
    expect(classifyFailure(new Error("certificate has expired")).hard).toBe(true);
  });
  it("never treats a timeout or a blocked request as a dead website", () => {
    expect(classifyFailure(new Error("This operation was aborted")).hard).toBe(false);
    expect(classifyFailure(new Error("page.goto: Timeout 30000ms exceeded")).hard).toBe(false);
    expect(classifyFailure(new Error("example.nl resolves to a blocked address.")).hard).toBe(false);
  });
  it("makes a confirmed dead website a lead", () => {
    expect(isQualifiedLead("website_down")).toBe(true);
    expect(isQualifiedLead("not_inspected")).toBe(false);
  });
});

describe("measured problems make a lead", () => {
  const ok = { https: true, hasViewportMeta: true, mobileOverflowPx: 0, brokenNavLinks: [], brokenImages: 0, hasTelLink: true, hasMailLink: true, hasForm: true, hasContactLink: true, copyrightYear: 2026, currentYear: 2026, loadMs: 1500, mobileLoadMs: 1800 } as never;
  it("finds nothing on a healthy website", () => {
    expect(measuredLeadReasons(ok)).toEqual({ reasons: [], strong: false });
  });
  it("counts a slow website, and a very slow one as strong", () => {
    expect(measuredLeadReasons({ ...(ok as object), mobileLoadMs: 5200 } as never)).toMatchObject({ strong: false, reasons: ["Slow: the page takes 5.2s to load on a phone"] });
    expect(measuredLeadReasons({ ...(ok as object), mobileLoadMs: 9000 } as never).strong).toBe(true);
  });
  it("counts no HTTPS, broken mobile, dead links, no contact and an old copyright", () => {
    const r = measuredLeadReasons({ ...(ok as object), https: false, hasViewportMeta: false, brokenNavLinks: ["/x"], hasTelLink: false, hasMailLink: false, hasForm: false, hasContactLink: false, copyrightYear: 2022 } as never);
    expect(r.strong).toBe(true);
    expect(r.reasons).toHaveLength(5);
  });
});
