import { NextResponse } from "next/server";

import type { ApiResponse } from "@/types";

export const dynamic = "force-dynamic";

/**
 * GET /api/health
 *
 * Establishes the route-handler pattern for this project (typed
 * `ApiResponse<T>` envelope, explicit caching directive) and gives
 * Vercel/uptime monitors a stable endpoint to poll. Extend the data
 * payload as real upstream dependencies (database, email provider)
 * are introduced.
 */
export async function GET() {
  const payload: ApiResponse<{ status: "ok"; timestamp: string }> = {
    success: true,
    data: { status: "ok", timestamp: new Date().toISOString() },
  };

  return NextResponse.json(payload, { status: 200 });
}
