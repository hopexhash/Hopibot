"use server";

import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "../db";
import { sendPush } from "../push";
import { action, UserError } from "./_util";

const subscriptionSchema = z.object({
  endpoint: z.string().url().max(1000).startsWith("https://"),
  keys: z.object({ p256dh: z.string().min(10).max(200), auth: z.string().min(8).max(100) }),
});

/** This device gets notifications from now on (new requests, new qualified leads, websites to approve). */
export async function savePushSubscriptionAction(subscription: unknown, userAgent?: string) {
  return action({ name: "push.subscribe", limit: 30 }, async (auth) => {
    const s = subscriptionSchema.parse(subscription);
    await db()
      .insert(schema.pushSubscriptions)
      .values({ organizationId: auth.org.id, userId: auth.user.id, endpoint: s.endpoint, p256dh: s.keys.p256dh, auth: s.keys.auth, userAgent: userAgent?.slice(0, 300) ?? null })
      .onConflictDoUpdate({ target: schema.pushSubscriptions.endpoint, set: { organizationId: auth.org.id, userId: auth.user.id, p256dh: s.keys.p256dh, auth: s.keys.auth } });
    return null;
  });
}

export async function removePushSubscriptionAction(endpoint: string) {
  return action({ name: "push.unsubscribe", limit: 30 }, async (auth) => {
    await db().delete(schema.pushSubscriptions).where(and(eq(schema.pushSubscriptions.endpoint, z.string().max(1000).parse(endpoint)), eq(schema.pushSubscriptions.userId, auth.user.id)));
    return null;
  });
}

/** A real notification to every device of the organisation, to check that it arrives. */
export async function testPushAction() {
  return action({ name: "push.test", limit: 10 }, async (auth) => {
    const r = await sendPush(auth.org.id, { title: "Notifications are on", body: "HOPI will tell you about new requests, qualified leads and websites to approve.", url: "/console", tag: "test" });
    if (!r.sent) throw new UserError("No device received it. Turn notifications on in the HOPI app first.");
    return { sent: r.sent };
  });
}
