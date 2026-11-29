import "../guard";
import { and, eq } from "drizzle-orm";
import { randomToken } from "../crypto";
import { db, schema } from "../db";
import { busyWith, hasProject, parkedBuildTasks } from "./build-gate";
import { resumeTask } from "./control";
import { refreshRunStatus } from "./runs";
import { transitionTask } from "./state-machine";
import { createTask, writeLog } from "./tasks";

/**
 * After the owner approved a website for a business: the build tasks that were waiting for it
 * continue, or, when there were none, a build is started (research first when it was not done).
 */
export async function startApprovedBuild(organizationId: string, businessId: string): Promise<"resumed" | "started" | "exists"> {
  const parked = await parkedBuildTasks(organizationId, businessId);
  if (parked.length) {
    for (const t of parked) await resumeTask(organizationId, t.id);
    return "resumed";
  }
  if ((await hasProject(businessId)) || (await busyWith(businessId))) return "exists";
  const [b] = await db().select({ researchStatus: schema.businesses.researchStatus }).from(schema.businesses).where(and(eq(schema.businesses.id, businessId), eq(schema.businesses.organizationId, organizationId)));
  if (!b) return "exists";
  const research = b.researchStatus !== "done";
  await createTask(organizationId, null, {
    agentKey: research ? "research" : "website_builder",
    type: research ? "research_business" : "generate_website",
    businessId,
    input: { next: research ? ["generate_website", "deploy"] : ["deploy"] },
    idempotencyKey: `approved-build:${businessId}:${randomToken(6)}`,
    priority: 2,
  });
  await writeLog(organizationId, { agentKey: "orchestrator", message: "Website build approved: started.", data: { kind: "build.approved", status: "running" }, businessId });
  return "started";
}

/** The owner turned the website down: build tasks waiting for it are cancelled. */
export async function cancelParkedBuilds(organizationId: string, businessId: string) {
  for (const t of await parkedBuildTasks(organizationId, businessId)) {
    const done = await transitionTask(t.id, ["WAITING_FOR_APPROVAL"], "CANCELLED", { completedAt: new Date() });
    if (done?.runId) await refreshRunStatus(done.runId);
  }
}
