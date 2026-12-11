"use client";

import { useState } from "react";
import { notes, topics } from "@/content/notes";
import { cx } from "./ui";

type Filter = (typeof topics)[number];

export function NotesList() {
  const [topic, setTopic] = useState<Filter>("All");
  const visible = notes.filter((n) => topic === "All" || n.topic === topic);

  return (
    <>
      <div
        role="group"
        aria-label="Filter by topic"
        className="flex flex-wrap items-center gap-2 border-b border-line pb-6"
      >
        {topics.map((t) => {
          const on = t === topic;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => setTopic(t)}
              className={cx(
                "min-h-11 cursor-pointer rounded-full border px-4 font-mono text-[13px] transition-colors",
                on
                  ? "border-accent bg-accent text-bg"
                  : "border-line-strong bg-transparent text-ink hover:border-accent hover:text-accent",
              )}
            >
              {t}
            </button>
          );
        })}
        <span aria-live="polite" className="ml-auto font-mono text-[13px] text-muted">
          {visible.length} {visible.length === 1 ? "note" : "notes"}
        </span>
      </div>

      <section aria-label="Notes" className="pb-[72px]">
        {visible.map((n) => (
          <article
            key={n.slug}
            className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-[26px]"
          >
            <div className="flex shrink-0 basis-[180px] flex-col gap-1.5 font-mono text-[13px]">
              <span className="text-muted">{n.date ?? "[DRAFT]"}</span>
              <span className="text-accent">{n.topic}</span>
            </div>
            <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-2">
              <h2 className="text-[22px] leading-[1.3] font-semibold tracking-[-0.01em]">{n.title}</h2>
              <p className="text-base leading-[1.6] text-ink-3">{n.blurb}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
