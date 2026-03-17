import Link from "next/link";
import { NavLink } from "@/components/ui/NavLink";

export function TopNav() {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-white/10 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/dashboard" className="flex items-center gap-2 text-white">
          <div className="grid size-9 place-items-center rounded-xl bg-white/15 shadow-sm ring-1 ring-white/20">
            <span className="text-base font-semibold">✦</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">Agentic AI Reviewer</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-white/90 md:flex">
          <NavLink href="/">Upload Paper</NavLink>
          <NavLink href="/review">View Review</NavLink>
          <NavLink href="/tech">Tech Overview</NavLink>
          <NavLink href="/workflow">Workflow</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/review"
            className="hidden rounded-xl bg-white/15 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20 hover:bg-white/20 md:inline-flex"
          >
            Demo User
          </Link>
        </div>
      </div>
    </div>
  );
}

