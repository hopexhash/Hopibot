import "../guard";
import { and, desc, eq, inArray, isNull, ne, or, sql } from "drizzle-orm";
import { categoryLabel } from "@/lib/constants";
import { INQUIRY_SOURCE } from "@/lib/inquiry-email";
import { db, schema } from "../db";

/**
 * The three lists of the simple dashboard, read straight from the database:
 *   Qualified leads  → businesses HOPI found and qualified (or that asked), without a website yet
 *   Approvals        → websites being built or built, not approved yet
 *   Approved         → websites the owner approved
 */

const LEAD_QUALIFICATIONS = ["qualified", "high_priority", "website_down"];

export const appUrl = () => (process.env.APP_URL ?? "https://wearehopi.nl").replace(/\/+$/, "");

/** 0–100, higher is better: the measured quality of the current website. */
function quality(b: { websiteQuality: number | null; redesignScore: number | null }) {
  if (b.websiteQuality != null) return Math.max(0, Math.min(100, b.websiteQuality));
  if (b.redesignScore != null) return Math.max(0, Math.min(100, 100 - b.redesignScore));
  return null;
}

export type Lead = {
  id: string;
  name: string;
  category: string;
  city: string | null;
  website: string | null;
  quality: number | null;
  problems: string[];
  requested: boolean;
  message: string | null;
  websiteDown: boolean;
  /** The e-mail address to reach them, when one is known. */
  email: string | null;
  phone: string | null;
};

export async function listLeads(organizationId: string): Promise<Lead[]> {
  const b = schema.businesses;
  const rows = await db()
    .select()
    .from(b)
    .where(
      and(
        eq(b.organizationId, organizationId),
        eq(b.isMock, false),
        isNull(b.erasedAt),
        or(inArray(b.qualification, LEAD_QUALIFICATIONS), eq(b.source, INQUIRY_SOURCE)),
        // Not yet in the website flow: no website project and no build running or approved.
        sql`NOT EXISTS (SELECT 1 FROM website_projects p WHERE p.business_id = ${b.id} AND p.deleted_at IS NULL)`,
        sql`NOT EXISTS (SELECT 1 FROM approvals a WHERE a.subject_id = ${b.id} AND a.kind = 'generate_website' AND a.status IN ('approved', 'rejected'))`,
      ),
    )
    .orderBy(sql`(${b.source} = ${INQUIRY_SOURCE}) desc`, sql`coalesce(${b.websiteQuality}, 100 - ${b.redesignScore}) asc nulls last`, desc(b.createdAt))
    .limit(200);
  if (!rows.length) return [];
  const ids = rows.map((r) => r.id);
  const [inspections, notes, emails] = await Promise.all([
    db()
      .select({ businessId: schema.websiteInspections.businessId, problems: schema.websiteInspections.problems, summary: schema.websiteInspections.summary })
      .from(schema.websiteInspections)
      .where(and(eq(schema.websiteInspections.organizationId, organizationId), inArray(schema.websiteInspections.businessId, ids)))
      .orderBy(desc(schema.websiteInspections.createdAt)),
    db()
      .select({ businessId: schema.crmActivities.businessId, content: schema.crmActivities.content, metadata: schema.crmActivities.metadata })
      .from(schema.crmActivities)
      .where(and(eq(schema.crmActivities.organizationId, organizationId), inArray(schema.crmActivities.businessId, ids), eq(schema.crmActivities.type, "note")))
      .orderBy(desc(schema.crmActivities.createdAt)),
    db()
      .select({ businessId: schema.businessContacts.businessId, value: schema.businessContacts.value })
      .from(schema.businessContacts)
      .where(and(inArray(schema.businessContacts.businessId, ids), eq(schema.businessContacts.type, "email"), ne(schema.businessContacts.verificationStatus, "invalid")))
      .orderBy(sql`(${schema.businessContacts.source} = 'manual') desc`, schema.businessContacts.createdAt),
  ]);
  return rows.map((r) => {
    const insp = inspections.find((i) => i.businessId === r.id);
    const audit = (r.websiteAudit ?? {}) as { flags?: Record<string, boolean>; seoIssues?: string[] };
    let problems = (insp?.problems ?? []).map((p) => p.problem).filter(Boolean);
    if (!problems.length && audit.flags) {
      const f = audit.flags;
      problems = [f.outdated && "Outdated design", f.poorMobile && "Poor mobile experience", f.missingContactForm && "No contact form", f.poorSeo && "Weak search engine basics"].filter(Boolean) as string[];
    }
    const requested = r.source === INQUIRY_SOURCE;
    const note = requested ? notes.find((n) => n.businessId === r.id && (n.metadata as { source?: string } | null)?.source === INQUIRY_SOURCE)?.content : null;
    return {
      id: r.id,
      name: r.name,
      category: categoryLabel(r.category),
      city: r.city,
      website: r.websiteUrl,
      quality: quality(r),
      problems: problems.slice(0, 4),
      requested,
      message: note?.split("\n").find((l) => l.startsWith("Bericht:"))?.slice(8).trim() || null,
      websiteDown: r.qualification === "website_down",
      email: emails.find((e) => e.businessId === r.id)?.value ?? null,
      phone: r.phone,
    };
  });
}

