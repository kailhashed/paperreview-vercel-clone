import type { ReviewSections } from "@/lib/types";
import { generateReviewSectionsGemini } from "@/lib/gemini";

const DEFAULT_MODEL = "gpt-4o-mini";

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

export async function generateReviewSections(input: {
  paperText: string;
  venue?: string;
}) {
  // Prefer Gemini if configured (user requirement); fallback to OpenAI for compatibility.
  if (process.env.GEMINI_API_KEY) {
    return await generateReviewSectionsGemini(input);
  }

  const apiKey = requiredEnv("OPENAI_API_KEY");
  const model = process.env.OPENAI_MODEL || DEFAULT_MODEL;

  const prompt = [
    "You are an expert research peer reviewer.",
    "Write a structured review of the provided paper text.",
    "Be specific, actionable, and concise.",
    "",
    input.venue ? `Target venue (optional): ${input.venue}` : "",
    "",
    "Return JSON with exactly these keys:",
    "- summary (string)",
    "- strengths (array of strings)",
    "- weaknesses (array of strings)",
    "- detailedComments (array of strings)",
    "- questionsForAuthors (array of strings)",
    "- overallAssessment (string)",
    "- fullReview (string, can include headings/bullets as plain text)",
    "- aggregateMetrics: { novelty, clarity, method, impact } (numbers 0-10, can be decimals)",
  ]
    .filter(Boolean)
    .join("\n");

  const res = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      input: [
        { role: "system", content: "You produce strictly valid JSON output." },
        { role: "user", content: prompt },
        { role: "user", content: `PAPER_TEXT_START\n${input.paperText}\nPAPER_TEXT_END` },
      ],
      text: { format: { type: "json_object" } },
    }),
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(`OpenAI error (${res.status}): ${msg}`);
  }

  const json: unknown = await res.json();
  const text =
    json && typeof json === "object"
      ? (json as { output_text?: unknown }).output_text
      : undefined;
  if (typeof text !== "string" || !text.trim()) {
    throw new Error("OpenAI returned empty output.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("OpenAI returned non-JSON output.");
  }

  return parsed as ReviewSections;
}

