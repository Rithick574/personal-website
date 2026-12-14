"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/** Look-alike spellings for each letter, so the name flickers through odd versions of itself. */
const VARIANTS: Record<string, string> = {
  R: "ЯℝŔŘ®", i: "1!ıíî|", t: "7†ŧť+", h: "#ħĥ4", c: "(¢ćçĉ", k: "κķƙk<",
  P: "₱ÞƤ¶", a: "4@åäá", r: "ŕřɍ®", n: "ñηńň", g: "9ğĝģ", e: "3€ëéê", " ": "_·.",
};
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&@*$?";

const pick = (s: string) => s[Math.floor(Math.random() * s.length)];
const variant = (ch: string) => (VARIANTS[ch] && Math.random() < 0.7 ? pick(VARIANTS[ch]) : pick(GLYPHS));

/**
 * Text that scrambles through look-alike spellings before settling.
 * Shows `short` normally and `full` while hovered or focused.
 */
export function NameScramble({ short, full, className }: { short: string; full: string; className?: string }) {
  const [text, setText] = useState(short);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = (target: string) => {
    if (timer.current) clearInterval(timer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(target);
      return;
    }
    let revealed = 0;
    timer.current = setInterval(() => {
      revealed += 0.45;
      const done = Math.floor(revealed);
      setText(Array.from(target, (ch, i) => (i < done ? ch : variant(ch))).join(""));
      if (done >= target.length && timer.current) {
        clearInterval(timer.current);
        timer.current = null;
      }
    }, 38);
  };

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  return (
    <Link
      href="/"
      aria-label={`${full}, home`}
      onMouseEnter={() => run(full)}
      onMouseLeave={() => run(short)}
      onFocus={() => run(full)}
      onBlur={() => run(short)}
      onClick={() => run(full)}
      className={className}
    >
      <span aria-hidden="true" className="whitespace-nowrap">
        {text}
      </span>
    </Link>
  );
}
