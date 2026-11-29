import { requireAuth } from "@/server/auth";
import { listApproved } from "@/server/studio/queries";
import { PageTitle } from "../ui";
import { ApprovedList } from "./approved-list";

export const metadata = { title: "Approved Websites" };
export const dynamic = "force-dynamic";

/** Websites the owner approved: ready to share with the business. */
export default async function ApprovedPage() {
  const auth = await requireAuth();
  const sites = await listApproved(auth.org.id);
  return (
    <>
      <PageTitle title="Approved Websites" intro="Websites you approved. Copy the link to share it yourself, or send the business a ready-made e-mail." />
      <ApprovedList sites={sites} />
    </>
  );
}
