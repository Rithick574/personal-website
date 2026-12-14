"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Pause, Play, RotateCcw } from "lucide-react";

type Who = "me" | "claude" | "tool" | "ok" | "fail";
type Line = { who: Who; text: string; decision?: boolean };

/**
 * Condensed from the real session that built this site's /ask page (commit f095934).
 * Keep it factual: every line here happened.
 */
const STAGES: { label: string; lines: Line[] }[] = [
  {
    label: "Spec",
    lines: [
      { who: "me", text: "Add an Ask page: visitors ask about me and an AI answers. Use open LLMs via OpenRouter." },
      { who: "claude", text: "Before I start: should answers stream? Which models? Any abuse limits?" },
      { who: "me", text: "Stream it. Free models with automatic fallback. Cap requests per IP.", decision: true },
      { who: "claude", text: "Spec: POST /api/ask · streamed replies · answers only from site content · 8 requests/min per IP." },
    ],
  },
  {
    label: "Plan",
    lines: [
      { who: "claude", text: "Plan: route handler that streams from OpenRouter → server-only profile built from src/content → chat UI → guards (origin check, rate limit, input caps)." },
      { who: "claude", text: "Heads up: a server route can't ship with output: \"export\". Drop the static export and keep pages prerendered?" },
      { who: "me", text: "Approved. Host on Vercel; every page stays static.", decision: true },
    ],
  },
  {
    label: "Implementation",
    lines: [
      { who: "tool", text: "Edit  next.config.ts — remove static export" },
      { who: "tool", text: "Write src/lib/ask-context.ts — server-only profile + system prompt" },
      { who: "tool", text: "Write src/app/api/ask/route.ts — SSE → text stream, model fallback" },
      { who: "tool", text: "Write src/components/AskAgent.tsx — chat UI" },
      { who: "me", text: "The chat looks off-brand. Reuse the site's cards, inputs and type.", decision: true },
      { who: "claude", text: "Restyled to match the other pages." },
    ],
  },
  {
    label: "Tests",
    lines: [
      { who: "tool", text: "$ npm run lint && npx tsc --noEmit" },
      { who: "ok", text: "Lint and types clean" },
      { who: "tool", text: "$ node mock-openrouter.mjs   # local stand-in for OpenRouter" },
      { who: "fail", text: "Every request fails: Cannot convert argument to a ByteString" },
      { who: "claude", text: "Root cause: an em dash in the X-Title header. Header values must be ASCII. Fixed." },
      { who: "ok", text: "Streams — first byte in 0.14s" },
      { who: "ok", text: "Cross-origin → 403 · bad body → 400 · 9th request/min → 429 · no key → 503" },
    ],
  },
  {
    label: "PR",
    lines: [
      { who: "tool", text: "$ npm run build" },
      { who: "ok", text: "Build passes: /api/ask dynamic, every page prerendered" },
      { who: "me", text: "Reviewed the diff. Ship it.", decision: true },
      { who: "tool", text: '$ git commit -m "Add AI assistant page (/ask) with OpenRouter integration"' },
      { who: "ok", text: "f095934 · ready for review" },
    ],
  },
];

const LINES = STAGES.flatMap((s, stage) => s.lines.map((l) => ({ ...l, stage })));
const STARTS = STAGES.map((_, i) => LINES.findIndex((l) => l.stage === i));
const TOTAL = LINES.length;
const delayFor = (l: Line) => (l.who === "me" ? 1900 : l.who === "tool" ? 900 : 1300);

function Marker({ who }: { who: Who }) {
  if (who === "me")
    return (
      <span className="mt-px shrink-0 rounded bg-foreground px-1.5 py-px font-sans text-[10px] leading-4 font-semibold text-background uppercase">
        me
      </span>
    );
  const map = { claude: ["●", "text-[#D97757]"], tool: ["›", "text-muted-foreground"], ok: ["✓", "text-emerald-600 dark:text-emerald-400"], fail: ["✗", "text-red-600 dark:text-red-400"] } as const;
  const [ch, cls] = map[who];
  return <span aria-hidden="true" className={`w-[22px] shrink-0 text-center ${cls}`}>{ch}</span>;
}

