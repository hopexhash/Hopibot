import type { Metadata, Viewport } from "next";
import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { requireAuth } from "@/server/auth";
import { db, schema } from "@/server/db";
import { pushPublicKey } from "@/server/push";
import { Shell } from "./shell";

/** The HOPI app: on an iPhone it can be added to the home screen and opens full screen. */
export const metadata: Metadata = {
  manifest: "/live.webmanifest",
  appleWebApp: { capable: true, title: "HOPI", statusBarStyle: "default" },
};

/** An app, not a page: no pinch or double-tap zoom (the home-screen app honours this; Safari tabs via the Shell). */
export const viewport: Viewport = {
  themeColor: "#f2eee6",
  colorScheme: "light",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const auth = await requireAuth();
  const N = schema.notifications;
  const [items, [count], vapidKey] = await Promise.all([
    db().select().from(N).where(eq(N.organizationId, auth.org.id)).orderBy(desc(N.createdAt)).limit(30),
    db().select({ n: sql<number>`count(*)::int` }).from(N).where(and(eq(N.organizationId, auth.org.id), isNull(N.readAt))),
    pushPublicKey(auth.org.id),
  ]);
  const bell = items.map((n) => ({ id: n.id, kind: n.kind, title: n.title, body: n.body, href: n.href, createdAt: n.createdAt.toISOString(), readAt: n.readAt?.toISOString() ?? null }));
  return (
    <Shell vapidKey={vapidKey} bell={{ items: bell, unread: count?.n ?? 0 }}>
      {children}
    </Shell>
  );
}
