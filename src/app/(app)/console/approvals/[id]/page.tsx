import { toneOf } from "@/lib/design-select";
import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import { categoryLabel } from "@/lib/constants";
import { requireAuth } from "@/server/auth";
import { db, schema } from "@/server/db";
import { Editor } from "./editor";

export const metadata = { title: "Edit website" };
export const dynamic = "force-dynamic";

/** One website to approve: the preview, the changes made so far, a prompt to change it. */
export default async function EditWebsitePage({ params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAuth();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [project] = await db()
    .select()
    .from(schema.websiteProjects)
    .where(and(eq(schema.websiteProjects.id, id), eq(schema.websiteProjects.organizationId, auth.org.id), isNull(schema.websiteProjects.deletedAt)));
  if (!project) notFound();
  const [business] = await db().select({ name: schema.businesses.name, city: schema.businesses.city, category: schema.businesses.category, site: schema.businesses.websiteUrl }).from(schema.businesses).where(eq(schema.businesses.id, project.businessId));
  const [versions, [busy], [lastFailed]] = await Promise.all([
    db()
      .select({ no: schema.websiteVersions.versionNo, instruction: schema.websiteVersions.instruction, summary: schema.websiteVersions.changeSummary, by: schema.websiteVersions.createdBy, at: schema.websiteVersions.createdAt })
      .from(schema.websiteVersions)
      .where(eq(schema.websiteVersions.projectId, project.id))
      .orderBy(desc(schema.websiteVersions.versionNo))
      .limit(30),
    db()
      .select({ type: schema.agentTasks.type })
      .from(schema.agentTasks)
      .where(and(eq(schema.agentTasks.projectId, project.id), inArray(schema.agentTasks.status, ["PENDING", "RUNNING"])))
      .limit(1),
    db()
      .select({ error: schema.agentTasks.error, at: schema.agentTasks.completedAt })
      .from(schema.agentTasks)
      .where(and(eq(schema.agentTasks.projectId, project.id), eq(schema.agentTasks.type, "improve_website"), eq(schema.agentTasks.status, "FAILED")))
      .orderBy(desc(schema.agentTasks.completedAt))
      .limit(1),
  ]);
  const working = Boolean(busy) || project.status === "generating" || project.status === "testing";
  const latest = versions[0];
  // A failed edit request that came after the newest version: tell the owner it did not go through.
  const editFailed = lastFailed?.at && (!latest || lastFailed.at > latest.at) ? ((lastFailed.error as { message?: string } | null)?.message ?? "The change could not be applied.") : null;
  return (
    <Editor
      project={{ id: project.id, slug: project.slug, tone: toneOf(project.templateKey), ready: project.status === "ready" && Boolean(project.currentVersionId), approved: project.approvalStatus === "approved", version: project.currentVersionId }}
      business={{ id: project.businessId, name: business?.name ?? "", currentSite: business?.site ?? null, sub: [business?.city, business ? categoryLabel(business.category) : null].filter(Boolean).join(" · ") }}
      working={working}
      editFailed={editFailed}
      changes={versions.filter((v) => v.instruction && v.by === "user_request").map((v) => ({ no: v.no, instruction: v.instruction!, summary: v.summary, at: v.at.toISOString() }))}
    />
  );
}