export function ShipReplay() {
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLOListElement>(null);

  const done = shown >= TOTAL;
  const running = playing && !done;
  const stage = shown === 0 ? -1 : LINES[shown - 1].stage;

  // Start when the section scrolls into view; reduced motion shows the whole transcript at once.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setShown(TOTAL);
        else setPlaying(true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const next = LINES[shown];
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 400 : delayFor(next));
    return () => clearTimeout(t);
  }, [running, shown]);

  // Keep the newest line in view inside the window (never scrolls the page).
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [shown]);

  const jump = (i: number) => {
    setShown(STARTS[i] + 1);
    setPlaying(true);
  };
  const toggle = () => {
    if (done) {
      setShown(0);
      setPlaying(true);
    } else setPlaying((p) => !p);
  };

  return (
    <div ref={root}>
      {/* stages */}
      <ol aria-label="Workflow stages" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm">
        {STAGES.map((s, i) => {
          const state = i < stage || (done && i === stage) ? "done" : i === stage ? "now" : "todo";
          return (
            <li key={s.label} className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => jump(i)}
                aria-current={state === "now" ? "step" : undefined}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-medium transition-colors ${
                  state === "now"
                    ? "border-foreground bg-foreground text-background"
                    : state === "done"
                      ? "bg-background text-foreground hover:bg-muted"
                      : "bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {state === "done" && <Check size={13} className="text-emerald-600 dark:text-emerald-400" />}
                {s.label}
              </button>
              {i < STAGES.length - 1 && <span aria-hidden="true" className="text-muted-foreground">→</span>}
            </li>
          );
        })}
      </ol>

      {/* window */}
      <div className="overflow-hidden rounded-2xl border bg-background">
        <div className="flex items-center gap-3 border-b px-4 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-muted-foreground/25" />
            <span className="size-2.5 rounded-full bg-muted-foreground/25" />
            <span className="size-2.5 rounded-full bg-muted-foreground/25" />
          </span>
          <span className="flex-1 truncate font-mono text-xs text-muted-foreground">claude · ~/personal-website</span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${
              running ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" : "bg-muted text-muted-foreground"
            }`}
          >
            <span className={`size-1.5 rounded-full ${running ? "animate-pulse bg-emerald-500" : "bg-muted-foreground/50"}`} />
            {running ? "Replaying" : done ? "Shipped" : shown === 0 ? "Ready" : "Paused"}
          </span>
        </div>

        <ol ref={log} aria-label="Session replay" className="h-80 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:h-[22rem]">
          {LINES.slice(0, shown).map((l, i) => (
            <li
              key={i}
              className={`flex items-start gap-2.5 py-1 motion-safe:animate-line-in ${
                l.who === "me" ? "text-foreground" : l.who === "fail" ? "text-red-600 dark:text-red-400" : "text-muted-foreground"
              } ${STARTS.includes(i) && i > 0 ? "mt-3 border-t border-dashed pt-4" : ""}`}
            >
              <Marker who={l.who} />
              <span className="min-w-0 flex-1 break-words">
                {l.text}
                {l.decision && (
                  <span className="ml-2 inline-flex translate-y-[-1px] items-center rounded-full bg-amber-100 px-1.5 py-px font-sans text-[10px] font-semibold text-amber-800 uppercase dark:bg-amber-950/70 dark:text-amber-300">
                    decision
                  </span>
                )}
              </span>
            </li>
          ))}
          {running && (
            <li aria-hidden="true" className="flex items-center gap-2.5 py-1 text-muted-foreground">
              <span className="w-[22px] text-center">
                <span className="inline-block h-3.5 w-1.5 animate-pulse bg-muted-foreground/60" />
              </span>
            </li>
          )}
        </ol>

        <div className="flex items-center gap-3 border-t px-4 py-2.5 text-xs text-muted-foreground">
          <span className="flex-1 truncate">
            Ticket: <span className="font-medium text-foreground">Add an AI assistant page</span>
          </span>
          <span className="hidden font-mono sm:inline">
            {Math.min(shown, TOTAL)}/{TOTAL}
          </span>
          <button
            type="button"
            onClick={toggle}
            aria-label={done ? "Replay" : running ? "Pause replay" : "Play replay"}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium text-foreground hover:bg-muted"
          >
            {done ? <RotateCcw size={13} /> : running ? <Pause size={13} /> : <Play size={13} />}
            {done ? "Replay" : running ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </div>
  );
}
