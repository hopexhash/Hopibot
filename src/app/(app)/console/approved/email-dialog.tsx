"use client";

import { Send, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { designEmailPreviewAction, sendDesignEmailAction } from "@/server/actions/websites";
import type { Approved } from "@/server/studio/queries";
import { btn } from "../ui";

const HOW = ["Phone call", "WhatsApp", "In person", "E-mail", "Website form"];

/**
 * Send the business the ready-made HOPI e-mail with their website. The address can be typed or
 * changed. E-mail is only sent to a business that asked for it or agreed to receive it; that is
 * recorded with the message (the law on commercial e-mail requires it).
 */
export function EmailDialog({ site, onClose }: { site: Approved; onClose: () => void }) {
  const router = useRouter();
  const [to, setTo] = useState(site.email ?? "");
  const [name, setName] = useState("");
  const [how, setHow] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [preview, setPreview] = useState<{ subject: string; text: string } | null>(null);
  const [pending, start] = useTransition();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to.trim()) && how && confirmed;

  useEffect(() => {
    const t = setTimeout(async () => {
      const r = await designEmailPreviewAction(site.projectId, name);
      if (r.ok) setPreview(r.data);
    }, 250);
    return () => clearTimeout(t);
  }, [site.projectId, name]);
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

  const send = () =>
    start(async () => {
      const r = await sendDesignEmailAction(site.projectId, { to: to.trim(), contactName: name.trim() || undefined, how, confirmed: true });
      if (!r.ok) return void toast.error(r.error);
      if (r.data.sent === "queued") {
        toast.success(`E-mail to ${to.trim()} is being sent`);
        onClose();
        router.refresh();
      } else {
        toast.error("The e-mail was saved but not sent", { description: r.data.reason, duration: 10000 });
      }
    });

  const label = "mb-1.5 block text-[12.5px] font-medium text-[#55534d]";
  const input = "h-11 w-full rounded-xl border border-black/[0.12] bg-white px-3.5 text-[15px] outline-none transition focus:border-[#0c0c0d]";
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 animate-overlay-in sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-labelledby="email-title">
      <div className="flex max-h-[92dvh] w-full max-w-xl animate-modal-in flex-col rounded-t-3xl bg-[#fbf9f4] shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-3 border-b border-black/[0.07] px-5 py-4 sm:px-6">
          <div>
            <h2 id="email-title" className="font-display text-[20px] font-semibold tracking-[-0.02em]">
              E-mail {site.name}
            </h2>
            <p className="mt-0.5 text-[13px] text-[#55534d]">A ready-made e-mail with a link to their new website.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-black/[0.05]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={label}>E-mail address</span>
              <input type="email" inputMode="email" autoComplete="off" value={to} onChange={(e) => setTo(e.target.value)} placeholder="info@business.nl" className={input} />
            </label>
            <label className="block">
              <span className={label}>Name (optional)</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="For the greeting" className={input} maxLength={80} />
            </label>
          </div>

          <div>
            <span className={label}>How did they ask for it?</span>
            <div className="flex flex-wrap gap-2">
              {HOW.map((h) => (
                <button key={h} type="button" onClick={() => setHow(h)} aria-pressed={how === h} className={cn("rounded-full border px-3.5 py-1.5 text-[13px]", how === h ? "border-[#0c0c0d] bg-[#0c0c0d] text-[#f2eee6]" : "border-black/15 hover:border-black/30")}>
                  {h}
                </button>
              ))}
            </div>
          </div>

          {preview && (
            <div className="rounded-2xl border border-black/[0.08] bg-white">
              <p className="border-b border-black/[0.06] px-4 py-2.5 text-[13.5px]">
                <span className="text-[#8a877f]">Subject: </span>
                <span className="font-medium">{preview.subject}</span>
              </p>
              <p className="max-h-52 overflow-y-auto whitespace-pre-wrap px-4 py-3 text-[13px] leading-relaxed text-[#3a3935]">{preview.text}</p>
            </div>
          )}

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-black/[0.035] px-4 py-3 text-[13.5px] leading-snug">
            <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0c0c0d]" />
            <span>
              This business asked for the website or agreed to receive it.{" "}
              <span className="text-[#55534d]">Commercial e-mail without permission is not allowed. For a first contact, call them or share the link yourself.</span>
            </span>
          </label>
        </div>

        <div className="flex gap-2 border-t border-black/[0.07] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 sm:pb-4">
          <button type="button" onClick={onClose} className={cn(btn.secondary, "flex-1 sm:flex-none")}>
            Cancel
          </button>
          <button type="button" onClick={send} disabled={!valid || pending} className={cn(btn.primary, "flex-1")}>
            <Send className="h-4 w-4" /> {pending ? "Sending…" : "Send e-mail"}
          </button>
        </div>
      </div>
    </div>
  );
}
