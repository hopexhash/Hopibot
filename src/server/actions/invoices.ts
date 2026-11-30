"use server";

import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { missingInvoiceDetails, nextInvoiceNumber, priceInvoice } from "@/lib/invoice";
import { orgSettingsSchema } from "@/lib/settings";
import { db, schema } from "../db";
import { getOrgSettings } from "../org";
import { action, UserError } from "./_util";

const customerSchema = z.object({
  name: z.string().trim().max(120).default(""),
  company: z.string().trim().min(2, "Enter the customer's company name").max(160),
  address: z.string().trim().min(5, "Enter the customer's address").max(300),
  email: z.string().trim().toLowerCase().max(200).refine((v) => v === "" || z.string().email().safeParse(v).success, "Enter a valid e-mail address").default(""),
  vatNumber: z.string().trim().toUpperCase().max(30).default(""),
});
const invoiceSchema = z.object({
  businessId: z.string().uuid().nullable().optional(),
  orderId: z.string().uuid().nullable().optional(),
  customer: customerSchema,
  packageKey: z.string().max(40).nullable().optional(),
  planKey: z.string().max(40).nullable().optional(),
  addons: z.record(z.string().max(40), z.number().int().min(1).max(50)).default({}),
  custom: z.array(z.object({ name: z.string().max(160), cents: z.number().int().min(0).max(10_000_000), quantity: z.number().int().min(1).max(50).default(1) })).max(10).default([]),
  note: z.string().trim().max(1000).default(""),
  dueDays: z.number().int().min(0).max(90).default(14),
});

/**
 * Makes an invoice from what the customer chose. Prices come from the price list on the server,
 * never from the browser; the number is the next free one for this year (never reused).
 */
export async function createInvoiceAction(input: z.input<typeof invoiceSchema>) {
  return action({ name: "invoice.create", role: "admin", revalidate: ["/console/invoices"], limit: 30, auditTarget: () => ({ type: "invoice" }) }, async (auth) => {
    const f = invoiceSchema.parse(input);
    const settings = await getOrgSettings(auth.org.id);
    const missing = missingInvoiceDetails(settings);
    if (missing.length) throw new UserError(`Add your ${missing.join(", ")} first (Invoices → Your details).`);
    const priced = priceInvoice(settings.catalog, f);
    if ("error" in priced) throw new UserError(priced.error);
    if (f.businessId) {
      const [b] = await db().select({ id: schema.businesses.id }).from(schema.businesses).where(and(eq(schema.businesses.id, f.businessId), eq(schema.businesses.organizationId, auth.org.id)));
      if (!b) throw new UserError("That customer was not found.");
    }
    if (f.orderId) {
      const [o] = await db().select({ id: schema.orders.id }).from(schema.orders).where(and(eq(schema.orders.id, f.orderId), eq(schema.orders.organizationId, auth.org.id)));
      if (!o) throw new UserError("That order was not found.");
    }
    const now = new Date();
    const year = now.getFullYear();
    const row = await db().transaction(async (tx) => {
      // One number at a time per organisation and year.
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`invoice:${auth.org.id}:${year}`}))`);
      const used = await tx.select({ n: schema.invoices.number }).from(schema.invoices).where(and(eq(schema.invoices.organizationId, auth.org.id), sql`${schema.invoices.number} like ${`${year}-%`}`));
      const [inv] = await tx
        .insert(schema.invoices)
        .values({
          organizationId: auth.org.id,
          number: nextInvoiceNumber(year, used.map((u) => u.n)),
          businessId: f.businessId ?? null,
          orderId: f.orderId ?? null,
          customer: f.customer,
          seller: { name: settings.agencyName, address: settings.agencyAddress, kvk: settings.kvkNumber, vatNumber: settings.vatNumber, iban: settings.iban, email: settings.replyToEmail || settings.senderEmail, website: settings.agencyWebsite },
          items: priced.lines,
          vatPct: Math.round(settings.catalog.vatPct),
          totalCents: priced.totalCents,
          vatCents: priced.vatCents,
          note: f.note || null,
          issueDate: now,
          dueDate: new Date(now.getTime() + f.dueDays * 86_400_000),
          createdBy: auth.user.id,
        })
        .returning({ id: schema.invoices.id, number: schema.invoices.number });
      return inv;
    });
    if (f.businessId) await db().insert(schema.crmActivities).values({ organizationId: auth.org.id, businessId: f.businessId, userId: auth.user.id, type: "system", content: `Invoice ${row.number} made` });
    return row;
  });
}

async function ownedInvoice(orgId: string, id: string) {
  const [inv] = await db().select().from(schema.invoices).where(and(eq(schema.invoices.id, z.string().uuid().parse(id)), eq(schema.invoices.organizationId, orgId)));
  if (!inv) throw new UserError("Invoice not found.");
  return inv;
}

/** The owner records that the customer paid (or takes that back). */
export async function setInvoicePaidAction(id: string, paid: boolean) {
  return action({ name: "invoice.paid", role: "admin", revalidate: ["/console/invoices"], auditTarget: () => ({ type: "invoice", id }) }, async (auth) => {
    const inv = await ownedInvoice(auth.org.id, id);
    if (inv.status === "cancelled") throw new UserError("This invoice is cancelled.");
    await db()
      .update(schema.invoices)
      .set({ status: paid ? "paid" : "issued", paidAt: paid ? new Date() : null, updatedAt: new Date() })
      .where(eq(schema.invoices.id, inv.id));
    return null;
  });
}

/** Cancels an invoice. It is kept (with its number) as cancelled; invoices are never deleted. */
export async function cancelInvoiceAction(id: string) {
  return action({ name: "invoice.cancel", role: "admin", revalidate: ["/console/invoices"], auditTarget: () => ({ type: "invoice", id }) }, async (auth) => {
    const inv = await ownedInvoice(auth.org.id, id);
    if (inv.status === "paid") throw new UserError("This invoice is paid. Mark it as not paid first.");
    await db().update(schema.invoices).set({ status: "cancelled", updatedAt: new Date() }).where(eq(schema.invoices.id, inv.id));
    return null;
  });
}

const detailsSchema = orgSettingsSchema.pick({ agencyName: true, agencyAddress: true, kvkNumber: true, vatNumber: true, iban: true });

/** The agency's own details printed on invoices, editable from the Invoices page. */
export async function saveInvoiceDetailsAction(input: z.input<typeof detailsSchema>) {
  const { updateSettingsAction } = await import("./settings");
  const f = detailsSchema.parse(input);
  return updateSettingsAction({ ...f, agencyName: f.agencyName.trim(), agencyAddress: f.agencyAddress.trim(), kvkNumber: f.kvkNumber.trim() });
}
