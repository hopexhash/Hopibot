import { requireAuth } from "@/server/auth";
import { Shell } from "./shell";

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  return <Shell>{children}</Shell>;
}
