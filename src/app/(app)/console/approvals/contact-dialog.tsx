"use client";

import { Loader2, Mail, Phone, Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { businessContactsAction, saveBusinessContactsAction } from "@/server/actions/businesses";
import { btn } from "../ui";

type Row = { key: number; value: string; found: boolean };
const field = "h-12 w-full min-w-0 rounded-2xl border border-black/[0.12] bg-white px-4 text-[16px] outline-none placeholder:text-[#8a877f] focus:border-black/40";

/** Edit or add a business's contact details: e-mail addresses and phone number. */
export function ContactDialog({ businessId, name, onClose }: { businessId: string; name: string; onClose: () => void }) {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [phone, setPhone] = useState("");
  const [emails, setEmails] = useState<Row[]>([]);
  const [saving, start] = useTransition();
  const [next, setNext] = useState(1);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  // Loaded once per business (a refresh of the page behind it does not reset what you typed).
  useEffect(() => {
    void (async () => {
      const r = await businessContactsAction(businessId);
      if (!r.ok) {
        toast.error(r.error);
        return closeRef.current();
      }
      setPhone(r.data.phone);
      const rows = r.data.emails.filter((e) => !e.invalid).map((e, i) => ({ key: i + 1, value: e.value, found: e.found }));
      setEmails(rows.length ? rows : [{ key: 0, value: "", found: false }]);
      setNext(rows.length + 1);
      setLoaded(true);
    })();
  }, [businessId]);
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

  const add = () => {
    setEmails((l) => [...l, { key: next, value: "", found: false }]);
    setNext((n) => n + 1);
  };
  const save = () =>
    start(async () => {
      const list = emails.map((e) => e.value.trim()).filter(Boolean);
      const r = await saveBusinessContactsAction(businessId, { phone: phone.trim(), emails: list });
      if (!r.ok) return void toast.error(r.error);
      toast.success(`Contact details of ${name} saved`);
      onClose();
      router.refresh();
    });

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-6" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92dvh] w-full max-w-md animate-fade-in overflow-y-auto rounded-t-3xl bg-[#fbf9f4] p-6 pb-[calc(24px+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:pb-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="contact-title" className="font-display text-[21px] font-semibold leading-tight tracking-[-0.02em]">
              Contact details
            </h2>
            <p className="mt-1 truncate text-[13.5px] text-[#55534d]">{name}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-black/[0.05]">
            <X className="h-4 w-4" />
          </button>
        </div>

        {!loaded ? (
          <div className="flex h-40 items-center justify-center text-[#55534d]">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
            className="mt-5"
          >
            <p className="mb-2 flex items-center gap-2 text-[13px] font-medium">
              <Mail className="h-4 w-4 text-[#55534d]" /> E-mail
            </p>
            <ul className="grid gap-2">
              {emails.map((e, i) => (
                <li key={e.key} className="flex items-center gap-2">
                  <input
                    type="email"
                    inputMode="email"
                    autoComplete="off"
                    value={e.value}
                    onChange={(ev) => setEmails((l) => l.map((x) => (x.key === e.key ? { ...x, value: ev.target.value } : x)))}
                    placeholder="name@company.nl"
                    aria-label={`E-mail address ${i + 1}`}
                    className={field}
                  />
                  <button
                    type="button"
                    onClick={() => setEmails((l) => (l.length > 1 ? l.filter((x) => x.key !== e.key) : [{ ...e, value: "" }]))}
                    aria-label={`Remove ${e.value || "this address"}`}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#55534d] hover:bg-black/[0.05]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
            {emails.length < 10 && (
              <button type="button" onClick={add} className="mt-2 inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[13.5px] font-medium text-[#55534d] hover:bg-black/[0.05]">
                <Plus className="h-4 w-4" /> Add e-mail address
              </button>
            )}
            {emails.some((e) => e.found && e.value) && <p className="mt-1 text-[12.5px] text-[#8a877f]">Addresses HOPI found are kept unless you remove them.</p>}

            <label htmlFor="contact-phone" className="mb-2 mt-5 flex items-center gap-2 text-[13px] font-medium">
              <Phone className="h-4 w-4 text-[#55534d]" /> Phone
            </label>
            <input id="contact-phone" type="tel" inputMode="tel" autoComplete="off" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+31 6 12345678" className={field} />

            <div className="mt-6 grid gap-2.5">
              <button type="submit" disabled={saving} className={cn(btn.primary, "h-12")}>
                {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save
              </button>
              <button type="button" onClick={onClose} disabled={saving} className={cn(btn.secondary, "h-12 border-transparent")}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
