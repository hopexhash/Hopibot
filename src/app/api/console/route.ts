import { NextResponse } from "next/server";
import { AuthError, requireApiAuth } from "@/server/auth";
import { getConsoleActivity, getConsoleOverview } from "@/server/console/overview";

export const dynamic = "force-dynamic";

/** Live console data: the four cards and the discovery activity newer than `after`. */
export async function GET(request: Request) {
  try {
    const auth = await requireApiAuth();
    const after = Number(new URL(request.url).searchParams.get("after") ?? 0) || undefined;
    const [overview, activity] = await Promise.all([getConsoleOverview(auth.org.id, auth.org.settings), getConsoleActivity(auth.org.id, { after, limit: 40 })]);
    return NextResponse.json({ overview, activity }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    if (err instanceof AuthError) return NextResponse.json({ error: err.message }, { status: err.status });
    console.error("[api/console]", err);
    return NextResponse.json({ error: "Failed to load the console" }, { status: 500 });
  }
}
