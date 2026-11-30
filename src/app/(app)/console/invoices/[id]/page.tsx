import { and, eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { eur } from "@/lib/catalog";
import { requireAuth } from "@/server/auth";
import { db, schema } from "@/server/db";
import { statusChip } from "../invoice-list";
import { InvoiceActions } from "./actions";

export const metadata = { title: "Invoice" };
export const dynamic = "force-dynamic";

const d = (x: Date) => x.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });

export default async function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAuth();
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) notFound();
  const [inv] = await db().select().from(schema.invoices).where(and(eq(schema.invoices.id, id), eq(schema.invoices.organizationId, auth.org.id)));
  if (!inv) notFound();
  const s = inv.seller;
  const c = inv.customer;
  const excl = inv.totalCents - inv.vatCents;
  const st = statusChip(inv.status, inv.dueDate.toISOString());
  const days = Math.round((inv.dueDate.getTime() - inv.issueDate.getTime()) / 86_400_000);
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/console/invoices" className="inline-flex items-center gap-1.5 text-[13.5px] text-[#55534d] hover:text-[#0c0c0d]">
          <ArrowLeft className="h-4 w-4" /> Invoices
        </Link>
        <span className={`rounded-full px-3 py-1 text-[12.5px] font-semibold ${st.cls}`}>{st.label}</span>
      </div>
      <InvoiceActions id={inv.id} number={inv.number} status={inv.status} />
      <style>{`@media print { @page { size: A4; margin: 16mm } html, body { background: #fff !important } main { padding: 0 !important; max-width: none !important } }`}</style>

      {/* The invoice itself: an A4 sheet on screen, the whole page when printed or saved as PDF. */}
      <article className="invoice-sheet relative mx-auto mt-5 max-w-[794px] overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-6 text-[13px] leading-relaxed text-[#1b1a18] shadow-[0_24px_60px_-34px_rgba(12,12,13,0.35)] sm:p-12 print:mt-0 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <header className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="font-display text-[26px] font-bold tracking-[-0.04em]">
              {s.name}
              <span className="text-brand">.</span>
            </p>
            <p className="mt-2 whitespace-pre-line text-[#55534d]">{s.address}</p>
            <p className="text-[#55534d]">{[s.email, s.website].filter(Boolean).join(" · ")}</p>
          </div>
          <div className="text-left sm:text-right">
            <h1 className="font-display text-[28px] font-semibold uppercase tracking-[0.06em]">Factuur</h1>
            <dl className="mt-2 grid grid-cols-[auto_auto] gap-x-4 gap-y-0.5 text-[#55534d] sm:justify-end">
              <dt>Factuurnummer</dt>
              <dd className="font-semibold text-[#1b1a18]">{inv.number}</dd>
              <dt>Factuurdatum</dt>
              <dd>{d(inv.issueDate)}</dd>
              <dt>Vervaldatum</dt>
              <dd>{d(inv.dueDate)}</dd>
            </dl>
          </div>
        </header>

        <section className="mt-10 flex flex-wrap items-start justify-between gap-6">
          <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8a877f]">Factuur aan</p>
          <p className="mt-1.5 font-semibold">{c.company}</p>
          {c.name && <p>t.a.v. {c.name}</p>}
          <p className="whitespace-pre-line">{c.address}</p>
          {c.email && <p className="text-[#55534d]">{c.email}</p>}
          {c.vatNumber && <p className="text-[#55534d]">Btw-nummer: {c.vatNumber}</p>}
          </div>
          {inv.status !== "issued" && (
            <p className={`mr-2 mt-2 rotate-[-6deg] rounded-md border-2 border-current px-3 py-1 text-[15px] font-bold uppercase tracking-[0.12em] opacity-80 ${inv.status === "paid" ? "text-[#1f7a4d]" : "text-[#b3361b]"}`}>{inv.status === "paid" ? "Betaald" : "Geannuleerd"}</p>
          )}
        </section>

        <table className="mt-10 w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#1b1a18] text-[11px] uppercase tracking-[0.1em] text-[#55534d]">
              <th className="py-2 pr-3 font-semibold">Omschrijving</th>
              <th className="w-14 py-2 pr-3 text-right font-semibold">Aantal</th>
              <th className="hidden w-28 py-2 pr-3 text-right font-semibold sm:table-cell print:table-cell">Prijs</th>
              <th className="w-28 py-2 text-right font-semibold">Bedrag</th>
            </tr>
          </thead>
          <tbody>
            {inv.items.map((l) => (
              <tr key={l.key} className="border-b border-black/[0.08] align-top">
                <td className="py-2.5 pr-3">{l.name}</td>
                <td className="py-2.5 pr-3 text-right tabular-nums">{l.quantity}</td>
                <td className="hidden py-2.5 pr-3 text-right tabular-nums sm:table-cell print:table-cell">{eur(l.unitCents, 2)}</td>
                <td className="py-2.5 text-right tabular-nums">{eur(l.unitCents * l.quantity, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="ml-auto mt-5 grid w-full max-w-[300px] grid-cols-[1fr_auto] gap-x-6 gap-y-1.5">
          <dt className="text-[#55534d]">Subtotaal excl. btw</dt>
          <dd className="text-right tabular-nums">{eur(excl, 2)}</dd>
          <dt className="text-[#55534d]">Btw {inv.vatPct}%</dt>
          <dd className="text-right tabular-nums">{eur(inv.vatCents, 2)}</dd>
          <dt className="border-t border-[#1b1a18] pt-2 text-[15px] font-semibold">Totaal incl. btw</dt>
          <dd className="border-t border-[#1b1a18] pt-2 text-right text-[15px] font-semibold tabular-nums">{eur(inv.totalCents, 2)}</dd>
        </dl>

        {inv.note && <p className="mt-8 whitespace-pre-line rounded-xl bg-[#f6f3ed] px-4 py-3 print:bg-transparent print:px-0">{inv.note}</p>}

        <footer className="mt-10 border-t border-black/[0.1] pt-5 text-[12.5px] text-[#55534d]">
          {inv.status === "paid" ? (
            <p>Deze factuur is voldaan{inv.paidAt ? ` op ${d(inv.paidAt)}` : ""}. Bedankt!</p>
          ) : (
            <p>
              Graag <b className="text-[#1b1a18]">{eur(inv.totalCents, 2)}</b> binnen {days} dagen overmaken op <b className="text-[#1b1a18]">{s.iban}</b> t.n.v. {s.name}, onder vermelding van factuurnummer <b className="text-[#1b1a18]">{inv.number}</b>.
            </p>
          )}
          <p className="mt-2">
            {s.name} · KvK {s.kvk} · Btw-nummer {s.vatNumber} · IBAN {s.iban}
          </p>
        </footer>
      </article>
    </>
  );
}
