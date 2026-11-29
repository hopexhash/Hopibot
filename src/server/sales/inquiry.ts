import "../guard";
import { requestBuild } from "../orchestrator/build-gate";

/**
 * Someone asked for a free design through the website form. Their request is saved as a lead
 * and offered to the owner in Approvals ("Generate a website for …"). Nothing is built and
 * nothing is sent until the owner approves it (see build-gate.ts).
 */
export async function requestInquiryBuild(organizationId: string, businessId: string): Promise<"awaiting_approval" | "exists"> {
  const id = await requestBuild(organizationId, businessId, { source: "request" });
  return id ? "awaiting_approval" : "exists";
}
