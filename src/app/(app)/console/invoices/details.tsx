"use client";

import { Building2, Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { saveInvoiceDetailsAction } from "@/server/actions/invoices";
import { btn } from "../ui";

type Details = { agencyName: string; agencyAddress: string; kvkNumber: string; vatNumber: string; iban: string };
export const field = "h-12 w-full min-w-0 rounded-2xl border border-black/[0.12] bg-white px-4 text-[16px] outline-none placeholder:text-[#8a877f] focus:border-black/40";

const FIELDS: { key: keyof Details; label: string; placeholder: string }[] = [
  { key: "agencyName", label: "Company name", placeholder: "HOPI" },
  { key: "agencyAddress", label: "Address", placeholder: "Straat 1, 1234 AB Amsterdam" },
  { key: "kvkNumber", label: "KvK number", placeholder: "12345678" },
  { key: "vatNumber", label: "Btw-nummer", placeholder: "NL123456789B01" },
  { key: "iban", label: "IBAN (where customers pay)", placeholder: "NL12BANK0123456789" },
];

/** Your own details printed on every invoice. */
export function DetailsButton({ details, missing }: { details: Details; missing: string[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [d, setD] = useState(details);
  const [saving, start] = useTransition();
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const save = () =>
    start(async () => {
      const r = await saveInvoiceDetailsAction(d);
      if (!r.ok) return void toast.error(r.error);
      toast.success("Your details are saved");
      setOpen(false);
      router.refresh();
    });
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={cn(btn.secondary, missing.length && "border-[#b3361b]/40 text-[#b3361b]")}>
        <Building2 className="h-4 w-4" /> Your details{missing.length ? " (to fill in)" : ""}
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-6" onClick={() => setOpen(false)} role="presentation">
            <div role="dialog" aria-modal="true" aria-labelledby="details-title" onClick={(e) => e.stopPropagation()} className="max-h-[92dvh] w-full max-w-md animate-fade-in overflow-y-auto rounded-t-3xl bg-[#fbf9f4] p-6 pb-[calc(24px+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:pb-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 id="details-title" className="font-display text-[21px] font-semibold leading-tight tracking-[-0.02em]">
                    Your details on invoices
                  </h2>
                  <p className="mt-1 text-[13.5px] text-[#55534d]">Required on every Dutch invoice.</p>
                </div>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="-mr-2 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-black/[0.05]">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form
                className="mt-5 grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  save();
                }}
              >
                {FIELDS.map((f) => (
                  <label key={f.key} className="grid gap-1.5">
                    <span className="text-[13px] font-medium">{f.label}</span>
                    <input value={d[f.key]} onChange={(e) => setD({ ...d, [f.key]: e.target.value })} placeholder={f.placeholder} autoComplete="off" className={field} />
                  </label>
                ))}
                <button type="submit" disabled={saving} className={cn(btn.primary, "mt-2 h-12")}>
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save
                </button>
              </form>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
