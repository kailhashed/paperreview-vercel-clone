import type { ReactNode } from "react";
import { TopNav } from "@/components/TopNav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-[#1d4ed8] via-[#2b7bbb] to-[#22c1d6]">
      <TopNav />
      <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-8">{children}</div>
      <footer className="pb-8 pt-10 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Agentic AI Paper Reviewer. Built for research
        excellence.
      </footer>
    </div>
  );
}

