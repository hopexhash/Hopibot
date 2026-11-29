import { requireAuth } from "@/server/auth";
import { getConsoleActivity, getConsoleOverview } from "@/server/console/overview";
import { ConsoleOverview } from "./console-overview";

export const metadata = { title: "Console" };
export const dynamic = "force-dynamic";

/**
 * The console: what HOPI is doing on its own (finding and qualifying leads) and what waits for
 * the owner (requests and approvals). Everything shown is read from the database.
 */
export default async function ConsolePage() {
  const auth = await requireAuth();
  const [overview, activity] = await Promise.all([getConsoleOverview(auth.org.id, auth.org.settings), getConsoleActivity(auth.org.id, { limit: 40 })]);
  return <ConsoleOverview userName={auth.user.name?.split(" ")[0] ?? null} initial={{ overview, activity }} />;
}
