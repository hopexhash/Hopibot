"use client";

import { Loader2, Undo2, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { cancelWebsiteAction } from "@/server/actions/websites";
import { btn } from "../ui";

/** Cancel a website in Approvals: back to Qualified Leads, or remove the lead. */
export function CancelDialog({ businessId, name, onClose, after, lead = false }: { businessId: string; name: string; onClose: () => void; after?: () => void; lead?: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const run = (mode: "back" | "remove") =>
    start(async () => {
      const r = await cancelWebsiteAction(businessId, mode);
      if (!r.ok) return void toast.error(r.error);
      toast.success(mode === "back" ? `${name} is back in Qualified Leads` : `${name} is removed`, lead ? { description: "HOPI will not suggest this business again." } : undefined);
      onClose();
      if (after) after();
      else router.refresh();
    });

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-6" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md animate-fade-in rounded-t-3xl bg-[#fbf9f4] p-6 pb-[calc(24px+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:pb-6"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="cancel-title" className="font-display text-[21px] font-semibold leading-tight tracking-[-0.02em]">
            {lead ? `Remove ${name} from your leads?` : `Cancel the website for ${name}?`}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-black/[0.05]">
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-[#55534d]">
          {lead ? "It disappears from Qualified Leads and HOPI will not suggest it again. Nothing is sent to the business." : "The website is deleted and nothing is sent to the business."}
        </p>
        <div className="mt-5 grid gap-2.5">
          {!lead && (
            <button type="button" disabled={pending} onClick={() => run("back")} className={cn(btn.primary, "h-12 justify-start px-5")}>
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Undo2 className="h-4 w-4" />} Back to Qualified Leads
            </button>
          )}
          <button type="button" disabled={pending} onClick={() => run("remove")} className={cn(lead ? btn.primary : btn.secondary, "h-12 justify-start px-5", lead ? "bg-[#b3361b] hover:bg-[#9a2c14]" : "text-[#b3361b]")}>
            {pending && lead ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />} {lead ? "Remove lead" : "Remove the lead completely"}
          </button>
          <button type="button" disabled={pending} onClick={onClose} className={cn(btn.secondary, "h-12 border-transparent")}>
            {lead ? "Keep the lead" : "Keep the website"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
