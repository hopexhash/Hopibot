import { requireAuth } from "@/server/auth";
import { listDrafts } from "@/server/studio/queries";
import { PageTitle } from "../ui";
import { DraftList } from "./draft-list";

export const metadata = { title: "Approvals" };
export const dynamic = "force-dynamic";

/** Websites HOPI made that wait for the owner: look, adjust with a prompt, approve. */
export default async function ApprovalsPage() {
  const auth = await requireAuth();
  const drafts = await listDrafts(auth.org.id);
  return (
    <>
      <PageTitle title="Approvals" intro="Websites HOPI created that you have not approved yet. Open one to look at it and adjust it with a prompt. Nothing is sent to the business." />
      <DraftList drafts={drafts} />
    </>
  );
}
