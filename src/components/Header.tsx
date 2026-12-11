"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, resumeHref } from "@/content/site";
import { cx } from "./ui";

export function Header() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-5">
      <Link href="/" className="py-3 font-mono text-[15px] no-underline">
        rithick@kerala:<span className="text-accent">~</span>$
      </Link>
      <nav aria-label="Main" className="-mx-3 flex flex-wrap items-center gap-0.5 font-mono text-sm sm:mx-0">
        {nav.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cx("p-3 no-underline", active && "text-accent")}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href={resumeHref}
          className="ml-2 rounded-lg border border-line-strong px-3.5 py-[11px] no-underline hover:border-accent"
        >
          resume.pdf
        </Link>
      </nav>
    </header>
  );
}
