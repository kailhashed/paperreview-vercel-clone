import Link from "next/link";

type Status = "COMPLETED" | "REVIEWING" | "PENDING";

const items: Array<{
  id: string;
  title: string;
  status: Status;
  when: string;
  meta: string;
}> = [
  {
    id: "rv-9021",
    title: "Attention Is All You Need: Scaling Transformer Architectures",
    status: "COMPLETED",
    when: "2h ago",
    meta: "PDF • 2.4 MB",
  },
  {
    id: "rv-9020",
    title: "Generative Adversarial Networks for Medical Imaging",
    status: "REVIEWING",
    when: "5h ago",
    meta: "PDF • 5.1 MB",
  },
  {
    id: "rv-9019",
    title: "EfficientNet: Rethinking Model Scaling for CNNs",
    status: "PENDING",
    when: "Yesterday",
    meta: "PDF • 1.8 MB",
  },
];

function StatusBadge({ status }: { status: Status }) {
  const cfg =
    status === "COMPLETED"
      ? { label: "Completed", cls: "bg-emerald-50 text-emerald-700 ring-emerald-100" }
      : status === "REVIEWING"
        ? { label: "Reviewing…", cls: "bg-amber-50 text-amber-700 ring-amber-100" }
        : { label: "Pending", cls: "bg-slate-50 text-slate-600 ring-slate-100" };

  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2 py-1 text-[11px] font-semibold ring-1",
        cfg.cls,
      ].join(" ")}
    >
      {cfg.label}
    </span>
  );
}

export default function DashboardPage() {
  const active = items[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Review Dashboard
          </h1>
          <p className="max-w-2xl text-sm text-white/80">
            Manage and explore your AI-assisted research paper reviews.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex w-full max-w-md items-center gap-2 rounded-2xl bg-white/90 px-4 py-3 shadow-sm ring-1 ring-black/5">
            <span className="text-slate-400">⌕</span>
            <input
              placeholder="Search papers…"
              className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
          <button className="grid size-12 place-items-center rounded-2xl bg-white/90 text-slate-700 shadow-sm ring-1 ring-black/5 hover:bg-white">
            ⏷
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <section className="rounded-3xl bg-white/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold tracking-wider text-slate-500">
              RECENT SUBMISSIONS
            </h2>
          </div>

          <div className="mt-4 space-y-3">
            {items.map((it) => (
              <div
                key={it.id}
                className={[
                  "rounded-2xl border bg-white p-4 shadow-sm",
                  it.id === active.id
                    ? "border-sky-200 ring-2 ring-sky-100"
                    : "border-slate-100",
                ].join(" ")}
              >
                <div className="flex items-center justify-between">
                  <StatusBadge status={it.status} />
                  <span className="text-xs text-slate-400">{it.when}</span>
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-800">
                  {it.title}
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  <span>▦</span>
                  <span>{it.meta}</span>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/review"
            className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-100 hover:bg-slate-100"
          >
            View All Submissions
          </Link>
        </section>

        <section className="rounded-3xl bg-white/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700 ring-1 ring-sky-200">
                Deep analysis
              </span>
              <span className="text-xs text-slate-400">Report ID: #RV-9021</span>
            </div>

            <div className="flex items-center gap-2">
              <button className="grid size-10 place-items-center rounded-xl bg-white text-slate-600 ring-1 ring-slate-100 hover:bg-slate-50">
                ⤓
              </button>
              <button className="grid size-10 place-items-center rounded-xl bg-white text-slate-600 ring-1 ring-slate-100 hover:bg-slate-50">
                ⤴
              </button>
              <Link
                href="/review"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-700"
              >
                Full Report <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
              Attention Is All You Need
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Uploaded on Oct 24, 2023 • AI Agent: Senior Research Peer Reviewer
            </p>
          </div>

          <div className="mt-6 rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-100">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
              <span className="text-sky-600">✦</span> AI Summary &amp; Findings
            </div>
            <p className="text-sm leading-6 text-slate-600">
              The paper proposes the Transformer, a novel network architecture
              based solely on attention mechanisms, dispensing with recurrence and
              convolutions entirely. Experiments on two machine translation tasks
              show these models to be superior in quality while being more
              parallelizable and requiring significantly less time to train. The
              approach achieves 28.4 BLEU on WMT 2014 English-to-German
              translation, improving over existing best results.
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-5 ring-1 ring-slate-100">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-700">
                <span>✓</span> KEY STRENGTHS
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Revolutionary approach to sequence modeling without RNNs.</li>
                <li>Significantly faster training via better parallelization.</li>
                <li>State-of-the-art results on translation benchmarks.</li>
              </ul>
            </div>

            <div className="rounded-3xl bg-white p-5 ring-1 ring-slate-100">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-rose-700">
                <span>▲</span> AREAS FOR IMPROVEMENT
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Quadratic complexity relative to sequence length.</li>
                <li>Potential issues with very long-range dependencies.</li>
                <li>Heavily reliant on massive hardware for optimal scaling.</li>
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <div className="text-xs font-bold tracking-wider text-slate-500">
              AGGREGATE METRICS
            </div>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { k: "NOVELTY", v: "9.5/10" },
                { k: "CLARITY", v: "8.8/10" },
                { k: "METHOD", v: "9.2/10" },
                { k: "IMPACT", v: "10/10" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="rounded-3xl bg-slate-50 p-5 text-center ring-1 ring-slate-100"
                >
                  <div className="text-[11px] font-bold tracking-wider text-slate-500">
                    {m.k}
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-sky-700">
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

