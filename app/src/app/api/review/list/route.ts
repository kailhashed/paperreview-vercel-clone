import { NextResponse } from "next/server";
import { listRecentReviews } from "@/lib/store";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const limitRaw = searchParams.get("limit");
  const limit = Math.min(50, Math.max(1, Number(limitRaw ?? 10) || 10));

  const reviews = await listRecentReviews(limit);
  return NextResponse.json({ reviews }, { status: 200 });
}

