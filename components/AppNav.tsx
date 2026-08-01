"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/analyzer", label: "Analyzer" },
  { href: "/templates", label: "Programs" },
  { href: "/analytics", label: "Analytics" },
  { href: "/admin", label: "Admin" }
];

function LitMark() {
  return (
    <span className="flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-[3px] rounded-xl border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-white/20 group-hover:bg-white/10">
      <span className="flex gap-[3px]">
        <span className="h-[5px] w-[5px] rounded-[1px] bg-lit-orange transition-transform duration-300 group-hover:-translate-y-0.5" />
        <span className="h-[5px] w-[5px] rounded-[1px] bg-lit-pink transition-transform delay-75 duration-300 group-hover:-translate-y-0.5" />
        <span className="h-[5px] w-[5px] rounded-[1px] bg-lit-blue transition-transform delay-150 duration-300 group-hover:-translate-y-0.5" />
      </span>
      <span className="text-[9px] font-black leading-none tracking-tighter text-white">LIT</span>
    </span>
  );
}

export function AppNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="group flex items-center gap-3">
          <LitMark />
          <div className="leading-none">
            <span className="flex items-baseline gap-2">
              <span className="bg-gradient-to-r from-lit-orange via-lit-pink to-lit-blue bg-clip-text text-2xl font-black uppercase tracking-wide text-transparent">
                GTM
              </span>
              <span className="font-serif text-2xl italic tracking-wide text-white">Engine</span>
            </span>
            <span className="mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
              by LIT School
            </span>
          </div>
        </Link>
        <nav className="flex items-center gap-1">
          {LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200",
                  active ? "bg-white/10 text-white" : "text-white/45 hover:bg-white/5 hover:text-white/90"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-[11px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-lit-pink" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
