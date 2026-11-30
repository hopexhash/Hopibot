import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { missingInvoiceDetails } from "@/lib/invoice";
import { requireAuth } from "@/server/auth";
import { invoiceCustomers } from "@/server/studio/invoices";
import { InvoiceForm } from "./invoice-form";

export const metadata = { title: "New invoice" };
export const dynamic = "force-dynamic";

export default async function NewInvoicePage({ searchParams }: { searchParams: Promise<{ business?: string }> }) {
  const auth = await requireAuth();
  const { business } = await searchParams;
  const s = auth.org.settings;
  const customers = await invoiceCustomers(auth.org.id);
  const c = s.catalog;
  return (
    <>
      <Link href="/console/invoices" className="mb-5 inline-flex items-center gap-1.5 text-[13.5px] text-[#55534d] hover:text-[#0c0c0d]">
        <ArrowLeft className="h-4 w-4" /> Invoices
      </Link>
      <h1 className="mb-6 font-display text-[clamp(30px,5vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em]">New invoice</h1>
      <InvoiceForm
        customers={customers}
        startWith={business ?? null}
        missing={missingInvoiceDetails(s)}
        catalog={{
          vatPct: c.vatPct,
          packages: c.packages.filter((p) => p.enabled && p.priceCents !== null).map((p) => ({ key: p.key, name: p.name, cents: p.priceCents! })),
          plans: c.plans.filter((p) => p.enabled && p.priceCents !== null).map((p) => ({ key: p.key, name: p.name, cents: p.priceCents! })),
          addons: c.addons.filter((a) => a.enabled && a.priceCents !== null).map((a) => ({ key: a.key, name: a.name, cents: a.priceCents!, perUnit: a.perUnit, unit: a.unit })),
        }}
      />
    </>
  );
}
