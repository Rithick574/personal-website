"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, Sparkles, Square } from "lucide-react";
import { site } from "@/content/site";
import { Label } from "./ui";

type Msg = { role: "user" | "assistant"; content: string; error?: boolean };

const GREETING = `Hi! I'm ${site.shortName}'s AI assistant. I know his experience, the projects he's built, his stack and how he works.

Ask me about a specific project, his backend and database work, what he does at NuvemRx, or whether he'd be a fit for your team.`;

const SUGGESTIONS = [
  "What does Rithick do at NuvemRx?",
  "Tell me about LearnWise",
  "How deep is his PostgreSQL experience?",
  "What AI projects has he built?",
  "What's his strongest stack?",
  "How can I get in touch?",
];

const ERRORS: Record<string, string> = {
  not_configured: `The assistant isn't switched on yet. Meanwhile you can reach ${site.shortName} ${site.email ? `at ${site.email}` : "on LinkedIn"}.`,
  rate_limited: "That's a lot of questions at once. Give it a minute and try again.",
  busy: "The models are busy right now. Try again in a few seconds.",
};

/* ---------- tiny, safe markdown: paragraphs, "- " lists, **bold**, `code`, [links](https://…) ---------- */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\((?:https?:\/\/|\/|mailto:)[^\s)]+\))/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = /^https?:/.test(link[2]);
      return (
        <a key={i} href={link[2]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-medium text-foreground underline underline-offset-4">
          {link[1]}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function Markdown({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, b) => {
        const lines = block.split("\n").filter(Boolean);
        const isList = lines.length > 0 && lines.every((l) => /^\s*([-*•]|\d+\.)\s+/.test(l));
        if (isList) {
          return (
            <ul key={b} className="my-2 flex flex-col gap-2">
              {lines.map((l, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 bg-muted-foreground/60" />
                  <span>{inline(l.replace(/^\s*([-*•]|\d+\.)\s+/, ""))}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={b} className="my-2 first:mt-0 last:mb-0">
            {lines.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {inline(l.replace(/^#+\s*/, ""))}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}

function AssistantAvatar({ size = "size-8" }: { size?: string }) {
  return site.avatar ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={site.avatar.src} alt="" className={`${size} shrink-0 rounded-full border object-cover`} />
  ) : (
    <span className={`${size} flex shrink-0 items-center justify-center rounded-full border bg-muted`}>
      <Sparkles size={14} />
    </span>
  );
}

function Typing() {
  return (
    <span className="inline-flex items-center gap-1 py-1.5" aria-label="Thinking">
      {[0, 150, 300].map((d) => (
        <span key={d} className="size-1.5 animate-pulse rounded-full bg-muted-foreground/70" style={{ animationDelay: `${d}ms` }} />
      ))}
    </span>
  );
}

export function AskAgent() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => () => abort.current?.abort(), []);

  async function ask(question: string) {
    const q = question.trim().slice(0, 500);
    if (!q || busy) return;
    setInput("");
    // Failed attempts stay on screen, but neither they nor their question are sent as history.
    const history = messages.filter((m, i) => !m.error && !messages[i + 1]?.error);
    history.push({ role: "user", content: q });
    setMessages((ms) => [...ms, { role: "user", content: q }, { role: "assistant", content: "" }]);
    setBusy(true);
    const ctrl = new AbortController();
    abort.current = ctrl;

    const write = (content: string, error = false) =>
      setMessages((ms) => [...ms.slice(0, -1), { role: "assistant", content, error }]);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const { error } = (await res.json().catch(() => ({}))) as { error?: string };
        write(ERRORS[error ?? ""] ?? "Something went wrong reaching the model. Please try again in a moment.", true);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        write(text);
      }
      if (!text.trim()) write("I didn't get an answer back that time. Mind asking again?", true);
    } catch (err) {
      if ((err as Error).name === "AbortError") {
        setMessages((ms) => {
          const last = ms[ms.length - 1];
          return last?.content ? ms : ms.slice(0, -2);
        });
      } else {
        write("Couldn't reach the agent. Check your connection and try again.", true);
      }
    } finally {
      setBusy(false);
      abort.current = null;
      field.current?.focus();
    }
  }

  const last = messages[messages.length - 1];
  const waiting = busy && last?.role === "assistant" && !last.content;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border bg-background">
      {/* header */}
      <div className="flex items-center gap-3 border-b px-5 py-4">
        <AssistantAvatar size="size-10" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{site.shortName}&apos;s AI assistant</p>
          <p className="text-xs text-muted-foreground">Answers from this portfolio · open LLMs via OpenRouter</p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${
            busy
              ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
          }`}
        >
          <span className={`size-1.5 rounded-full ${busy ? "animate-pulse bg-amber-500" : "bg-emerald-500"}`} />
          {busy ? "Typing" : "Online"}
        </span>
      </div>

      {/* conversation */}
      <div ref={scroller} aria-live="polite" className="flex h-[min(56vh,460px)] flex-col gap-5 overflow-y-auto px-5 py-5 text-[15px] leading-relaxed">
        <div className="flex gap-3">
          <AssistantAvatar />
          <div className="min-w-0 flex-1 pt-1 text-muted-foreground">
            <Markdown text={GREETING} />
          </div>
        </div>
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-md bg-muted px-4 py-2.5 text-sm whitespace-pre-wrap text-foreground">{m.content}</p>
            </div>
          ) : (
            <div key={i} className="flex gap-3">
              <AssistantAvatar />
              <div className={`min-w-0 flex-1 pt-1 ${m.error ? "text-amber-700 dark:text-amber-300" : "text-muted-foreground"}`}>
                {m.content ? <Markdown text={m.content} /> : waiting && i === messages.length - 1 ? <Typing /> : null}
              </div>
            </div>
          ),
        )}
      </div>

      {/* suggestions */}
      <div className="border-t px-5 py-4">
        <Label className="mb-3">Try asking</Label>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              disabled={busy}
              onClick={() => ask(s)}
              className="shrink-0 cursor-pointer rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-[0_1px_0_var(--border)] hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* prompt */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2 border-t p-4"
      >
        <label htmlFor="ask-input" className="sr-only">
          Ask a question about {site.shortName}
        </label>
        <input
          id="ask-input"
          ref={field}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          autoComplete="off"
          placeholder={`Ask about ${site.shortName}'s work, stack or projects…`}
          className="min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
        />
        {busy ? (
          <button
            type="button"
            onClick={() => abort.current?.abort()}
            aria-label="Stop"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border bg-background hover:bg-muted"
          >
            <Square size={14} fill="currentColor" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-primary text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp size={17} />
          </button>
        )}
      </form>
    </div>
  );
}
