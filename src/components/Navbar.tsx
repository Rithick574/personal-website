"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Moon, Search, Sun } from "lucide-react";
import { moreNav, nav, site } from "@/content/site";
import { openPalette } from "./CommandPalette";
import { NameScramble } from "./NameScramble";
import { toggleTheme } from "./theme";

export function Navbar() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 px-6">
        <NameScramble short={site.shortName} full={site.name} className="font-mono text-lg font-bold tracking-tight" />
        <nav aria-label="Main" className="flex items-center gap-1 text-sm sm:gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`hidden rounded-md px-2 py-1.5 sm:block ${
                isActive(item.href) ? "font-semibold text-foreground" : "text-foreground/80 hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`flex cursor-pointer items-center gap-1 rounded-md px-2 py-1.5 ${
                moreNav.some((m) => isActive(m.href)) ? "font-semibold" : "text-foreground/80 hover:text-foreground"
              }`}
            >
              More
              <ChevronDown size={14} className={`transition-transform ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-56 rounded-xl border bg-background p-1.5 shadow-lg shadow-black/10"
              >
                {[...nav.filter((n) => n.href !== "/").map((n) => ({ ...n, mobileOnly: true, description: "" })), ...moreNav.map((m) => ({ ...m, mobileOnly: false }))].map(
                  (m) => (
                    <Link
                      key={m.href}
                      href={m.href}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className={`flex flex-col rounded-lg px-3 py-2 hover:bg-muted ${m.mobileOnly ? "sm:hidden" : ""}`}
                    >
                      <span className="text-sm font-medium">{m.label}</span>
                      {m.description && <span className="text-xs text-muted-foreground">{m.description}</span>}
                    </Link>
                  ),
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={openPalette}
            aria-label="Search (⌘K)"
            className="ml-1 flex cursor-pointer items-center gap-2 rounded-full border bg-background py-1 pr-1.5 pl-2.5 text-muted-foreground shadow-[0_1px_0_var(--border)] hover:text-foreground"
          >
            <Search size={15} />
            <span className="hidden items-center gap-1 sm:flex">
              <kbd className="rounded border bg-muted px-1.5 font-mono text-[10px] leading-5">⌘</kbd>
              <kbd className="rounded border bg-muted px-1.5 font-mono text-[10px] leading-5">K</kbd>
            </span>
          </button>
          <span aria-hidden="true" className="mx-2 hidden h-5 w-px bg-border sm:block" />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="cursor-pointer rounded-md p-1.5 text-foreground hover:bg-muted"
          >
            <Sun size={18} className="dark:hidden" />
            <Moon size={18} className="hidden dark:block" />
          </button>
        </nav>
      </div>
    </header>
  );
}
