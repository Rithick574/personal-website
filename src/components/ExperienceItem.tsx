"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import type { Experience } from "@/content/experience";
import { TechTiles } from "./ui";

export function CompanyLogo({ exp }: { exp: Experience }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted font-mono text-lg font-bold">
      {exp.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={exp.logo} alt="" className="size-full object-cover" />
      ) : (
        exp.monogram
      )}
    </span>
  );
}

export function WorkingBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
      <span className="size-1.5 rounded-full bg-emerald-500" />
      Working
    </span>
  );
}

export function ExperienceHeader({ exp }: { exp: Experience }) {
  // LinkedIn-style: with a promotion, the company is a group header and each role gets its own row.
  const history = exp.roles && exp.roles.length > 1 ? exp.roles : null;
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-6 gap-y-1">
      <div className="flex flex-col gap-0.5">
        <h3 className="flex flex-wrap items-center gap-2 text-[17px] font-semibold">
          {exp.url ? (
            <a href={exp.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {exp.company}
            </a>
          ) : (
            exp.company
          )}
          {exp.current && <WorkingBadge />}
        </h3>
        {history ? (
          <p className="text-sm text-muted-foreground">{exp.employment}</p>
        ) : (
          <p className="text-muted-foreground">
            {exp.role} <span className="text-sm">· {exp.employment}</span>
          </p>
        )}
        <p className="mt-0.5 flex items-start gap-1.5 text-sm text-muted-foreground">
          <MapPin size={14} className="mt-[3px] shrink-0" aria-label="Location" />
          <span>
            {exp.location} · {exp.workMode}
          </span>
        </p>
        {history && (
          <ol aria-label={`Roles at ${exp.company}`} className="mt-4 flex flex-col">
            {history.map((r, i) => (
              <li key={r.title + r.period} className="relative pb-4 pl-6 last:pb-0">
                {i < history.length - 1 && (
                  <span aria-hidden="true" className="absolute top-4 -bottom-0.5 left-[4.5px] w-px bg-border" />
                )}
                <span
                  aria-hidden="true"
                  className={`absolute top-[5px] left-0 size-2.5 rounded-full ring-4 ring-background ${
                    i === 0 ? "bg-emerald-500" : "bg-muted-foreground/60"
                  }`}
                />
                <p className="flex flex-wrap items-center gap-2 font-medium text-foreground">
                  {r.title}
                  {i === 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      Promoted
                    </span>
                  )}
                </p>
                <p className="text-sm text-muted-foreground">{r.period}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="text-sm text-muted-foreground sm:text-right">
        <span>{exp.period}</span>
      </div>
    </div>
  );
}

export function ExperienceBody({ exp, detailsLink = true }: { exp: Experience; detailsLink?: boolean }) {
  return (
    <div className="flex flex-col gap-5 pt-5 sm:pl-[52px]">
      <div className="flex flex-col gap-3">
        <h4 className="text-sm font-semibold">What I&apos;ve done</h4>
        <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
          {exp.points.map((p) => (
            <li key={p} className="relative pl-4">
              <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-1.5 bg-muted-foreground/60" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-3">
        <h4 className="text-sm font-semibold">Technologies &amp; Tools</h4>
        <TechTiles items={exp.stack} label={`${exp.company} technologies`} />
      </div>
      {detailsLink && (
        <Link href={`/work/${exp.slug}`} className="w-fit text-xs text-muted-foreground hover:text-foreground hover:underline">
          View experience details
        </Link>
      )}
    </div>
  );
}

/** Home page: collapsible card, first one open. */
export function ExperienceAccordion({ exp, defaultOpen = false }: { exp: Experience; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <article className="py-2">
      <div className="flex items-start gap-3">
        <CompanyLogo exp={exp} />
        <ExperienceHeader exp={exp} />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={`${open ? "Collapse" : "Expand"} ${exp.company}`}
          className="mt-1 cursor-pointer rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      {open && <ExperienceBody exp={exp} />}
    </article>
  );
}
