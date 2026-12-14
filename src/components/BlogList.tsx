"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Calendar, Search } from "lucide-react";
import { posts } from "@/content/blog";

export function BlogList() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("All");
  const tags = ["All", ...Array.from(new Set(posts.flatMap((p) => p.tags))).sort()];
  const query = q.trim().toLowerCase();
  const visible = posts.filter(
    (p) =>
      (tag === "All" || p.tags.includes(tag)) &&
      (!query || `${p.title} ${p.description}`.toLowerCase().includes(query)),
  );

  return (
    <>
      <label className="flex items-center gap-2.5 rounded-lg bg-muted/70 px-3">
        <Search size={15} className="text-muted-foreground" />
        <span className="sr-only">Search posts</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search posts"
          className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </label>
      {tags.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={t === tag}
              onClick={() => setTag(t)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs ${
                t === tag ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {posts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed bg-background/60 p-10 text-center">
          <p className="font-semibold">No posts yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            I&apos;m writing up a few debugging stories and experiments. Check back soon.
          </p>
        </div>
      ) : (
        <ul className="mt-8 flex flex-col">
          {visible.map((p) => (
            <li key={p.slug} className="flex items-center gap-6 py-5">
              <div className="flex-1">
                <h2 className="text-[17px] font-semibold">{p.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar size={12} />
                  {new Date(p.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </p>
              </div>
              <Link href={`/blog/${p.slug}`} className="flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                Read more <ArrowRight size={14} />
              </Link>
            </li>
          ))}
          {visible.length === 0 && <li className="py-10 text-center text-sm text-muted-foreground">No posts match.</li>}
        </ul>
      )}
    </>
  );
}
