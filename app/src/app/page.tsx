import { UploadForm } from "@/components/UploadForm";

export default function Home() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-3xl bg-white/95 p-7 shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
          Upload Paper
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Get detailed AI feedback on your research paper (free!).
        </p>

        <div className="mt-6 grid gap-4">
          <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-100">
            <div className="text-xs font-bold tracking-wider text-slate-500">
              How it works
            </div>
            <div className="mt-3 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-100">
                <div className="text-xs font-bold text-sky-700">1</div>
                <div className="mt-1 font-semibold">Upload &amp; Submit</div>
                <div className="mt-1 text-xs text-slate-500">
                  Upload your PDF and enter your email address.
                </div>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-100">
                <div className="text-xs font-bold text-sky-700">2</div>
                <div className="mt-1 font-semibold">Get Notified</div>
                <div className="mt-1 text-xs text-slate-500">
                  Receive an email when your review is ready.
                </div>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-100">
                <div className="text-xs font-bold text-sky-700">3</div>
                <div className="mt-1 font-semibold">View Review</div>
                <div className="mt-1 text-xs text-slate-500">
                  Come back to see the AI review and suggestions.
                </div>
              </div>
            </div>
          </div>

          <UploadForm />
        </div>
      </section>

      <aside className="space-y-6">
        <div className="rounded-3xl bg-white/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
          <div className="text-xs font-bold tracking-wider text-slate-500">
            Quick links
          </div>
          <div className="mt-4 grid gap-3">
            <a
              href="/dashboard"
              className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-100 hover:bg-slate-100"
            >
              Open Dashboard
            </a>
            <a
              href="/review"
              className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-100 hover:bg-slate-100"
            >
              View Review by Token
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
