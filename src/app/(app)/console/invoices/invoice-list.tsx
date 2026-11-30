import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { eur } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { InvoiceRow } from "@/server/studio/invoices";
import { card, Empty } from "../ui";

const date = (iso: string) => new Date(iso).toLocaleDateString("nl-NL", { day: "numeric", month: "short", year: "numeric" });

export function statusChip(status: string, dueDate: string) {
  if (status === "paid") return { label: "Paid", cls: "bg-[#e3f1e8] text-[#1f7a4d]" };
  if (status === "cancelled") return { label: "Cancelled", cls: "bg-black/[0.06] text-[#55534d]" };
  if (new Date(dueDate) < new Date()) return { label: "Overdue", cls: "bg-[#fbeee8] text-[#b3361b]" };
  return { label: "Open", cls: "bg-[#f6ecd6] text-[#8a5a00]" };
}

export function InvoiceList({ invoices }: { invoices: InvoiceRow[] }) {
  if (!invoices.length) return <Empty title="No invoices yet" text="Tap “New invoice” to make your first one." />;
  const open = invoices.filter((i) => i.status === "issued").reduce((s, i) => s + i.totalCents, 0);
  return (
    <>
      {open > 0 && <p className="mb-3 text-[13.5px] text-[#55534d]">Still to be paid: <b className="text-[#0c0c0d]">{eur(open)}</b></p>}
      <ul className={cn(card, "divide-y divide-black/[0.06] overflow-hidden")}>
        {invoices.map((i) => {
          const st = statusChip(i.status, i.dueDate);
          return (
            <li key={i.id}>
              <Link href={`/console/invoices/${i.id}`} className="flex items-center gap-3 px-5 py-4 hover:bg-black/[0.02]">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold">{i.company}</span>
                  <span className="mt-0.5 block text-[12.5px] text-[#55534d]">
                    {i.number} · {date(i.issueDate)}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-[15px] font-semibold tabular-nums">{eur(i.totalCents)}</span>
                  <span className={cn("mt-1 inline-block rounded-full px-2 py-0.5 text-[11.5px] font-semibold", st.cls)}>{st.label}</span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#8a877f]" />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
