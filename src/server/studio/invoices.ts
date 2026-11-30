import "../guard";
import { and, desc, eq, inArray, isNull, or, sql } from "drizzle-orm";
import { db, schema } from "../db";

export type InvoiceRow = { id: string; number: string; company: string; totalCents: number; status: string; issueDate: string; dueDate: string; paidAt: string | null };

export async function listInvoices(organizationId: string): Promise<InvoiceRow[]> {
  const I = schema.invoices;
  const rows = await db().select().from(I).where(eq(I.organizationId, organizationId)).orderBy(desc(I.createdAt)).limit(300);
  return rows.map((r) => ({ id: r.id, number: r.number, company: r.customer.company, totalCents: r.totalCents, status: r.status, issueDate: r.issueDate.toISOString(), dueDate: r.dueDate.toISOString(), paidAt: r.paidAt?.toISOString() ?? null }));
}

export type InvoiceCustomer = {
  businessId: string;
  company: string;
  name: string;
  address: string;
  email: string;
  /** What they chose in their latest order on the design page, to start from. */
  order: { id: string; packageKey: string; planKey: string | null; addons: Record<string, number> } | null;
};

/** Businesses you work with (a website or an order), with what to put on the invoice. */
export async function invoiceCustomers(organizationId: string): Promise<InvoiceCustomer[]> {
  const B = schema.businesses;
  const rows = await db()
    .select({ id: B.id, name: B.name, address: B.address, postal: B.postalCode, city: B.city })
    .from(B)
    .where(
      and(
        eq(B.organizationId, organizationId),
        eq(B.isMock, false),
        isNull(B.erasedAt),
        or(
          sql`EXISTS (SELECT 1 FROM website_projects p WHERE p.business_id = ${B.id} AND p.deleted_at IS NULL)`,
          sql`EXISTS (SELECT 1 FROM orders o WHERE o.business_id = ${B.id})`,
        ),
      ),
    )
    .orderBy(B.name)
    .limit(300);
  if (!rows.length) return [];
  const ids = rows.map((r) => r.id);
  const [orders, contacts] = await Promise.all([
    db().select().from(schema.orders).where(inArray(schema.orders.businessId, ids)).orderBy(desc(schema.orders.createdAt)),
    db()
      .select({ businessId: schema.businessContacts.businessId, value: schema.businessContacts.value, source: schema.businessContacts.source })
      .from(schema.businessContacts)
      .where(and(inArray(schema.businessContacts.businessId, ids), eq(schema.businessContacts.type, "email")))
      .orderBy(sql`(${schema.businessContacts.source} = 'manual') desc`, schema.businessContacts.createdAt),
  ]);
  return rows.map((r) => {
    const o = orders.find((x) => x.businessId === r.id);
    const street = (r.address ?? "").trim();
    const town = [r.postal, r.city].filter(Boolean).join(" ");
    return {
      businessId: r.id,
      company: r.name,
      name: o?.customerName ?? "",
      address: street && town && !street.includes(r.city ?? "\u0000") ? `${street}, ${town}` : street || town,
      email: o?.customerEmail ?? contacts.find((c) => c.businessId === r.id)?.value ?? "",
      order: o
        ? { id: o.id, packageKey: o.packageKey, planKey: o.planKey, addons: Object.fromEntries(o.items.filter((i) => i.key !== o.packageKey && i.key !== o.planKey).map((i) => [i.key, i.quantity])) }
        : null,
    };
  });
}
