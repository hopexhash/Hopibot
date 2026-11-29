import type { Metadata } from "next";
import { requireAuth } from "@/server/auth";
import { pushPublicKey } from "@/server/push";
import { Shell } from "./shell";

/** The HOPI app: on an iPhone it can be added to the home screen and opens full screen. */
export const metadata: Metadata = {
  manifest: "/live.webmanifest",
  appleWebApp: { capable: true, title: "HOPI", statusBarStyle: "default" },
};

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const auth = await requireAuth();
  return <Shell vapidKey={await pushPublicKey(auth.org.id)}>{children}</Shell>;
}
