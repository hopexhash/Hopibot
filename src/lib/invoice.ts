import { vatIn, type Catalog } from "./catalog";

export type InvoiceLine = { key: string; name: string; kind: "one_time" | "monthly"; unitCents: number; quantity: number };
export type InvoiceSelection = {
  packageKey?: string | null;
  planKey?: string | null;
  addons?: Record<string, number>;
  /** Free lines the owner adds (description + price incl. VAT). */
  custom?: { name: string; cents: number; quantity?: number }[];
};

/**
 * The lines of an invoice from what the customer chose, priced from the catalogue (prices include
 * VAT). Only enabled, priced items count; "on request" items cannot be invoiced from the catalogue
 * (add them as a free line with the agreed price).
 */
export function priceInvoice(catalog: Catalog, sel: InvoiceSelection): { lines: InvoiceLine[]; totalCents: number; vatCents: number } | { error: string } {
  const lines: InvoiceLine[] = [];
  if (sel.packageKey) {
    const p = catalog.packages.find((x) => x.key === sel.packageKey && x.enabled);
    if (!p || p.priceCents === null) return { error: "That package is not available." };
    lines.push({ key: p.key, name: `Website — ${p.name}`, kind: "one_time", unitCents: p.priceCents, quantity: 1 });
  }
  if (sel.planKey) {
    const p = catalog.plans.find((x) => x.key === sel.planKey && x.enabled);
    if (!p || p.priceCents === null) return { error: "That plan is not available." };
    lines.push({ key: p.key, name: `${p.name} (eerste maand)`, kind: "monthly", unitCents: p.priceCents, quantity: 1 });
  }
  for (const [key, qty] of Object.entries(sel.addons ?? {})) {
    const a = catalog.addons.find((x) => x.key === key && x.enabled);
    if (!a) return { error: "One of the extras is not available." };
    if (a.priceCents === null) return { error: `${a.name} has no fixed price: add it as your own line with the agreed price.` };
    const q = a.perUnit ? Math.max(1, Math.min(50, Math.round(qty) || 1)) : 1;
    lines.push({ key: a.key, name: a.name, kind: "one_time", unitCents: a.priceCents, quantity: q });
  }
  (sel.custom ?? []).forEach((c, i) => {
    const name = c.name.trim();
    if (name && c.cents > 0) lines.push({ key: `custom-${i + 1}`, name, kind: "one_time", unitCents: Math.round(c.cents), quantity: Math.max(1, Math.min(50, Math.round(c.quantity ?? 1))) });
  });
  if (!lines.length) return { error: "Choose at least one item for the invoice." };
  const totalCents = lines.reduce((s, l) => s + l.unitCents * l.quantity, 0);
  return { lines, totalCents, vatCents: vatIn(totalCents, catalog.vatPct) };
}

/** The next invoice number for a year, after the highest one used ("2026-0007" → "2026-0008"). */
export function nextInvoiceNumber(year: number, used: string[]) {
  const max = used.reduce((m, n) => {
    const r = new RegExp(`^${year}-(\\d+)$`).exec(n);
    return r ? Math.max(m, Number(r[1])) : m;
  }, 0);
  return `${year}-${String(max + 1).padStart(4, "0")}`;
}

/** What the agency must fill in before it can issue an invoice (Dutch invoice requirements). */
export function missingInvoiceDetails(s: { agencyName: string; agencyAddress: string; kvkNumber: string; vatNumber: string; iban: string }) {
  const out: string[] = [];
  if (!s.agencyName) out.push("company name");
  if (!s.agencyAddress) out.push("address");
  if (!s.kvkNumber) out.push("KvK number");
  if (!s.vatNumber) out.push("btw-nummer");
  if (!s.iban) out.push("IBAN");
  return out;
}
