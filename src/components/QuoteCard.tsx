"use client";

import { useEffect, useRef, useState } from "react";
import { quotes } from "@/content/quotes";
import { site } from "@/content/site";

const ROTATE_MS = 8000;
const STORAGE_KEY = "visitor-number";

function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return s[(v - 20) % 10] || s[v] || s[0];
}

type Visitor = { state: "loading" } | { state: "ready"; n: number } | { state: "off" };

/**
 * Counts each browser once (abacus.jasoncameron.dev) and remembers its number,
 * so returning visitors see "their" number without another request.
 * On localhost it only reads the count, so development doesn't inflate it.
 */
function useVisitorNumber(): Visitor {
  const [v, setV] = useState<Visitor>(site.visitorCounter ? { state: "loading" } : { state: "off" });
  useEffect(() => {
    const c = site.visitorCounter;
    if (!c) return;
    let cancelled = false;
    (async () => {
      const done = (next: Visitor) => !cancelled && setV(next);
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (saved > 0) return done({ state: "ready", n: saved });
      const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
      const url = `https://abacus.jasoncameron.dev/${local ? "get" : "hit"}/${c.namespace}/${c.key}`;
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(String(res.status));
        const { value } = (await res.json()) as { value: number };
        if (!local) localStorage.setItem(STORAGE_KEY, String(value));
        done({ state: "ready", n: value });
      } catch {
        // The counter is created by the first real visit, so on localhost show a preview instead of hiding it.
        done(local ? { state: "ready", n: 1 } : { state: "off" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return v;
}

/** Rotating quotes on the left, "You are the Nth visitor" on the right. */
export function QuoteCard() {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(true);
  const hovering = useRef(false);
  const visitor = useVisitorNumber();

  useEffect(() => {
    let swap: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      if (hovering.current || document.hidden) return;
      setShown(false);
      swap = setTimeout(() => {
        setI((n) => (n + 1) % quotes.length);
        setShown(true);
      }, 400);
    }, ROTATE_MS);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, []);

  const q = quotes[i];
  return (
    <section
      aria-label="Quote and visitor count"
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      className="mt-20 grid overflow-hidden rounded-2xl border bg-card md:grid-cols-[1fr_auto]"
    >
      <figure className="flex flex-col p-6 sm:p-8">
        <span aria-hidden="true" className="font-serif text-6xl leading-none font-bold text-muted-foreground/70">
          &ldquo;
        </span>
        <div className={`flex min-h-36 flex-1 flex-col justify-between gap-4 transition-opacity duration-400 ${shown ? "opacity-100" : "opacity-0"}`}>
          <blockquote className="mt-3 text-lg leading-relaxed sm:text-xl">{q.text}</blockquote>
          <figcaption className="text-right text-sm text-muted-foreground sm:text-base">
            — {q.author}
            {q.source && <> · {q.source}</>}
          </figcaption>
        </div>
        <div className="mt-5 flex gap-1.5" aria-label="Choose quote" role="group">
          {quotes.map((_, n) => (
            <button
              key={n}
              type="button"
              aria-pressed={n === i}
              aria-label={`Quote ${n + 1}`}
              onClick={() => {
                setI(n);
                setShown(true);
              }}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${n === i ? "w-5 bg-foreground/70" : "w-1.5 bg-foreground/20 hover:bg-foreground/40"}`}
            />
          ))}
        </div>
      </figure>

      {visitor.state !== "off" && (
        <div className="flex items-center justify-center border-t p-6 text-lg text-muted-foreground md:border-t-0 md:border-l md:px-10">
          {visitor.state === "ready" ? (
            <p>
              You are the <span className="font-bold text-foreground tabular-nums">{visitor.n.toLocaleString("en-US")}</span>
              <sup className="ml-0.5">{ordinal(visitor.n)}</sup> visitor
            </p>
          ) : (
            <p className="animate-pulse">Counting visitors…</p>
          )}
        </div>
      )}
    </section>
  );
}
