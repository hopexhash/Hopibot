"use client";

import { Check, Loader2, Minus, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";
import { eur, vatIn } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { createInvoiceAction } from "@/server/actions/invoices";
import type { InvoiceCustomer } from "@/server/studio/invoices";
import { btn, card } from "../../ui";
import { field } from "../details";

type Item = { key: string; name: string; cents: number };
type Catalog = { vatPct: number; packages: Item[]; plans: Item[]; addons: (Item & { perUnit: boolean; unit: string })[] };
type Own = { id: number; name: string; price: string };

const OTHER = "__other";
const euroToCents = (v: string) => Math.round(Number(v.replace(/[^\d,.-]/g, "").replace(",", ".")) * 100) || 0;

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className={cn(card, "p-5 sm:p-6")}>
      <h2 className="font-display text-[17px] font-semibold tracking-[-0.01em]">{title}</h2>
      {hint && <p className="mt-0.5 text-[13px] text-[#55534d]">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Choice({ on, onClick, label, price, round }: { on: boolean; onClick: () => void; label: string; price?: string; round?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={cn("flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors", on ? "border-[#0c0c0d] bg-[#0c0c0d]/[0.03]" : "border-black/[0.1] hover:border-black/25")}>
      <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center border", round ? "rounded-full" : "rounded-md", on ? "border-[#0c0c0d] bg-[#0c0c0d] text-white" : "border-black/25")}>{on && <Check className="h-3 w-3" strokeWidth={3} />}</span>
      <span className="min-w-0 flex-1 text-[14.5px] font-medium">{label}</span>
      {price && <span className="shrink-0 text-[14px] tabular-nums text-[#55534d]">{price}</span>}
    </button>
  );
}

export function InvoiceForm({ customers, catalog, startWith, missing }: { customers: InvoiceCustomer[]; catalog: Catalog; startWith: string | null; missing: string[] }) {
  const router = useRouter();
  const first = customers.find((c) => c.businessId === startWith) ?? null;
  const [who, setWho] = useState<string>(first?.businessId ?? (customers.length ? "" : OTHER));
  const [cust, setCust] = useState({ company: first?.company ?? "", name: first?.name ?? "", address: first?.address ?? "", email: first?.email ?? "", vatNumber: "" });
  const [pkg, setPkg] = useState<string | null>(first?.order?.packageKey ?? null);
  const [plan, setPlan] = useState<string | null>(first?.order?.planKey ?? null);
  const [addons, setAddons] = useState<Record<string, number>>(first?.order?.addons ?? {});
  const [own, setOwn] = useState<Own[]>([]);
  const [next, setNext] = useState(1);
  const [days, setDays] = useState(14);
  const [note, setNote] = useState("");
  const [orderId, setOrderId] = useState<string | null>(first?.order?.id ?? null);
  const [saving, start] = useTransition();

  const pick = (id: string) => {
    setWho(id);
    const c = customers.find((x) => x.businessId === id);
    if (!c) {
      setCust({ company: "", name: "", address: "", email: "", vatNumber: "" });
      setOrderId(null);
      return;
    }
    setCust({ company: c.company, name: c.name, address: c.address, email: c.email, vatNumber: "" });
    // Start from what they chose on their design page, when they ordered there.
    setPkg(c.order?.packageKey ?? null);
    setPlan(c.order?.planKey ?? null);
    setAddons(c.order?.addons ?? {});
    setOrderId(c.order?.id ?? null);
    if (c.order) toast.success("Filled in what they chose on their design page");
  };

  const lines = useMemo(() => {
    const out: { name: string; cents: number; qty: number }[] = [];
    const p = catalog.packages.find((x) => x.key === pkg);
    if (p) out.push({ name: `Website — ${p.name}`, cents: p.cents, qty: 1 });
    const m = catalog.plans.find((x) => x.key === plan);
    if (m) out.push({ name: `${m.name} (eerste maand)`, cents: m.cents, qty: 1 });
    for (const [k, q] of Object.entries(addons)) {
      const a = catalog.addons.find((x) => x.key === k);
      if (a) out.push({ name: a.name, cents: a.cents, qty: q });
    }
    for (const o of own) if (o.name.trim() && euroToCents(o.price) > 0) out.push({ name: o.name, cents: euroToCents(o.price), qty: 1 });
    return out;
  }, [pkg, plan, addons, own, catalog]);
  const total = lines.reduce((s, l) => s + l.cents * l.qty, 0);
  const ready = who !== "" && cust.company.trim().length >= 2 && cust.address.trim().length >= 5 && lines.length > 0 && missing.length === 0;

  const submit = () =>
    start(async () => {
      const r = await createInvoiceAction({
        businessId: who && who !== OTHER ? who : null,
        orderId,
        customer: cust,
        packageKey: pkg,
        planKey: plan,
        addons,
        custom: own.map((o) => ({ name: o.name, cents: euroToCents(o.price), quantity: 1 })),
        note,
        dueDays: days,
      });
      if (!r.ok) return void toast.error(r.error);
      toast.success(`Invoice ${r.data.number} is ready`);
      router.push(`/console/invoices/${r.data.id}`);
    });

  const cf = (k: keyof typeof cust, label: string, placeholder = "", type = "text") => (
    <label className="grid gap-1.5">
      <span className="text-[13px] font-medium">{label}</span>
      <input type={type} value={cust[k]} onChange={(e) => setCust({ ...cust, [k]: e.target.value })} placeholder={placeholder} autoComplete="off" className={field} />
    </label>
  );

  return (
    <div className="grid gap-4 pb-28">
      <Section title="1. Customer" hint="Pick a business you work with, or someone else.">
        <select value={who} onChange={(e) => pick(e.target.value)} className={cn(field, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 fill=%22none%22 stroke=%22%2355534d%22 stroke-width=%221.6%22/></svg>')] bg-[right_16px_center] bg-no-repeat pr-10")}>
          <option value="" disabled>
            Choose a customer…
          </option>
          {customers.map((c) => (
            <option key={c.businessId} value={c.businessId}>
              {c.company}
              {c.order ? " · ordered" : ""}
            </option>
          ))}
          <option value={OTHER}>Someone else…</option>
        </select>
        {who !== "" && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {cf("company", "Company name")}
            {cf("name", "Contact person (optional)")}
            <div className="sm:col-span-2">{cf("address", "Address", "Straat 1, 1234 AB Plaats")}</div>
            {cf("email", "E-mail (optional)", "", "email")}
            {cf("vatNumber", "Their btw-nummer (optional)", "NL…B01")}
          </div>
        )}
      </Section>

      <Section title="2. Website package">
        <div className="grid gap-2">
          {catalog.packages.map((p) => (
            <Choice key={p.key} round on={pkg === p.key} onClick={() => setPkg(pkg === p.key ? null : p.key)} label={p.name} price={eur(p.cents)} />
          ))}
          <Choice round on={pkg === null} onClick={() => setPkg(null)} label="No package" />
        </div>
      </Section>

      <Section title="3. Monthly plan" hint="The first month goes on this invoice.">
        <div className="grid gap-2">
          {catalog.plans.map((p) => (
            <Choice key={p.key} round on={plan === p.key} onClick={() => setPlan(plan === p.key ? null : p.key)} label={p.name} price={`${eur(p.cents)} /mnd`} />
          ))}
          <Choice round on={plan === null} onClick={() => setPlan(null)} label="No monthly plan" />
        </div>
      </Section>

      <Section title="4. Extras">
        <div className="grid gap-2">
          {catalog.addons.map((a) => {
            const q = addons[a.key];
            return (
              <div key={a.key} className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <Choice
                    on={Boolean(q)}
                    onClick={() => setAddons((x) => (x[a.key] ? Object.fromEntries(Object.entries(x).filter(([k]) => k !== a.key)) : { ...x, [a.key]: 1 }))}
                    label={a.name}
                    price={`${eur(a.cents)}${a.perUnit && a.unit ? ` /${a.unit}` : ""}`}
                  />
                </div>
                {q && a.perUnit ? (
                  <div className="flex shrink-0 items-center gap-1 rounded-2xl border border-black/[0.1] p-1">
                    <button type="button" aria-label={`One fewer ${a.unit || a.name}`} onClick={() => setAddons((x) => ({ ...x, [a.key]: Math.max(1, (x[a.key] ?? 1) - 1) }))} className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-black/[0.05]">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center text-[14px] font-semibold tabular-nums">{q}</span>
                    <button type="button" aria-label={`One more ${a.unit || a.name}`} onClick={() => setAddons((x) => ({ ...x, [a.key]: Math.min(50, (x[a.key] ?? 1) + 1) }))} className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-black/[0.05]">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="5. Something else" hint="Your own line, with the agreed price including btw.">
        <div className="grid gap-2">
          {own.map((o) => (
            <div key={o.id} className="flex items-center gap-2">
              <input value={o.name} onChange={(e) => setOwn((l) => l.map((x) => (x.id === o.id ? { ...x, name: e.target.value } : x)))} placeholder="Description" aria-label="Description" className={cn(field, "flex-1")} />
              <input value={o.price} inputMode="decimal" onChange={(e) => setOwn((l) => l.map((x) => (x.id === o.id ? { ...x, price: e.target.value } : x)))} placeholder="€ 0,00" aria-label="Price including btw" className={cn(field, "w-28 text-right")} />
              <button type="button" aria-label="Remove line" onClick={() => setOwn((l) => l.filter((x) => x.id !== o.id))} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[#55534d] hover:bg-black/[0.05]">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          {own.length < 10 && (
            <button
              type="button"
              onClick={() => {
                setOwn((l) => [...l, { id: next, name: "", price: "" }]);
                setNext((n) => n + 1);
              }}
              className="inline-flex h-10 w-fit items-center gap-1.5 rounded-full px-3 text-[13.5px] font-medium text-[#55534d] hover:bg-black/[0.05]"
            >
              <Plus className="h-4 w-4" /> Add a line
            </button>
          )}
        </div>
      </Section>

      <Section title="6. Payment">
        <div className="flex flex-wrap gap-2">
          {[7, 14, 30].map((d) => (
            <button key={d} type="button" onClick={() => setDays(d)} aria-pressed={days === d} className={cn("h-10 rounded-full border px-4 text-[13.5px] font-medium", days === d ? "border-[#0c0c0d] bg-[#0c0c0d] text-[#f2eee6]" : "border-black/15")}>
              Pay within {d} days
            </button>
          ))}
        </div>
        <label className="mt-4 grid gap-1.5">
          <span className="text-[13px] font-medium">Note on the invoice (optional)</span>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={1000} className="min-h-[72px] w-full rounded-2xl border border-black/[0.12] bg-white px-4 py-3 text-[16px] outline-none focus:border-black/40" />
        </label>
      </Section>

      {/* Total and button stay in view, above the tab bar on phones. */}
      <div className="fixed inset-x-0 bottom-[calc(68px+env(safe-area-inset-bottom))] z-20 border-t border-black/[0.07] bg-[#f2eee6]/95 px-4 py-3 backdrop-blur-md md:bottom-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 sm:px-4">
          <div>
            <p className="font-display text-[22px] font-semibold leading-none tracking-[-0.02em] tabular-nums">{eur(total)}</p>
            <p className="mt-1 text-[12px] text-[#55534d]">incl. {eur(vatIn(total, catalog.vatPct), 2)} btw</p>
          </div>
          <button type="button" onClick={submit} disabled={!ready || saving} className={cn(btn.accent, "h-12")}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Make invoice
          </button>
        </div>
      </div>
    </div>
  );
}