export type Draft = {
  projectId: string | null;
  businessId: string;
  name: string;
  city: string | null;
  category: string;
  slug: string | null;
  /** The business's own website today, to compare with. */
  currentSite: string | null;
  /** creating: the agents are working on it · ready: waiting for approval · failed: the build stopped */
  state: "creating" | "ready" | "failed";
  step: string | null;
  updatedAt: string;
};

/** What the agents are doing for a business, in plain words. */
function stepLabel(t: { agentKey: string; type: string } | undefined) {
  if (!t) return "Starting…";
  if (t.type === "research_business") return "Reading the current website…";
  if (t.type === "test_website" || t.agentKey === "quality_control") return "Testing on phone, tablet and computer…";
  if (t.type === "improve_website") return "Applying your changes…";
  if (t.agentKey === "website_builder") return "Designing and writing the website…";
  return "Working…";
}

export async function listDrafts(organizationId: string): Promise<Draft[]> {
  const p = schema.websiteProjects;
  const b = schema.businesses;
  const projects = await db()
    .select({ p, name: b.name, city: b.city, category: b.category, site: b.websiteUrl })
    .from(p)
    .innerJoin(b, eq(b.id, p.businessId))
    .where(and(eq(p.organizationId, organizationId), isNull(p.deletedAt), eq(b.isMock, false), ne(p.approvalStatus, "approved"), ne(p.approvalStatus, "rejected")))
    .orderBy(desc(p.updatedAt))
    .limit(100);
  // Builds the owner started that have no website project yet (research runs first).
  const started = await db()
    .select({ id: b.id, name: b.name, city: b.city, category: b.category, site: b.websiteUrl, at: schema.approvals.decidedAt })
    .from(schema.approvals)
    .innerJoin(b, eq(b.id, schema.approvals.subjectId))
    .where(
      and(
        eq(schema.approvals.organizationId, organizationId),
        eq(schema.approvals.kind, "generate_website"),
        eq(schema.approvals.status, "approved"),
        sql`NOT EXISTS (SELECT 1 FROM website_projects wp WHERE wp.business_id = ${b.id} AND wp.deleted_at IS NULL)`,
        sql`EXISTS (SELECT 1 FROM agent_tasks t WHERE t.business_id = ${b.id} AND t.status IN ('PENDING','RUNNING'))`,
      ),
    );
  const ids = [...projects.map((x) => x.p.businessId), ...started.map((s) => s.id)];
  const tasks = ids.length
    ? await db()
        .select({ businessId: schema.agentTasks.businessId, agentKey: schema.agentTasks.agentKey, type: schema.agentTasks.type, status: schema.agentTasks.status })
        .from(schema.agentTasks)
        .where(and(inArray(schema.agentTasks.businessId, ids), inArray(schema.agentTasks.status, ["PENDING", "RUNNING"])))
        .orderBy(desc(schema.agentTasks.createdAt))
    : [];
  const busy = (id: string) => tasks.find((t) => t.businessId === id && t.status === "RUNNING") ?? tasks.find((t) => t.businessId === id);
  return [
    ...started.map((s) => ({ projectId: null, businessId: s.id, name: s.name, city: s.city, category: categoryLabel(s.category), slug: null, currentSite: s.site, state: "creating" as const, step: stepLabel(busy(s.id)), updatedAt: (s.at ?? new Date()).toISOString() })),
    ...projects.map(({ p: x, name, city, category, site }) => {
      const t = busy(x.businessId);
      const state: Draft["state"] = t || x.status === "generating" || x.status === "testing" ? "creating" : x.status === "ready" && x.currentVersionId ? "ready" : "failed";
      return { projectId: x.id, businessId: x.businessId, name, city, category: categoryLabel(category), slug: x.slug, currentSite: site, state, step: state === "creating" ? stepLabel(t) : null, updatedAt: x.updatedAt.toISOString() };
    }),
  ];
}

