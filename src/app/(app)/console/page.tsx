import { requireAuth } from "@/server/auth";
import { listLeads } from "@/server/studio/queries";
import { LeadList } from "./lead-list";
import { PageTitle } from "./ui";

export const metadata = { title: "Qualified Leads" };
export const dynamic = "force-dynamic";

/** Home: the businesses HOPI found whose website needs a new design. */
export default async function LeadsPage() {
  const auth = await requireAuth();
  const leads = await listLeads(auth.org.id);
  const discovering = auth.org.settings.autopilot.enabled;
  return (
    <>
      <PageTitle
        title="Qualified Leads"
        intro="Businesses HOPI found whose website needs a new design. A lower score means a weaker website, and a better opportunity."
        status={discovering ? { live: true, text: "HOPI is looking for new leads in the Netherlands and Belgium" } : { live: false, text: "Lead discovery is off. Turn it on in Settings → Autopilot.", href: "/settings?tab=autopilot" }}
      />
      <LeadList leads={leads} />
    </>
  );
}
