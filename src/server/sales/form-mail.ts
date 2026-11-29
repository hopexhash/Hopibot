import "../guard";
import type { OrgSettings } from "@/lib/settings";
import { db, schema } from "../db";
import { integrationMode } from "../integrations/credentials";
import { sendEmail } from "../integrations/resend";

type Built = { subject: string; text: string; html: string };

/**
 * After a form on the website: the confirmation to the person who sent it (they asked for it,
 * so this is a transactional e-mail). The owner gets a push notification instead of an e-mail. Sent through
 * Resend from the agency's sender address. A failed e-mail never fails the form; it is noted
 * on the business instead.
 */
export async function sendFormEmails(
  organizationId: string,
  settings: OrgSettings,
  o: { businessId: string; customer?: { to: string; email: Built } | null; owner?: Built | null },
) {
  if ((await integrationMode(organizationId, "resend")) !== "live" || !settings.senderEmail) {
    await note(organizationId, o.businessId, "No e-mails sent for this form: connect Resend and set a sender address in Settings.");
    return;
  }
  const from = `${settings.senderName || settings.agencyName || "HOPI"} <${settings.senderEmail}>`;
  const ownerTo = settings.replyToEmail || settings.senderEmail;
  const replyTo = ownerTo;
  const unsubscribe = `mailto:${replyTo}?subject=${encodeURIComponent("Afmelden / unsubscribe")}`;
  const ctx = { organizationId, agentKey: "sales" as const, businessId: o.businessId };
  const jobs: Promise<unknown>[] = [];
  // The owner is told by a notification on the phone; an e-mail alert only when one is passed.
  if (o.owner) {
    const owner = o.owner;
    jobs.push(
      sendEmail(ctx, { from, to: ownerTo, replyTo: o.customer?.to ?? replyTo, subject: owner.subject, text: owner.text, html: owner.html, unsubscribeUrl: unsubscribe, tags: { kind: "owner_alert" } }).catch((err) =>
        note(organizationId, o.businessId, `Alert e-mail to ${ownerTo} failed: ${(err as Error).message.slice(0, 160)}`),
      ),
    );
  }
  if (o.customer) {
    const c = o.customer;
    jobs.push(
      sendEmail(ctx, { from, to: c.to, replyTo, subject: c.email.subject, text: c.email.text, html: c.email.html, unsubscribeUrl: unsubscribe, tags: { kind: "form_confirmation" } })
        .then(() => note(organizationId, o.businessId, `Confirmation e-mail sent to ${c.to}.`))
        .catch((err) => note(organizationId, o.businessId, `Confirmation e-mail to ${c.to} failed: ${(err as Error).message.slice(0, 160)}`)),
    );
  }
  await Promise.all(jobs);
}

async function note(organizationId: string, businessId: string, content: string) {
  try {
    await db().insert(schema.crmActivities).values({ organizationId, businessId, type: "system", content });
  } catch {}
}
