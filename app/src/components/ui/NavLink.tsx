"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children }: { href: string; children: string }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={[
        "relative py-1 text-white/90 hover:text-white",
        active ? "font-semibold text-white" : "",
      ].join(" ")}
    >
      {children}
      <span
        className={[
          "absolute -bottom-3 left-0 h-0.5 w-full rounded-full transition-opacity",
          active ? "bg-white/90 opacity-100" : "opacity-0",
        ].join(" ")}
      />
    </Link>
  );
}

