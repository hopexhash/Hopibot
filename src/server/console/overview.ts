import "../guard";
import { and, desc, eq, gt, inArray, isNotNull, isNull, like, lt, or, sql } from "drizzle-orm";
import { INQUIRY_SOURCE } from "@/lib/inquiry-email";
import { LEAD_QUALIFICATIONS, REJECTED_QUALIFICATIONS } from "@/lib/qualification";
import type { OrgSettings } from "@/lib/settings";
import { db, schema } from "../db";
import { BUILD_KIND } from "../orchestrator/build-gate";
import { getAutonomyStatus } from "../orchestrator/autopilot";

/**
 * The console overview: four numbers cards and the discovery activity, all counted from the
 * database (nothing estimated, nothing simulated).
 */
export async function getConsoleOverview(organizationId: string, settings: OrgSettings) {
  const b = schema.businesses;
  const a = schema.approvals;
  const real = and(eq(b.organizationId, organizationId), eq(b.isMock, false), isNull(b.erasedAt));
  const dayStart = new Date(Date.now() - 24 * 3600_000);
  const weekStart = new Date(Date.now() - 7 * 24 * 3600_000);
  const count = sql<number>`count(*)::int`;

  const [[req], [reqNew], pendingBuilds, [reqApproved], otherPending, [found], [foundToday], [analysed], [rejected], [qualified], topLeads, status] = await Promise.all([
    db().select({ n: count }).from(b).where(and(real, eq(b.source, INQUIRY_SOURCE))),
    db().select({ n: count }).from(b).where(and(real, eq(b.source, INQUIRY_SOURCE), gt(b.createdAt, weekStart))),
    db()
      .select({ source: sql<string>`${a.payload}->>'source'`, n: count })
      .from(a)
      .where(and(eq(a.organizationId, organizationId), eq(a.kind, BUILD_KIND), eq(a.status, "pending")))
      .groupBy(sql`${a.payload}->>'source'`),
    db()
      .select({ n: sql<number>`count(distinct ${a.subjectId})::int` })
      .from(a)
      .innerJoin(b, eq(b.id, a.subjectId))
      .where(and(eq(a.organizationId, organizationId), eq(a.kind, BUILD_KIND), eq(a.status, "approved"), eq(b.source, INQUIRY_SOURCE))),
    db()
      .select({ kind: a.kind, n: count })
      .from(a)
      .where(and(eq(a.organizationId, organizationId), eq(a.status, "pending"), sql`${a.kind} <> ${BUILD_KIND}`))
      .groupBy(a.kind),
    db().select({ n: count }).from(b).where(and(real, sql`${b.source} <> ${INQUIRY_SOURCE}`)),
    db().select({ n: count }).from(b).where(and(real, sql`${b.source} <> ${INQUIRY_SOURCE}`, gt(b.createdAt, dayStart))),
    db().select({ n: count }).from(b).where(and(real, isNotNull(b.qualification), sql`${b.qualification} <> 'not_inspected'`)),
    db().select({ n: count }).from(b).where(and(real, inArray(b.qualification, REJECTED_QUALIFICATIONS))),
    db()
      .select({ n: count, avg: sql<number | null>`round(avg(coalesce(${b.redesignScore}, ${b.leadScore})))::int` })
      .from(b)
      .where(and(real, inArray(b.qualification, LEAD_QUALIFICATIONS))),
    db()
      .select({ id: b.id, name: b.name, city: b.city, score: sql<number | null>`coalesce(${b.redesignScore}, ${b.leadScore})`, qualification: b.qualification })
      .from(b)
      .where(and(real, inArray(b.qualification, LEAD_QUALIFICATIONS)))
      .orderBy(sql`coalesce(${b.redesignScore}, ${b.leadScore}) desc nulls last`, desc(b.createdAt))
      .limit(3),
    getAutonomyStatus(organizationId, settings),
  ]);
  const builds = (src: string) => pendingBuilds.find((x) => x.source === src)?.n ?? 0;
  const otherCount = otherPending.reduce((s, x) => s + x.n, 0);
  return {
    status: { mode: status.mode, state: status.state, blockers: status.blockers, running: status.tasks.running, today: status.today, limits: status.limits, scope: status.scope },
    requests: { total: req.n, newThisWeek: reqNew.n, pending: builds("request"), approved: reqApproved.n },
    approvals: {
      total: pendingBuilds.reduce((s, x) => s + x.n, 0) + otherCount,
      leadBuilds: builds("qualified_lead") + builds("agent"),
      requestBuilds: builds("request"),
      other: otherCount,
    },
    qualified: { total: qualified.n, averageScore: qualified.avg, waiting: builds("qualified_lead") + builds("agent"), top: topLeads },
    found: { total: found.n, today: foundToday.n, analysed: analysed.n, rejected: rejected.n },
  };
}

export type ConsoleOverview = Awaited<ReturnType<typeof getConsoleOverview>>;

/** What the discovery side of HOPI did, newest first: searches, finds, inspections, qualifications. */
const ACTIVITY_KINDS = [
  "discovery.search",
  "discovery.results",
  "discovery.filtered",
  "discovery.handoff",
  "discovery.limit",
  "lead.discovered",
  "lead.qualified",
  "lead.skipped",
  "inspection.reachability",
  "inspection.done",
  "inspection.summary",
  "contact.searching",
  "contact.found",
  "contact.none",
  "build.awaiting_approval",
  "build.approved",
  "system.daily_limit",
];

export type ActivityItem = { id: number; kind: string; message: string; status: string | null; businessId: string | null; at: string };

export async function getConsoleActivity(organizationId: string, opts: { after?: number; before?: number; limit?: number } = {}): Promise<ActivityItem[]> {
  const l = schema.agentLogs;
  const rows = await db()
    .select({ id: l.id, kind: l.kind, message: l.message, status: l.status, businessId: l.businessId, at: l.createdAt })
    .from(l)
    .where(
      and(
        eq(l.organizationId, organizationId),
        or(inArray(l.kind, ACTIVITY_KINDS), like(l.kind, "inspection.%")),
        opts.after ? gt(l.id, opts.after) : undefined,
        opts.before ? lt(l.id, opts.before) : undefined,
      ),
    )
    .orderBy(desc(l.id))
    .limit(Math.min(opts.limit ?? 40, 100));
  return rows.map((r) => ({ id: r.id, kind: r.kind ?? "", message: r.message, status: r.status, businessId: r.businessId, at: r.at.toISOString() }));
}
