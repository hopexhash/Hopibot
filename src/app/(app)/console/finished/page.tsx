import { requireAuth } from "@/server/auth";
import { listFinished } from "@/server/studio/queries";
import { PageTitle } from "../ui";
import { FinishedList } from "./finished-list";

export const metadata = { title: "Finished" };
export const dynamic = "force-dynamic";

/** Websites that were e-mailed to the business, and what happened since. */
export default async function FinishedPage() {
  const auth = await requireAuth();
  const sites = await listFinished(auth.org.id);
  return (
    <>
      <PageTitle title="Finished" intro="Websites you e-mailed to the business. See whether the e-mail was opened, whether they looked at their website, and when the one reminder goes out." />
      <FinishedList sites={sites} />
    </>
  );
}
