export default function TechOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Tech Overview
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-white/80">
          A Vercel-friendly stack for PDF ingestion, review generation, and
          token-based viewing.
        </p>
      </div>

      <section className="rounded-3xl bg-white/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              k: "Frontend",
              v: "Next.js App Router + Tailwind UI matching the dashboard theme.",
            },
            {
              k: "Backend",
              v: "API routes for create/get/list review and feedback submission.",
            },
            {
              k: "AI",
              v: "LLM generates a structured review using `OPENAI_API_KEY`.",
            },
            {
              k: "Storage",
              v: "Vercel KV for metadata + review JSON; optional Blob for PDFs.",
            },
          ].map((x) => (
            <div
              key={x.k}
              className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-100"
            >
              <div className="text-sm font-semibold text-slate-800">{x.k}</div>
              <div className="mt-2 text-sm leading-6 text-slate-600">{x.v}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

