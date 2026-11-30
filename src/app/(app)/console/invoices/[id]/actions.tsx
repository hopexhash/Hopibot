"use client";

import { Ban, CircleCheck, Printer, Undo2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { cancelInvoiceAction, setInvoicePaidAction } from "@/server/actions/invoices";
import { btn } from "../../ui";

export function InvoiceActions({ id, number, status }: { id: string; number: string; status: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<{ ok: boolean; error?: string }>, msg: string) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) return void toast.error(r.error ?? "That did not work.");
      toast.success(msg);
      router.refresh();
    });
  const print = () => {
    // The file name the PDF gets when saved.
    const t = document.title;
    document.title = `Factuur ${number}`;
    window.print();
    setTimeout(() => (document.title = t), 1000);
  };
  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      <button type="button" onClick={print} className={cn(btn.primary, "h-11")}>
        <Printer className="h-4 w-4" /> Save as PDF / print
      </button>
      {status === "issued" && (
        <button type="button" disabled={pending} onClick={() => run(() => setInvoicePaidAction(id, true), `${number} marked as paid`)} className={cn(btn.secondary, "h-11")}>
          <CircleCheck className="h-4 w-4" /> Mark as paid
        </button>
      )}
      {status === "paid" && (
        <button type="button" disabled={pending} onClick={() => run(() => setInvoicePaidAction(id, false), `${number} is open again`)} className={cn(btn.secondary, "h-11")}>
          <Undo2 className="h-4 w-4" /> Not paid after all
        </button>
      )}
      {status === "issued" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            if (window.confirm(`Cancel invoice ${number}? It stays in the list as cancelled; the number is not reused.`)) run(() => cancelInvoiceAction(id), `${number} cancelled`);
          }}
          className={cn(btn.secondary, "h-11 text-[#b3361b]")}
        >
          <Ban className="h-4 w-4" /> Cancel
        </button>
      )}
    </div>
  );
}
