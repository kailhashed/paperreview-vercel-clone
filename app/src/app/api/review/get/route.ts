import { NextResponse } from "next/server";
import { getReview } from "@/lib/store";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = String(searchParams.get("token") || "").trim();
  if (!token) return NextResponse.json({ error: "Missing token." }, { status: 400 });

  const rec = await getReview(token);
  if (!rec) return NextResponse.json({ error: "Not found." }, { status: 404 });

  return NextResponse.json({ review: rec }, { status: 200 });
}

