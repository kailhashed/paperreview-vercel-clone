import { GoogleGenerativeAI } from "@google/generative-ai";
import type { ReviewSections } from "@/lib/types";

const DEFAULT_MODEL = "gemini-1.5-flash";

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

export async function generateReviewSectionsGemini(input: {
  paperText: string;
  venue?: string;
}) {
  const apiKey = requiredEnv("GEMINI_API_KEY");
  const modelName = process.env.GEMINI_MODEL || DEFAULT_MODEL;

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

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.3,
    },
  });

  const result = await model.generateContent([
    { text: prompt },
    { text: `PAPER_TEXT_START\n${input.paperText}\nPAPER_TEXT_END` },
  ]);

  const text = result.response.text();
  if (!text || !text.trim()) throw new Error("Gemini returned empty output.");

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("Gemini returned non-JSON output.");
  }

  return parsed as ReviewSections;
}