export type Approved = { projectId: string; name: string; city: string | null; category: string; slug: string; url: string; email: string | null; emailedTo: string | null; emailedAt: string | null };

export async function listApproved(organizationId: string): Promise<Approved[]> {
  const p = schema.websiteProjects;
  const b = schema.businesses;
  const rows = await db()
    .select({ id: p.id, slug: p.slug, businessId: p.businessId, name: b.name, city: b.city, category: b.category, updatedAt: p.updatedAt })
    .from(p)
    .innerJoin(b, eq(b.id, p.businessId))
    .where(
      and(
        eq(p.organizationId, organizationId),
        isNull(p.deletedAt),
        eq(b.isMock, false),
        eq(p.approvalStatus, "approved"),
        // Once e-mailed it moves to Finished.
        sql`NOT EXISTS (SELECT 1 FROM sales_emails se WHERE se.project_id = ${p.id} AND se.kind = 'intro' AND se.status = 'sent')`,
      ),
    )
    .orderBy(desc(p.updatedAt))
    .limit(200);
  if (!rows.length) return [];
  const ids = rows.map((r) => r.businessId);
  const [contacts, sent] = await Promise.all([
    db()
      .select({ businessId: schema.businessContacts.businessId, value: schema.businessContacts.value })
      .from(schema.businessContacts)
      .where(and(inArray(schema.businessContacts.businessId, ids), eq(schema.businessContacts.type, "email"), ne(schema.businessContacts.verificationStatus, "invalid")))
      // An address the owner added comes first.
      .orderBy(sql`(${schema.businessContacts.source} = 'manual') desc`, schema.businessContacts.createdAt),
    db()
      .select({ projectId: schema.salesEmails.projectId, to: schema.salesEmails.toEmail, at: schema.salesEmails.sentAt })
      .from(schema.salesEmails)
      .where(and(eq(schema.salesEmails.organizationId, organizationId), inArray(schema.salesEmails.businessId, ids), eq(schema.salesEmails.status, "sent")))
      .orderBy(desc(schema.salesEmails.sentAt)),
  ]);
  return rows.map((r) => {
    const s = sent.find((x) => x.projectId === r.id);
    return {
      projectId: r.id,
      name: r.name,
      city: r.city,
      category: categoryLabel(r.category),
      slug: r.slug,
      url: `${appUrl()}/d/${r.slug}`,
      email: contacts.find((c) => c.businessId === r.businessId)?.value ?? null,
      emailedTo: s?.to ?? null,
      emailedAt: s?.at?.toISOString() ?? null,
    };
  });
}

export type Finished = {
  projectId: string;
  name: string;
  city: string | null;
  category: string;
  slug: string;
  url: string;
  to: string;
  /** Other addresses the same website was e-mailed to later (e.g. a copy to yourself). */
  alsoTo: { to: string; at: string }[];
  sentAt: string;
  delivered: boolean;
  opened: string | null;
  clicked: string | null;
  viewed: string | null;
  bounced: boolean;
  followUp: { state: "planned" | "sent" | "skipped" | "none"; at: string | null; note: string | null };
  ordered: string | null;
};

