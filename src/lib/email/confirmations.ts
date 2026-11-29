/**
 * Transactional e-mails: the confirmation to someone who sent a form (an order request on their
 * design page, or a request through the HOPI website) and the alert to the owner. Facts only:
 * what they sent, that nothing was paid, what happens next. Built from the kit like every HOPI
 * e-mail.
 */
import { buttons, featureList, footer, header, heading, layout, paragraph, row, signature } from "./kit";
import type { EmailContext } from "./templates";

const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? "";

type Out = { subject: string; text: string; html: string };

function foot(ctx: EmailContext, reason: string) {
  const nl = ctx.lang === "nl";
  return footer({
    siteUrl: ctx.siteUrl,
    company: ctx.company,
    tagline: nl ? "Webdesign · Nederland & België" : "Web design · Netherlands & Belgium",
    kvkLabel: nl ? "KvK" : "Chamber of Commerce (KvK)",
    reason,
    links: [
      { label: "Website", href: ctx.siteUrl },
      { label: "Privacy", href: `${ctx.siteUrl}${nl ? "/privacy" : "/en/privacy"}` },
    ],
  });
}

/** To the customer, after an order request on their design page. */
export function orderReceivedEmail(o: { ctx: EmailContext; name: string; business: string; lines: string[]; total: string; designUrl: string }): Out {
  const { ctx } = o;
  const nl = ctx.lang === "nl";
  const hi = nl ? `Hoi ${firstName(o.name)},` : `Hi ${firstName(o.name)},`;
  const subject = nl ? `We hebben je aanvraag voor ${o.business} ontvangen` : `We received your request for ${o.business}`;
  const intro = nl
    ? `Bedankt voor je aanvraag voor de website van ${o.business}. Er is nog niets betaald. We nemen contact met je op om de bestelling te bevestigen en de volgende stappen te bespreken.`
    : `Thank you for your request for the ${o.business} website. Nothing has been paid yet. We will contact you to confirm the order and discuss the next steps.`;
  const steps = nl
    ? ["We bevestigen je bestelling persoonlijk.", "Samen lopen we teksten, foto's en wensen door.", "Na je akkoord zetten we de website live op je eigen domein."]
    : ["We confirm your order personally.", "Together we go through the copy, photos and wishes.", "Once you agree, we put the website live on your own domain."];
  const reply = nl ? "Vragen? Beantwoord gewoon deze e-mail." : "Questions? Just reply to this email.";
  const closing = nl ? "Groet," : "Kind regards,";
  const summaryLabel = nl ? "Je aanvraag" : "Your request";
  const html = layout({
    lang: ctx.lang,
    title: subject,
    preheader: intro.slice(0, 140),
    body: [
      header({ siteUrl: ctx.siteUrl, label: nl ? "Aanvraag ontvangen" : "Request received" }),
      row(`${paragraph(hi, { margin: "0 0 22px" })}${heading(nl ? "Je aanvraag is *ontvangen*." : "Your request is *received*.")}${paragraph(intro)}`, { pad: "34px 40px 6px" }),
      row(`${paragraph(summaryLabel, { size: 13, margin: "0 0 8px" })}${featureList([...o.lines, `${nl ? "Totaal" : "Total"}: ${o.total}`])}`, { pad: "10px 40px 10px" }),
      row(`${paragraph(nl ? "Zo gaat het verder" : "What happens next", { size: 13, margin: "0 0 8px" })}${featureList(steps)}`, { pad: "10px 40px 10px" }),
      row(buttons([{ label: nl ? "Bekijk je website" : "View your website", href: o.designUrl, kind: "secondary" }]), { pad: "10px 40px 14px" }),
      row(`${paragraph(reply)}${signature({ closing, name: ctx.senderName })}`, { pad: "10px 40px 34px" }),
      foot(ctx, nl ? "Je ontvangt deze e-mail omdat je een aanvraag hebt gedaan voor een website." : "You are receiving this email because you sent a request for a website."),
    ].join(""),
  });
  const text = [hi, "", intro, "", `${summaryLabel}:`, ...o.lines.map((l) => `- ${l}`), `${nl ? "Totaal" : "Total"}: ${o.total}`, "", ...steps.map((s, i) => `${i + 1}. ${s}`), "", `${nl ? "Je website" : "Your website"}: ${o.designUrl}`, "", reply, "", closing, ctx.senderName].join("\n");
  return { subject, text, html };
}

/** To someone who asked for a website through the HOPI website. */
export function requestReceivedEmail(o: { ctx: EmailContext; name: string; business: string }): Out {
  const { ctx } = o;
  const nl = ctx.lang === "nl";
  const hi = nl ? `Hoi ${firstName(o.name)},` : `Hi ${firstName(o.name)},`;
  const subject = nl ? `We hebben je aanvraag ontvangen` : `We received your request`;
  const intro = nl
    ? `Bedankt voor je aanvraag voor ${o.business}. We bekijken je huidige website en nemen zo snel mogelijk contact met je op. Je zit nergens aan vast.`
    : `Thank you for your request for ${o.business}. We will look at your current website and get in touch as soon as possible. You are not committed to anything.`;
  const reply = nl ? "Wil je nog iets toevoegen? Beantwoord gewoon deze e-mail." : "Anything to add? Just reply to this email.";
  const closing = nl ? "Groet," : "Kind regards,";
  const html = layout({
    lang: ctx.lang,
    title: subject,
    preheader: intro.slice(0, 140),
    body: [
      header({ siteUrl: ctx.siteUrl, label: nl ? "Aanvraag ontvangen" : "Request received" }),
      row(`${paragraph(hi, { margin: "0 0 22px" })}${heading(nl ? "Je aanvraag is *ontvangen*." : "Your request is *received*.")}${paragraph(intro)}`, { pad: "34px 40px 6px" }),
      row(`${paragraph(reply)}${signature({ closing, name: ctx.senderName })}`, { pad: "10px 40px 34px" }),
      foot(ctx, nl ? "Je ontvangt deze e-mail omdat je via onze website een aanvraag hebt gedaan." : "You are receiving this email because you sent a request through our website."),
    ].join(""),
  });
  const text = [hi, "", intro, "", reply, "", closing, ctx.senderName].join("\n");
  return { subject, text, html };
}

/** To the owner: someone filled in a form. Everything they sent, and where to follow it up. */
export function ownerAlertEmail(o: { ctx: EmailContext; title: string; facts: [string, string][]; note?: string | null; href: string }): Out {
  const { ctx } = o;
  const facts = o.facts.filter(([, v]) => v);
  const html = layout({
    lang: "nl",
    title: o.title,
    preheader: facts.map(([, v]) => v).join(" · ").slice(0, 140),
    body: [
      header({ siteUrl: ctx.siteUrl, label: "HOPI" }),
      row(`${heading(o.title)}${featureList(facts.map(([k, v]) => `${k}: ${v}`))}${o.note ? paragraph(`“${o.note}”`, { margin: "16px 0 0" }) : ""}`, { pad: "34px 40px 10px" }),
      row(buttons([{ label: "Open in HOPI", href: o.href, kind: "primary" }]), { pad: "10px 40px 34px", last: true }),
    ].join(""),
  });
  const text = [o.title, "", ...facts.map(([k, v]) => `${k}: ${v}`), ...(o.note ? ["", `“${o.note}”`] : []), "", `Open in HOPI: ${o.href}`].join("\n");
  return { subject: o.title, text, html };
}
