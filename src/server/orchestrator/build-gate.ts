import "../guard";
import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { db, schema } from "../db";

/**
 * The website-build gate.
 *
 * HOPI discovers, analyses and qualifies businesses on its own. Building a website for one never
 * happens on its own: a person has to approve it for that business. The approval is an
 * `approvals` row of kind "generate_website" for the business. It is checked when a
 * generate_website task is created (tasks.ts: it is parked instead of queued) and again when it is
 * about to run (executor.ts), so no agent, automation or pipeline can get around it.
 *
 * A person who starts a build themselves (a button, the console, "use this template") approves it
 * with that action: `grantBuild` records the decision with their user id.
 */
export const BUILD_KIND = "generate_website";
export const BUILD_WAITING = "BUILD_APPROVAL";
/** Task types that create a website where none was approved before. */
export const BUILD_TASK_TYPES = new Set(["generate_website"]);

export function isBuildTask(t: { agentKey: string; type: string }) {
  return t.agentKey === "website_builder" && BUILD_TASK_TYPES.has(t.type);
}

/** Has a person approved building a website for this business? */
export async function buildApproved(organizationId: string, businessId: string) {
  const [row] = await db()
    .select({ id: schema.approvals.id })
    .from(schema.approvals)
    .where(and(eq(schema.approvals.organizationId, organizationId), eq(schema.approvals.kind, BUILD_KIND), eq(schema.approvals.subjectId, businessId), eq(schema.approvals.status, "approved")))
    .limit(1);
  return Boolean(row);
}

/**
 * Asks for approval to build a website for a business (once: an open request is reused, and
 * nothing is asked when it was approved already). `source` says where the idea came from.
 */
export async function requestBuild(
  organizationId: string,
  businessId: string,
  opts: { source: "qualified_lead" | "request" | "agent"; taskId?: string | null; note?: string },
): Promise<string | null> {
  if (await buildApproved(organizationId, businessId)) return null;
  const [pending] = await db()
    .select({ id: schema.approvals.id })
    .from(schema.approvals)
    .where(and(eq(schema.approvals.organizationId, organizationId), eq(schema.approvals.kind, BUILD_KIND), eq(schema.approvals.subjectId, businessId), eq(schema.approvals.status, "pending")))
    .limit(1);
  if (pending) {
    if (opts.taskId) await db().update(schema.approvals).set({ taskId: opts.taskId }).where(eq(schema.approvals.id, pending.id));
    return pending.id;
  }
  // A business that was turned down before is not asked about again automatically.
  if (opts.source !== "request") {
    const [rejected] = await db()
      .select({ id: schema.approvals.id })
      .from(schema.approvals)
      .where(and(eq(schema.approvals.organizationId, organizationId), eq(schema.approvals.kind, BUILD_KIND), eq(schema.approvals.subjectId, businessId), eq(schema.approvals.status, "rejected")))
      .limit(1);
    if (rejected && !opts.taskId) return null;
  }
  const [b] = await db().select({ name: schema.businesses.name, city: schema.businesses.city }).from(schema.businesses).where(eq(schema.businesses.id, businessId));
  if (!b) return null;
  const what = opts.source === "request" ? "Website request" : opts.source === "qualified_lead" ? "Qualified lead" : "Agent proposal";
  const [row] = await db()
    .insert(schema.approvals)
    .values({
      organizationId,
      kind: BUILD_KIND,
      subjectType: "business",
      subjectId: businessId,
      taskId: opts.taskId ?? null,
      summary: `Generate a website for ${b.name}${b.city ? ` (${b.city})` : ""}`.slice(0, 300),
      payload: { source: opts.source, label: what, ...(opts.note ? { note: opts.note.slice(0, 500) } : {}) },
    })
    .returning({ id: schema.approvals.id });
  return row.id;
}

/** A person starts a build themselves: that is their approval, recorded under their name. */
export async function grantBuild(organizationId: string, businessIds: string[], userId: string, how: string) {
  for (const businessId of businessIds) {
    if (await buildApproved(organizationId, businessId)) continue;
    const [pending] = await db()
      .update(schema.approvals)
      .set({ status: "approved", decidedBy: userId, decidedAt: new Date(), reason: how.slice(0, 500) })
      .where(and(eq(schema.approvals.organizationId, organizationId), eq(schema.approvals.kind, BUILD_KIND), eq(schema.approvals.subjectId, businessId), eq(schema.approvals.status, "pending")))
      .returning({ id: schema.approvals.id });
    if (pending) continue;
    const [b] = await db().select({ name: schema.businesses.name }).from(schema.businesses).where(and(eq(schema.businesses.id, businessId), eq(schema.businesses.organizationId, organizationId)));
    if (!b) continue;
    await db()
      .insert(schema.approvals)
      .values({ organizationId, kind: BUILD_KIND, subjectType: "business", subjectId: businessId, status: "approved", summary: `Generate a website for ${b.name}`.slice(0, 300), payload: { source: "owner" }, decidedBy: userId, decidedAt: new Date(), reason: how.slice(0, 500) });
  }
}

/** Build tasks parked for a business, waiting for this approval. */
export async function parkedBuildTasks(organizationId: string, businessId: string) {
  return db()
    .select()
    .from(schema.agentTasks)
    .where(
      and(
        eq(schema.agentTasks.organizationId, organizationId),
        eq(schema.agentTasks.businessId, businessId),
        eq(schema.agentTasks.status, "WAITING_FOR_APPROVAL"),
        eq(schema.agentTasks.waitingReason, BUILD_WAITING),
      ),
    )
    .orderBy(desc(schema.agentTasks.createdAt));
}

/** Does this business already have a website project (that was not deleted)? */
export async function hasProject(businessId: string) {
  const [p] = await db()
    .select({ id: schema.websiteProjects.id })
    .from(schema.websiteProjects)
    .where(and(eq(schema.websiteProjects.businessId, businessId), isNull(schema.websiteProjects.deletedAt)))
    .limit(1);
  return Boolean(p);
}

/** Is any work for this business queued or running? */
export async function busyWith(businessId: string) {
  const [t] = await db()
    .select({ id: schema.agentTasks.id })
    .from(schema.agentTasks)
    .where(and(eq(schema.agentTasks.businessId, businessId), inArray(schema.agentTasks.status, ["PENDING", "RUNNING"])))
    .limit(1);
  return Boolean(t);
}