/** Websites that were e-mailed to the business, with what happened since (from the real events). */
export async function listFinished(organizationId: string): Promise<Finished[]> {
  const e = schema.salesEmails;
  const p = schema.websiteProjects;
  const b = schema.businesses;
  const sent = await db()
    .select({ id: e.id, to: e.toEmail, at: e.sentAt, projectId: e.projectId, businessId: e.businessId, slug: p.slug, name: b.name, city: b.city, category: b.category })
    .from(e)
    .innerJoin(p, eq(p.id, e.projectId))
    .innerJoin(b, eq(b.id, e.businessId))
    .where(and(eq(e.organizationId, organizationId), eq(e.kind, "intro"), eq(e.status, "sent"), isNull(p.deletedAt), eq(p.approvalStatus, "approved"), eq(b.isMock, false)))
    .orderBy(desc(e.sentAt))
    .limit(200);
  // One card per website: the first e-mail (to the business; its opens and the reminder belong to it).
  // Later sends of the same website, such as a copy to yourself, are listed under it.
  const earliest = new Map<string, (typeof sent)[number]>();
  for (const x of sent) if (x.projectId) earliest.set(x.projectId, x);
  const firsts = [...earliest.values()].sort((a, b) => (b.at?.getTime() ?? 0) - (a.at?.getTime() ?? 0));
  if (!firsts.length) return [];
  const emailIds = firsts.map((x) => x.id);
  const bizIds = firsts.map((x) => x.businessId);
  const projectIds = firsts.map((x) => x.projectId!);
  const [events, followUps, followTasks, views, orders] = await Promise.all([
    db().select({ emailId: schema.emailEvents.emailId, type: schema.emailEvents.type, at: schema.emailEvents.occurredAt }).from(schema.emailEvents).where(inArray(schema.emailEvents.emailId, emailIds)).orderBy(schema.emailEvents.occurredAt),
    db().select({ businessId: e.businessId, status: e.status, at: e.sentAt }).from(e).where(and(inArray(e.businessId, bizIds), eq(e.kind, "follow_up"))),
    db()
      .select({ businessId: schema.agentTasks.businessId, status: schema.agentTasks.status, at: schema.agentTasks.scheduledAt, output: schema.agentTasks.output })
      .from(schema.agentTasks)
      .where(and(inArray(schema.agentTasks.businessId, bizIds), eq(schema.agentTasks.type, "design_follow_up"))),
    db()
      .select({ projectId: schema.demoEvents.projectId, at: sql<Date>`max(${schema.demoEvents.createdAt})` })
      .from(schema.demoEvents)
      .where(and(inArray(schema.demoEvents.projectId, projectIds), inArray(schema.demoEvents.type, ["view", "live_view"])))
      .groupBy(schema.demoEvents.projectId),
    db().select({ businessId: schema.orders.businessId, at: schema.orders.createdAt }).from(schema.orders).where(inArray(schema.orders.businessId, bizIds)).orderBy(desc(schema.orders.createdAt)),
  ]);
  const first = (emailId: string, type: string) => events.find((x) => x.emailId === emailId && x.type === type)?.at?.toISOString() ?? null;
  return firsts.map((x) => {
    const sentAt = x.at ?? new Date();
    const fu = followUps.find((f) => f.businessId === x.businessId && f.status === "sent");
    const task = followTasks.find((t) => t.businessId === x.businessId);
    const skipped = (task?.output as { skipped?: string } | null)?.skipped ?? null;
    const followUp: Finished["followUp"] = fu
      ? { state: "sent", at: fu.at?.toISOString() ?? null, note: null }
      : task && (task.status === "PENDING" || task.status === "RUNNING")
        ? { state: "planned", at: task.at.toISOString(), note: null }
        : skipped
          ? { state: "skipped", at: null, note: skipped }
          : { state: "none", at: null, note: null };
    const viewedAt = views.find((v) => v.projectId === x.projectId)?.at;
    return {
      projectId: x.projectId!,
      name: x.name,
      city: x.city,
      category: categoryLabel(x.category),
      slug: x.slug,
      url: `${appUrl()}/d/${x.slug}`,
      to: x.to ?? "",
      alsoTo: sent.filter((y) => y.projectId === x.projectId && y.id !== x.id && y.to && y.to !== x.to).map((y) => ({ to: y.to!, at: (y.at ?? sentAt).toISOString() })),
      sentAt: sentAt.toISOString(),
      delivered: Boolean(first(x.id, "delivered")),
      opened: first(x.id, "opened"),
      clicked: first(x.id, "clicked"),
      viewed: viewedAt && new Date(viewedAt) > sentAt ? new Date(viewedAt).toISOString() : null,
      bounced: Boolean(first(x.id, "bounced")),
      followUp,
      ordered: orders.find((o) => o.businessId === x.businessId)?.at.toISOString() ?? null,
    };
  });
}
