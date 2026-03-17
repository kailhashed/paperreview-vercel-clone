"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReviewRecord } from "@/lib/types";

type LoadState = "idle" | "loading" | "loaded" | "error";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-100">
      <div className="text-sm font-semibold text-slate-800">{title}</div>
      <div className="mt-2 text-sm leading-6 text-slate-600">{children}</div>
    </div>
  );
}

function getErrorMessage(json: unknown) {
  if (!json || typeof json !== "object") return null;
  const maybe = (json as { error?: unknown }).error;
  return typeof maybe === "string" ? maybe : null;
}

export function ReviewClient({ initialToken }: { initialToken?: string }) {
  const [token, setToken] = useState(initialToken ?? "");
  const [state, setState] = useState<LoadState>(initialToken ? "loading" : "idle");
  const [error, setError] = useState<string | null>(null);
  const [review, setReview] = useState<ReviewRecord | null>(null);

  const load = useCallback(async (t: string) => {
    setState("loading");
    setError(null);
    setReview(null);
    try {
      const res = await fetch(`/api/review/get?token=${encodeURIComponent(t)}`);
      const json: unknown = await res.json();
      if (!res.ok) throw new Error(getErrorMessage(json) || "Failed to load review.");
      if (!json || typeof json !== "object") throw new Error("Unexpected server response.");
      const maybeReview = (json as { review?: unknown }).review;
      if (!maybeReview || typeof maybeReview !== "object") throw new Error("Unexpected server response.");
      setReview(maybeReview as ReviewRecord);
      setState("loaded");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load review.");
      setState("error");
    }
  }, []);

  useEffect(() => {
    if (initialToken) void load(initialToken);
  }, [initialToken, load]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            View Your Review
          </h1>
          <p className="text-sm text-white/80">
            Enter your access token to load the AI-generated review.
          </p>
        </div>
      </div>

      <section className="rounded-3xl bg-white/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
        <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <label className="text-sm font-semibold text-slate-800">
              Access token
            </label>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100"
              placeholder="Paste token from email"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
            <p className="mt-2 text-xs text-slate-500">
              Token was sent to your email when your review is ready.
            </p>
          </div>
          <button
            type="button"
            disabled={!token || state === "loading"}
            onClick={() => void load(token)}
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-sky-600 px-6 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {state === "loading" ? "Loading…" : "Load Review"}
          </button>
        </div>

        <div className="mt-8 grid gap-6">
          {error ? (
            <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700 ring-1 ring-rose-100">
              {error}
            </div>
          ) : null}

          {review?.status && review.status !== "COMPLETED" ? (
            <div className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-100">
              Status: <span className="font-semibold">{review.status}</span>
              {review.error ? <div className="mt-1">{review.error}</div> : null}
            </div>
          ) : null}

          {review?.sections ? (
            <>
              <Section title="Summary">{review.sections.summary}</Section>
              <Section title="Strengths">
                <ul className="list-disc pl-5">
                  {review.sections.strengths.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </Section>
              <Section title="Weaknesses">
                <ul className="list-disc pl-5">
                  {review.sections.weaknesses.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </Section>
              <Section title="Detailed Comments">
                <ul className="list-disc pl-5">
                  {review.sections.detailedComments.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </Section>
              <Section title="Questions for Authors">
                <ul className="list-disc pl-5">
                  {review.sections.questionsForAuthors.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </Section>
              <Section title="Overall Assessment">
                {review.sections.overallAssessment}
              </Section>
              <Section title="Full Review">{review.sections.fullReview}</Section>
            </>
          ) : (
            <>
              {[
                "Summary",
                "Strengths",
                "Weaknesses",
                "Detailed Comments",
                "Questions for Authors",
                "Overall Assessment",
                "Full Review",
              ].map((h) => (
                <Section key={h} title={h}>
                  {state === "loading"
                    ? "Loading your review… this may take a moment."
                    : "Enter a token and click Load Review."}
                </Section>
              ))}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

