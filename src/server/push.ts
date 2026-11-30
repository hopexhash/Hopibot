import "./guard";
import { and, eq, inArray } from "drizzle-orm";
import { decryptSecret, encryptSecret } from "./crypto";
import webpush from "web-push";
import { db, schema } from "./db";

/**
 * Push notifications to the owner's devices (the HOPI app on the iPhone home screen, or a
 * browser). Only for the three moments that need the owner: a new request through the form,
 * new qualified leads, and a website that is ready to approve. A device that unsubscribed or
 * reinstalled is removed.
 */
const PROVIDER = "webpush";

/**
 * The key pair that signs this organisation's notifications. Made once, the first time it is
 * needed; the private key is stored encrypted like the other integration keys and never leaves
 * the server. Web app and worker read the same pair.
 */
async function vapid(organizationId: string): Promise<{ publicKey: string; privateKey: string }> {
  const read = async () => {
    const [row] = await db()
      .select({ secret: schema.integrationCredentials.encryptedSecret, config: schema.integrationCredentials.config })
      .from(schema.integrationCredentials)
      .where(and(eq(schema.integrationCredentials.organizationId, organizationId), eq(schema.integrationCredentials.provider, PROVIDER)));
    return row?.secret && row.config?.publicKey ? { publicKey: row.config.publicKey, privateKey: decryptSecret(row.secret) } : null;
  };
  const existing = await read();
  if (existing) return existing;
  const keys = webpush.generateVAPIDKeys();
  await db()
    .insert(schema.integrationCredentials)
    .values({ organizationId, provider: PROVIDER, encryptedSecret: encryptSecret(keys.privateKey), secretHint: "generated", config: { publicKey: keys.publicKey }, status: "connected" })
    .onConflictDoNothing();
  // Another request may have made one at the same moment: always use the stored pair.
  return (await read()) ?? keys;
}

/** The public half, which a device needs to subscribe. */
export async function pushPublicKey(organizationId: string) {
  try {
    return (await vapid(organizationId)).publicKey;
  } catch (err) {
    console.error("[push]", (err as Error).message);
    return null;
  }
}

export async function sendPush(organizationId: string, message: { title: string; body?: string; url?: string; tag?: string }) {
  const subs = await db().select().from(schema.pushSubscriptions).where(eq(schema.pushSubscriptions.organizationId, organizationId));
  if (!subs.length) return { sent: 0 };
  const keys = await vapid(organizationId);
  const vapidDetails = { subject: process.env.VAPID_SUBJECT || "mailto:hallo@wearehopi.nl", publicKey: keys.publicKey, privateKey: keys.privateKey };
  const payload = JSON.stringify({ title: message.title.slice(0, 120), body: message.body?.slice(0, 240) ?? "", url: message.url ?? "/live", tag: message.tag });
  const gone: string[] = [];
  let sent = 0;
  await Promise.all(
    subs.map(async (s) => {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 60 * 60 * 24, urgency: "high", vapidDetails });
        sent++;
      } catch (err) {
        const code = (err as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) gone.push(s.id);
        else console.error("[push]", code, (err as Error).message);
      }
    }),
  );
  if (gone.length) await db().delete(schema.pushSubscriptions).where(inArray(schema.pushSubscriptions.id, gone));
  return { sent };
}

/**
 * A notification on the owner's phone, also kept in the notification list (the bell in the app and
 * the console). `save: false` when the caller already records its own entry. Never lets a failure
 * break the work that triggered it.
 */
export async function pushSafely(organizationId: string, message: Parameters<typeof sendPush>[1], opts: { save?: boolean; kind?: "info" | "success" | "warning" | "approval" } = {}) {
  if (opts.save !== false) {
    try {
      await db()
        .insert(schema.notifications)
        .values({ organizationId, kind: opts.kind ?? "info", title: message.title.slice(0, 200), body: message.body?.slice(0, 500), href: message.url ?? null });
    } catch (err) {
      console.error("[notification]", (err as Error).message);
    }
  }
  try {
    await sendPush(organizationId, message);
  } catch (err) {
    console.error("[push]", (err as Error).message);
  }
}
