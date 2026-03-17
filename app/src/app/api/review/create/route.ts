import { NextResponse } from "next/server";
import { extractPdfTextFirstPages } from "@/lib/pdf";
import { generateReviewSections } from "@/lib/openai";
import { generateToken } from "@/lib/token";
import { putReview } from "@/lib/store";
import type { ReviewRecord } from "@/lib/types";
import { Resend } from "resend";

export const runtime = "nodejs";
export const maxDuration = 60;

async function maybeSendEmail(args: { to: string; token: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const baseUrl = process.env.PUBLIC_BASE_URL;
  if (!apiKey || !from || !baseUrl) return;

  const resend = new Resend(apiKey);
  const link = `${baseUrl.replace(/\/$/, "")}/review?token=${encodeURIComponent(args.token)}`;

  await resend.emails.send({
    from,
    to: args.to,
    subject: "Your AI review access token",
    html: `
      <div style="font-family: ui-sans-serif, system-ui; line-height:1.5">
        <p>Your review is ready.</p>
        <p><a href="${link}">Open your review</a></p>
        <p>Access token: <code>${args.token}</code></p>
      </div>
    `,
  });
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const pdfFile = form.get("pdf");
    const email = String(form.get("email") || "").trim();
    const venue = String(form.get("venue") || "").trim();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    if (!(pdfFile instanceof File)) {
      return NextResponse.json({ error: "PDF file is required." }, { status: 400 });
    }

    if (pdfFile.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Max file size is 10MB." }, { status: 400 });
    }

    if (!pdfFile.type.includes("pdf") && !pdfFile.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "File must be a PDF." }, { status: 400 });
    }

    const token = generateToken();
    const createdAt = new Date().toISOString();

    const base: ReviewRecord = {
      token,
      createdAt,
      updatedAt: createdAt,
      email,
      venue: venue || undefined,
      status: "REVIEWING",
    };

    await putReview(base);

    const bytes = new Uint8Array(await pdfFile.arrayBuffer());
    const { text } = await extractPdfTextFirstPages(bytes, 15);
    if (!text) throw new Error("No text extracted from PDF.");

    const sections = await generateReviewSections({ paperText: text, venue: venue || undefined });

    const done: ReviewRecord = {
      ...base,
      status: "COMPLETED",
      sections,
    };

    await putReview(done);
    await maybeSendEmail({ to: email, token });

    return NextResponse.json({ token, status: done.status }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

