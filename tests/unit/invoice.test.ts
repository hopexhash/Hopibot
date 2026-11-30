import { describe, expect, it } from "vitest";
import { DEFAULT_CATALOG } from "@/lib/catalog";
import { missingInvoiceDetails, nextInvoiceNumber, priceInvoice } from "@/lib/invoice";

describe("invoices", () => {
  it("prices the chosen options from the catalogue, VAT included", () => {
    const r = priceInvoice(DEFAULT_CATALOG, { packageKey: "business", planKey: "hosting", addons: { pages: 2, logo: 1 } });
    if ("error" in r) throw new Error(r.error);
    expect(r.lines.map((l) => [l.key, l.unitCents, l.quantity])).toEqual([["business", 50000, 1], ["hosting", 5000, 1], ["pages", 4000, 2], ["logo", 10000, 1]]);
    expect(r.totalCents).toBe(50000 + 5000 + 8000 + 10000);
    // 21% VAT contained in €730.00 → €126.69
    expect(r.vatCents).toBe(73000 - Math.round(73000 / 1.21));
  });
  it("adds free lines and refuses unknown or on-request items", () => {
    const r = priceInvoice(DEFAULT_CATALOG, { custom: [{ name: "Fotoshoot", cents: 25000 }, { name: "", cents: 100 }] });
    if ("error" in r) throw new Error(r.error);
    expect(r.lines).toHaveLength(1);
    expect(priceInvoice(DEFAULT_CATALOG, { packageKey: "nope" })).toEqual({ error: "That package is not available." });
    expect("error" in priceInvoice(DEFAULT_CATALOG, { addons: { photography: 1 } })).toBe(true);
    expect(priceInvoice(DEFAULT_CATALOG, {})).toEqual({ error: "Choose at least one item for the invoice." });
  });
  it("numbers invoices per year without reusing a number", () => {
    expect(nextInvoiceNumber(2026, [])).toBe("2026-0001");
    expect(nextInvoiceNumber(2026, ["2026-0001", "2026-0007", "2025-0040"])).toBe("2026-0008");
  });
  it("lists the agency details still missing", () => {
    expect(missingInvoiceDetails({ agencyName: "HOPI", agencyAddress: "", kvkNumber: "1", vatNumber: "", iban: "NL" })).toEqual(["address", "btw-nummer"]);
  });
});
