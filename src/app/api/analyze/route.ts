import { NextResponse } from "next/server";
import { analyzeUrl } from "@/lib/analysis";

// Real integrations make outbound HTTP calls, so force the Node.js runtime and
// keep this route dynamic (never cached/prerendered).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Allow extra time for the YouTube + transcript + AI round-trips.
export const maxDuration = 30;

/**
 * POST /api/analyze
 * Body: { url: string }
 * Returns the full structured AnalysisResult (mock or real, see lib/analysis).
 */
export async function POST(request: Request) {
  let url: unknown;
  try {
    const body = await request.json();
    url = body?.url;
  } catch {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }

  if (typeof url !== "string" || url.trim() === "") {
    return NextResponse.json({ error: "MISSING_URL" }, { status: 400 });
  }

  try {
    // Small delay so the loading state is visible in the demo experience.
    const result = await analyzeUrl(url, { delayMs: 1400 });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_URL") {
      return NextResponse.json({ error: "INVALID_URL" }, { status: 422 });
    }
    return NextResponse.json({ error: "SERVER_ERROR" }, { status: 500 });
  }
}
