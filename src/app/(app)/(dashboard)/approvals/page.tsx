import { and, desc, eq, inArray, ne } from "drizzle-orm";
import { selectLook } from "@/lib/design-select";
import { colorwayName } from "@/sites/colorways";
import { BUILD_KIND } from "@/server/orchestrator/build-gate";
import { usedLooks } from "@/server/website/looks";
import { ShieldCheck } from "lucide-react";
import { PageHeader, Section } from "@/components/app/page";
import { StatusBadge } from "@/components/app/status";
import { Card, EmptyState } from "@/components/ui";
import { AGENT_META, categoryLabel, type AgentKey } from "@/lib/constants";
import { timeAgo } from "@/lib/utils";
import { hasRole, requireAuth } from "@/server/auth";
import { db, schema } from "@/server/db";
import { ApprovalQueue, type ApprovalDetail } from "./approval-queue";

export const metadata = { title: "Approvals" };

const KIND_LABEL: Record<string, string> = {
  send_email: "Send an email",
  publish_website: "Publish a website",
  connect_domain: "Connect a domain",
  budget_override: "Go over the spending limit",
  purchase: "Make a purchase",
  modify_external: "Change an external account",
  launch_campaign: "Launch a campaign",
  generate_website: "Generate a website",
};

export default async function ApprovalsPage() {
  const auth = await requireAuth();
  const orgId = auth.org.id;
  const [pending, decided] = await Promise.all([
    db().select().from(schema.approvals).where(and(eq(schema.approvals.organizationId, orgId), eq(schema.approvals.status, "pending"))).orderBy(desc(schema.approvals.createdAt)).limit(100),
    db()
      .select({ a: schema.approvals, by: schema.users.name, email: schema.users.email })
      .from(schema.approvals)
      .leftJoin(schema.users, eq(schema.users.id, schema.approvals.decidedBy))
      .where(and(eq(schema.approvals.organizationId, orgId), ne(schema.approvals.status, "pending")))
      .orderBy(desc(schema.approvals.decidedAt))
      .limit(20),
  ]);

  // Website builds waiting for a decision: the business, its website analysis and the design it would get.
  const buildIds = pending.filter((p) => p.kind === BUILD_KIND).map((p) => p.subjectId);
  const [buildBusinesses, inspections, buildEmails, used] = buildIds.length
    ? await Promise.all([
        db().select().from(schema.businesses).where(and(eq(schema.businesses.organizationId, orgId), inArray(schema.businesses.id, buildIds))),
        db()
          .select({ businessId: schema.websiteInspections.businessId, summary: schema.websiteInspections.summary, explanation: schema.websiteInspections.explanation, problems: schema.websiteInspections.problems, score: schema.websiteInspections.redesignScore })
          .from(schema.websiteInspections)
          .where(and(eq(schema.websiteInspections.organizationId, orgId), inArray(schema.websiteInspections.businessId, buildIds)))
          .orderBy(desc(schema.websiteInspections.createdAt)),
        db()
          .select({ businessId: schema.businessContacts.businessId, value: schema.businessContacts.value })
          .from(schema.businessContacts)
          .where(and(inArray(schema.businessContacts.businessId, buildIds), eq(schema.businessContacts.type, "email"), ne(schema.businessContacts.verificationStatus, "invalid"))),
        usedLooks(orgId),
      ])
    : [[], [], [], []];

  // Load exactly what each request would do, from the records it points at.
  const ids = (type: string) => pending.filter((p) => p.subjectType === type).map((p) => p.subjectId);
  const emailIds = [...ids("sales_email"), ...pending.filter((p) => p.kind === "send_email").map((p) => p.subjectId)];
  const projectIds = pending.filter((p) => ["publish_website", "connect_domain"].includes(p.kind)).map((p) => p.subjectId);
  const taskIds = pending.filter((p) => p.kind === "budget_override").map((p) => p.subjectId);
  const [emails, projects, tasks] = await Promise.all([
    emailIds.length
      ? db()
          .select({ e: schema.salesEmails, business: schema.businesses.name })
          .from(schema.salesEmails)
          .innerJoin(schema.businesses, eq(schema.businesses.id, schema.salesEmails.businessId))
          .where(and(eq(schema.salesEmails.organizationId, orgId), inArray(schema.salesEmails.id, emailIds)))
      : [],
    projectIds.length
      ? db()
          .select({ p: schema.websiteProjects, business: schema.businesses.name })
          .from(schema.websiteProjects)
          .innerJoin(schema.businesses, eq(schema.businesses.id, schema.websiteProjects.businessId))
          .where(and(eq(schema.websiteProjects.organizationId, orgId), inArray(schema.websiteProjects.id, projectIds)))
      : [],
    taskIds.length ? db().select().from(schema.agentTasks).where(and(eq(schema.agentTasks.organizationId, orgId), inArray(schema.agentTasks.id, taskIds))) : [],
  ]);

  const items: ApprovalDetail[] = pending.map((p) => {
    const base = { id: p.id, kind: p.kind, kindLabel: KIND_LABEL[p.kind] ?? p.kind.replace(/_/g, " "), summary: p.summary, createdAt: p.createdAt.toISOString() };
    if (p.kind === BUILD_KIND) {
      const b = buildBusinesses.find((x) => x.id === p.subjectId);
      const insp = inspections.find((x) => x.businessId === p.subjectId);
      const payload = p.payload as { source?: string; note?: string };
      const look = b ? selectLook({ category: b.category, name: b.name, city: b.city }, used) : null;
      const colours = look ? colorwayName(look.design.key, look.variation) : "";
      const analysis = [
        insp?.summary || insp?.explanation || null,
        ...(insp?.problems ?? []).slice(0, 4).map((x) => `• ${x.problem}`),
        payload.note ?? null,
      ].filter(Boolean).join("\n");
      return {
        ...base,
        kindLabel: payload.source === "request" ? "Website request from a customer" : payload.source === "qualified_lead" ? "Qualified lead: build a website?" : "Build a website?",
        reviewHref: b ? `/businesses/${b.id}` : null,
        facts: b
          ? [
              { label: "Business", value: `${b.name}${b.city ? `, ${b.city}` : ""}` },
              { label: "Industry", value: categoryLabel(b.category) },
              ...(b.websiteUrl ? [{ label: "Website", value: b.websiteUrl, href: b.websiteUrl }] : [{ label: "Website", value: "None found" }]),
              ...(b.redesignScore != null || insp ? [{ label: "Redesign need", value: `${insp?.score ?? b.redesignScore}/100 (higher = the current site needs it more)` }] : []),
              ...(b.leadScore != null ? [{ label: "Lead score", value: `${b.leadScore}/100` }] : []),
              { label: "E-mail", value: buildEmails.find((x) => x.businessId === b.id)?.value ?? "None found yet" },
              ...(look ? [{ label: "Proposed design", value: `${look.design.name}${colours && colours.toLowerCase() !== "original" ? ` (${colours})` : ""}: ${look.design.description}` }] : []),
            ]
          : [],
        preview: analysis || null,
        consequence: "If you approve, the website agent researches this business and builds the design. Nothing is published or sent to them: that needs your approval again.",
        approveLabel: "Approve website generation",
        isMock: b?.isMock ?? false,
      };
    }
    if (p.kind === "send_email") {
      const row = emails.find((x) => x.e.id === p.subjectId);
      return {
        ...base,
        reviewHref: `/emails/${p.subjectId}`,
        facts: row
          ? [
              { label: "To", value: row.e.toEmail ?? "No recipient yet" },
              { label: "Business", value: row.business },
              { label: "Subject", value: row.e.subject },
            ]
          : [],
        preview: row?.e.bodyText.slice(0, 600) ?? null,
        consequence: "If you approve on the email page, this exact email is sent once to this address. It includes an unsubscribe link.",
        isMock: row?.e.isMock ?? false,
      };
    }
    if (p.kind === "publish_website" || p.kind === "connect_domain") {
      const row = projects.find((x) => x.p.id === p.subjectId);
      const domain = typeof p.payload.domain === "string" ? p.payload.domain : null;
      return {
        ...base,
        reviewHref: `/websites/${p.subjectId}`,
        facts: [
          ...(row ? [{ label: "Business", value: row.business }] : []),
          ...(domain ? [{ label: "Domain", value: domain }] : []),
          ...(row?.p.qualityScore != null ? [{ label: "Quality score", value: `${row.p.qualityScore}/100` }] : []),
          ...(row?.p.previewUrl ? [{ label: "Preview", value: row.p.previewUrl, href: row.p.previewUrl }] : []),
        ],
        preview: null,
        consequence: "If you approve, the Deployment agent publishes this website publicly" + (domain ? ` on ${domain}.` : "."),
        isMock: false,
      };
    }
    if (p.kind === "budget_override") {
      const t = tasks.find((x) => x.id === p.subjectId);
      const budget = (p.payload.budget ?? {}) as { reason?: string };
      return {
        ...base,
        reviewHref: "/costs",
        facts: [
          ...(t ? [{ label: "Agent", value: AGENT_META[t.agentKey as AgentKey]?.name ?? t.agentKey }, { label: "Task", value: t.type.replace(/_/g, " ") }] : []),
          ...(budget.reason ? [{ label: "Why it paused", value: budget.reason }] : []),
        ],
        preview: null,
        consequence: "If you approve, this one paused task runs now. Your limits stay in place for everything after it. If you reject, the task is cancelled.",
        isMock: false,
      };
    }
    if (p.kind === "launch_campaign") {
      return { ...base, reviewHref: `/campaigns/${p.subjectId}`, facts: typeof p.payload.dailyLimit === "number" ? [{ label: "Daily limit", value: `${p.payload.dailyLimit} emails` }] : [], preview: null, consequence: "Open the campaign to read the real email preview and confirm the compliance checks. Approving there starts the sending.", isMock: false };
    }
    return { ...base, reviewHref: null, facts: [], preview: null, consequence: "Review the request carefully before deciding.", isMock: false };
  });

  return (
    <>
      <PageHeader
        eyebrow="Approvals"
        title="Approval queue"
        description="Only what needs your permission: building a website for a lead or a customer request, publishing, sending email and going over budget. Finding and analysing leads happens on its own."
      />
      {items.length === 0 ? (
        <Card>
          <EmptyState icon={<ShieldCheck />} title="Nothing is waiting for you" description="When a lead qualifies or a customer asks for a website, the request to build it appears here. Emails, publishing and spending past a limit also wait here." />
        </Card>
      ) : (
        <ApprovalQueue items={items} canDecide={hasRole(auth.role, "admin")} />
      )}

      <Section className="mt-10" title="Recently decided">
        <Card className="divide-y divide-border">
          {decided.length === 0 && <p className="px-4 py-8 text-center text-[13px] text-muted">No decisions yet.</p>}
          {decided.map(({ a, by, email }) => (
            <div key={a.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-medium">{a.summary}</p>
                <p className="mt-0.5 truncate text-[12px] text-subtle">
                  {KIND_LABEL[a.kind] ?? a.kind} · {by ?? email ?? "system"} · {timeAgo(a.decidedAt)}
                  {a.reason ? ` · “${a.reason}”` : ""}
                </p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </Card>
      </Section>
    </>
  );
}
