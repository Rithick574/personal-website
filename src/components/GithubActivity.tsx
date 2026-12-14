"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Label } from "./ui";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type Data = { total: number; weeks: (Day | null)[][]; months: { label: string; col: number }[]; years: string };

// Public, unauthenticated contributions API (github-contributions-api.jogruber.de).
const API = `https://github-contributions-api.jogruber.de/v4/${site.github.username}?y=last`;

function shape(days: Day[], total: number): Data {
  const weeks: (Day | null)[][] = [];
  let week: (Day | null)[] = Array(new Date(days[0].date).getUTCDay()).fill(null);
  for (const d of days) {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  const months: Data["months"] = [];
  weeks.forEach((w, col) => {
    const first = w.find((d) => d && new Date(d.date).getUTCDate() <= 7);
    if (first) {
      const label = new Date(first.date).toLocaleString("en-US", { month: "short", timeZone: "UTC" });
      if (months.at(-1)?.label !== label) months.push({ label, col });
    }
  });
  const y1 = days[0].date.slice(0, 4);
  const y2 = days.at(-1)!.date.slice(2, 4);
  return { total, weeks, months, years: `${y1}–${y2}` };
}

export function GithubActivity() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(API)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: { total: Record<string, number>; contributions: Day[] }) => {
        if (alive && j.contributions?.length) setData(shape(j.contributions, j.total.lastYear ?? 0));
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  if (failed) return null;

  return (
    <section aria-labelledby="gh-activity" className="mt-20">
      <div className="mb-4 flex items-center justify-between">
        <Label>
          <span id="gh-activity">GitHub Activity</span>
        </Label>
        <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground">
          @{site.github.username}
        </a>
      </div>

      <div className="overflow-x-auto pb-1">
        {data ? (
          <div className="inline-grid min-w-full grid-cols-[28px_1fr] gap-x-2 text-[10px] text-muted-foreground">
            <span />
            <div className="relative mb-1.5 h-3">
              {data.months.map((m) => (
                <span key={`${m.label}-${m.col}`} className="absolute" style={{ left: m.col * 13 }}>
                  {m.label}
                </span>
              ))}
            </div>
            <div className="grid grid-rows-7 gap-[3px] leading-[10px]">
              {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <div className="flex gap-[3px]" role="img" aria-label={`${data.total} contributions in the last year`}>
              {data.weeks.map((w, i) => (
                <div key={i} className="grid grid-rows-7 gap-[3px]">
                  {w.map((d, j) =>
                    d ? (
                      <span
                        key={j}
                        title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                        className="size-2.5 rounded-[2px]"
                        style={{ background: `var(--heat-${d.level})` }}
                      />
                    ) : (
                      <span key={j} className="size-2.5" />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-[112px] animate-pulse rounded-md bg-muted/60" />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-[11px] tracking-wide text-muted-foreground uppercase">
        <span>
          {data ? (
            <>
              <span className="font-semibold text-foreground">{data.total.toLocaleString()}</span> contributions · {data.years}
            </>
          ) : (
            "Loading…"
          )}
        </span>
        <span className="flex items-center gap-1">
          Less
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="size-2.5 rounded-[2px]" style={{ background: `var(--heat-${l})` }} />
          ))}
          More
        </span>
      </div>
    </section>
  );
}
