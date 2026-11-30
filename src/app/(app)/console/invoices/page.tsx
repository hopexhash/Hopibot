import { Plus } from "lucide-react";
import Link from "next/link";
import { missingInvoiceDetails } from "@/lib/invoice";
import { cn } from "@/lib/utils";
import { requireAuth } from "@/server/auth";
import { listInvoices } from "@/server/studio/invoices";
import { btn, PageTitle } from "../ui";
import { DetailsButton } from "./details";
import { InvoiceList } from "./invoice-list";

export const metadata = { title: "Invoices" };
export const dynamic = "force-dynamic";

export default async function InvoicesPage() {
  const auth = await requireAuth();
  const s = auth.org.settings;
  const [invoices] = await Promise.all([listInvoices(auth.org.id)]);
  const missing = missingInvoiceDetails(s);
  const details = { agencyName: s.agencyName, agencyAddress: s.agencyAddress, kvkNumber: s.kvkNumber, vatNumber: s.vatNumber, iban: s.iban };
  return (
    <>
      <PageTitle title="Invoices" intro="Make an invoice in a few taps: pick the customer, tick what they chose, and it is ready to save as PDF or print." />
      <div className="-mt-3 mb-6 flex flex-wrap gap-2">
        <Link href="/console/invoices/new" className={cn(btn.primary)}>
          <Plus className="h-4 w-4" /> New invoice
        </Link>
        <DetailsButton details={details} missing={missing} />
      </div>
      {missing.length > 0 && (
        <p className="mb-6 rounded-2xl border border-[#e7c9bd] bg-[#fbeee8] px-4 py-3 text-[13.5px] leading-relaxed">
          Before you can make an invoice, add your <b>{missing.join(", ")}</b> under <b>Your details</b>. They must be on every invoice.
        </p>
      )}
      <InvoiceList invoices={invoices} />
    </>
  );
}
