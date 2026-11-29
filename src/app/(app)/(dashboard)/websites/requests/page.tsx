import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { Inbox } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/app/page";
import { SubNav } from "@/components/app/sidebar";
import { Badge, Card, EmptyState } from "@/components/ui";
import { INQUIRY_SOURCE } from "@/lib/inquiry-email";
import { formatDate } from "@/lib/utils";
import { requireAuth } from "@/server/auth";
import { db, schema } from "@/server/db";
import { designName } from "@/sites/designs";
import { BUILD_KIND } from "@/server/orchestrator/build-gate";
import { GenerateForRequest } from "./request-button";

export const metadata = { title: "Requests" };

/** The line of the enquiry note that starts with `label` ("Bericht: …"), without the label. */
const line = (note: string | undefined, label: string) => note?.split("\n").find((l) => l.startsWith(`${label}:`))?.slice(label.length + 1).trim() || null;

/** People who asked for a website through the "Start your project" form on the HOPI website. */
export default async function RequestsPage() {
  const auth = await requireAuth();
  const b = schema.businesses;
  const rows = await db()
    .select()
    .from(b)
    .where(and(eq(b.organizationId, auth.org.id), eq(b.source, INQUIRY_SOURCE), isNull(b.erasedAt), eq(b.isMock, false)))
    .orderBy(desc(b.createdAt))
    .limit(200);
  const ids = rows.map((r) => r.id);
  const awaiting = ids.length
    ? new Set(
        (
          await db()
            .select({ id: schema.approvals.subjectId })
            .from(schema.approvals)
            .where(and(eq(schema.approvals.organizationId, auth.org.id), eq(schema.approvals.kind, BUILD_KIND), eq(schema.approvals.status, "pending"), inArray(schema.approvals.subjectId, ids)))
        ).map((x) => x.id),
      )
    : new Set<string>();
  const [emails, notes, projects, busy] = ids.length
    ? await Promise.all([
        db()
          .select({ businessId: schema.businessContacts.businessId, value: schema.businessContacts.value })
          .from(schema.businessContacts)
          .where(and(inArray(schema.businessContacts.businessId, ids), eq(schema.businessContacts.type, "email"), eq(schema.businessContacts.source, "inquiry"))),
        db()
          .select({ businessId: schema.crmActivities.businessId, content: schema.crmActivities.content, metadata: schema.crmActivities.metadata, createdAt: schema.crmActivities.createdAt })
          .from(schema.crmActivities)
          .where(and(inArray(schema.crmActivities.businessId, ids), eq(schema.crmActivities.type, "note")))
          .orderBy(desc(schema.crmActivities.createdAt)),
        db()
          .select({ id: schema.websiteProjects.id, businessId: schema.websiteProjects.businessId, status: schema.websiteProjects.status, approval: schema.websiteProjects.approvalStatus, template: schema.websiteProjects.templateKey })
          .from(schema.websiteProjects)
          .where(and(inArray(schema.websiteProjects.businessId, ids), isNull(schema.websiteProjects.deletedAt))),
        db()
          .select({ businessId: schema.agentTasks.businessId })
          .from(schema.agentTasks)
          .where(and(inArray(schema.agentTasks.businessId, ids), inArray(schema.agentTasks.status, ["PENDING", "RUNNING", "WAITING_FOR_APPROVAL"]))),
      ])
    : [[], [], [], []];
  const busyIds = new Set(busy.map((x) => x.businessId));

  return (
    <>
      <SubNav section="/websites" />
      <PageHeader
        eyebrow="Websites"
        title="Requests"
        description="People who filled in the “Start your project” form on the HOPI website. Their design is only built when you approve it here or in Approvals, and nothing is sent to them until you send it."
      />
      {rows.length === 0 ? (
        <Card>
          <EmptyState icon={<Inbox />} title="No requests yet" description="When someone fills in the form on the HOPI website, their request appears here." />
        </Card>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => {
            const note = notes.find((n) => n.businessId === r.id && (n.metadata as { source?: string } | null)?.source === INQUIRY_SOURCE)?.content;
            const data = (r.sourceData ?? {}) as { contactName?: string; package?: string | null; language?: string };
            const email = emails.find((e) => e.businessId === r.id)?.value ?? null;
            const project = projects.find((p) => p.businessId === r.id);
            const building = busyIds.has(r.id) || project?.status === "generating" || project?.status === "testing";
            const message = line(note, "Bericht");
            return (
              <Card key={r.id} className="p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold">{r.name}</p>
                    <p className="mt-0.5 text-[12.5px] text-subtle">
                      Received {formatDate(r.createdAt)}
                      {r.city ? ` · ${r.city}` : ""}
                      {data.package ? ` · package ${data.package}` : ""}
                      {data.language === "en" ? " · wrote in English" : ""}
                    </p>
                  </div>
                  <Badge tone={project?.status === "ready" ? "success" : building ? "accent" : awaiting.has(r.id) ? "warning" : "neutral"} className="shrink-0">
                    {project?.status === "ready" ? (project.approval === "approved" ? "Design approved" : "Design ready") : building ? "Being built…" : awaiting.has(r.id) ? "Waiting for your approval" : "No design yet"}
                  </Badge>
                </div>

                <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-[13px] sm:grid-cols-2">
                  {data.contactName && (
                    <div className="flex gap-2">
                      <dt className="text-subtle">Name</dt>
                      <dd className="min-w-0 truncate">{data.contactName}</dd>
                    </div>
                  )}
                  {email && (
                    <div className="flex gap-2">
                      <dt className="text-subtle">E-mail</dt>
                      <dd className="min-w-0 truncate">
                        <a href={`mailto:${email}`} className="text-accent hover:underline">
                          {email}
                        </a>
                      </dd>
                    </div>
                  )}
                  {r.phone && (
                    <div className="flex gap-2">
                      <dt className="text-subtle">Phone</dt>
                      <dd>
                        <a href={`tel:${r.phone.replace(/\s/g, "")}`} className="text-accent hover:underline">
                          {r.phone}
                        </a>
                      </dd>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <dt className="text-subtle">Website</dt>
                    <dd className="min-w-0 truncate">
                      {r.websiteUrl ? (
                        <a href={r.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                          {r.websiteUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                        </a>
                      ) : (
                        <span className="text-muted">none given</span>
                      )}
                    </dd>
                  </div>
                </dl>
                {message && <p className="mt-3 whitespace-pre-line rounded-md bg-surface-2 px-3 py-2 text-[13px] leading-relaxed">{message}</p>}

                <div className="mt-3 flex flex-wrap gap-2">
                  {project ? (
                    <Link href={`/websites/${project.id}`} className="inline-flex items-center rounded-md bg-foreground px-3 py-1.5 text-[12.5px] font-medium text-background hover:opacity-90">
                      Open design{project.status === "ready" ? ` (${designName(project.template)})` : ""} →
                    </Link>
                  ) : building ? null : (
                    <GenerateForRequest businessId={r.id} hasResearch={r.researchStatus === "done"} />
                  )}
                  <Link href={`/businesses/${r.id}`} className="inline-flex items-center rounded-md border border-border px-3 py-1.5 text-[12.5px] font-medium hover:bg-surface-2">
                    Details
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
