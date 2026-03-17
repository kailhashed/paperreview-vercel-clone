export default function WorkflowPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Workflow
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-white/80">
          Upload your paper, wait for generation, then view your review using a
          token link.
        </p>
      </div>

      <section className="rounded-3xl bg-white/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            {
              n: "1",
              t: "Upload & Submit",
              d: "Upload a PDF (max 10MB) and enter your email + optional venue.",
            },
            {
              n: "2",
              t: "Get Notified",
              d: "We generate a structured review and optionally email your access token.",
            },
            {
              n: "3",
              t: "View Review",
              d: "Use your token to load the review dashboard and full report.",
            },
          ].map((s) => (
            <li
              key={s.n}
              className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-100"
            >
              <div className="text-xs font-bold text-sky-700">{s.n}</div>
              <div className="mt-1 text-sm font-semibold text-slate-800">
                {s.t}
              </div>
              <div className="mt-2 text-sm leading-6 text-slate-600">{s.d}</div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

