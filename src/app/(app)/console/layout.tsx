import type { Metadata, Viewport } from "next";
import { requireAuth } from "@/server/auth";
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
  return <Shell vapidKey={await pushPublicKey(auth.org.id)}>{children}</Shell>;
}
