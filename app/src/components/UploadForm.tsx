"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const venues = [
  "ICLR",
  "NeurIPS",
  "ICML",
  "CVPR",
  "AAAI",
  "IJCAI",
  "ACL",
  "EMNLP",
  "OSDI",
  "SOSP",
  "VLDB",
  "SIGMOD",
  "Other",
] as const;

export function UploadForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [venue, setVenue] = useState<string>("");
  const [customVenue, setCustomVenue] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const effectiveVenue = useMemo(() => {
    if (!venue) return "";
    if (venue !== "Other") return venue;
    return customVenue.trim();
  }, [customVenue, venue]);

  function getErrorMessage(json: unknown) {
    if (!json || typeof json !== "object") return null;
    const maybe = (json as { error?: unknown }).error;
    return typeof maybe === "string" ? maybe : null;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setToken(null);

    if (!file) return setError("Please select a PDF file.");
    if (file.size > 10 * 1024 * 1024) return setError("Max file size is 10MB.");
    if (!email.includes("@")) return setError("Please enter a valid email.");

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.set("pdf", file);
      fd.set("email", email);
      if (effectiveVenue) fd.set("venue", effectiveVenue);

      const res = await fetch("/api/review/create", { method: "POST", body: fd });
      const json: unknown = await res.json();
      if (!res.ok) throw new Error(getErrorMessage(json) || "Failed to submit for review.");
      if (!json || typeof json !== "object" || typeof (json as { token?: unknown }).token !== "string") {
        throw new Error("Unexpected server response.");
      }
      setToken((json as { token: string }).token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <div>
        <label className="text-sm font-semibold text-slate-800">
          Paper PDF <span className="text-rose-600">*</span>
        </label>
        <input
          type="file"
          accept="application/pdf"
          className="mt-2 block w-full cursor-pointer rounded-3xl border border-dashed border-slate-200 bg-white p-5 text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-slate-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-100"
          required
          onChange={(ev) => setFile(ev.target.files?.[0] ?? null)}
        />
        <div className="mt-2 text-xs text-slate-500">
          Max 10MB • First 15 pages analyzed
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-slate-800">
            Email Address <span className="text-rose-600">*</span>
          </label>
          <input
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none ring-0 focus:border-sky-300 focus:ring-2 focus:ring-sky-100"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-800">
            Target Venue <span className="text-slate-400">(Optional)</span>
          </label>
          <select
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
          >
            <option value="">Select a conference/journal</option>
            {venues.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      {venue === "Other" ? (
        <div>
          <label className="text-sm font-semibold text-slate-800">
            Specify Venue
          </label>
          <input
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-100"
            placeholder="e.g., COLT, KDD, CHI…"
            value={customVenue}
            onChange={(e) => setCustomVenue(e.target.value)}
          />
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit for Review"}
      </button>

      {error ? (
        <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700 ring-1 ring-rose-100">
          {error}
        </div>
      ) : null}

      {token ? (
        <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ring-1 ring-emerald-100">
          <div className="font-semibold">Submitted.</div>
          <div className="mt-1">
            Access token: <span className="font-mono">{token}</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(token)}
              className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100 hover:bg-emerald-50"
            >
              Copy token
            </button>
            <button
              type="button"
              onClick={() => router.push(`/review?token=${encodeURIComponent(token)}`)}
              className="rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              View review
            </button>
          </div>
        </div>
      ) : null}

      <p className="text-xs text-slate-500">
        Note: Reviews are AI generated and may contain errors. Please use them as
        guidance and apply your own judgment.
      </p>
    </form>
  );
}

