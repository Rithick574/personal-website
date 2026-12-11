import Link from "next/link";
import type { CaseStudy, Para } from "@/content/case-studies";
import type { Project } from "@/content/projects";
import type { SkillGroup } from "@/content/skills";
import { ChipRow, Chip, cx, Placeholder } from "./ui";

export const caseStudyAnchor = (id: string) => id.toLowerCase();

function Paragraph({ para }: { para: Para }) {
  return (
    <p className="text-base leading-[1.6]">
      {para.text}
      {para.todo && (
        <>
          {" "}
          <Placeholder>{para.todo}</Placeholder>
        </>
      )}
    </p>
  );
}

/** Work page: header row → PROBLEM / APPROACH columns → tech chips. */
export function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  return (
    <article
      id={caseStudyAnchor(cs.id)}
      aria-labelledby={`${caseStudyAnchor(cs.id)}-title`}
      className="scroll-mt-6 overflow-hidden rounded-[14px] border border-line bg-surface"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 border-b border-line px-5 py-5 sm:px-7">
        <span className="font-mono text-sm text-accent">{cs.id}</span>
        <h3 id={`${caseStudyAnchor(cs.id)}-title`} className="flex-[1_1_360px] text-[22px] font-semibold tracking-[-0.01em]">
          {cs.title}
        </h3>
      </div>
      <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
        {[
          { label: "PROBLEM", para: cs.problem },
          { label: cs.approachLabel ?? "APPROACH", para: cs.approach },
        ].map((col) => (
          <div key={col.label} className="flex min-w-0 flex-col gap-2 px-5 py-[22px] sm:px-7">
            <p className="font-mono text-xs tracking-[0.06em] text-muted">{col.label}</p>
            <Paragraph para={col.para} />
          </div>
        ))}
      </div>
      <ChipRow items={cs.stack} className="border-t border-line px-5 pt-4 pb-[22px] sm:px-7" />
    </article>
  );
}

/** Home "Selected work" card — the whole card is a link. */
export function FeaturedCard({
  href,
  label,
  title,
  blurb,
  tags,
}: {
  href: string;
  label: string;
  title: string;
  blurb: string;
  tags: string[];
}) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 flex-[1_1_320px] flex-col gap-3.5 rounded-xl border border-line bg-surface p-[26px] no-underline hover:border-line-strong hover:text-ink"
    >
      <span className="font-mono text-xs text-muted">{label}</span>
      <span className="text-[21px] leading-[1.3] font-semibold tracking-[-0.01em] transition-colors group-hover:text-accent">
        {title}
      </span>
      <span className="text-[15px] leading-[1.6] text-ink-3">{blurb}</span>
      <span className="mt-auto flex flex-wrap gap-1.5 font-mono text-xs text-ink-3">
        {tags.map((t) => (
          <Chip key={t} size="sm">
            {t}
          </Chip>
        ))}
      </span>
    </Link>
  );
}

/** Work page personal project card. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex min-w-0 flex-[1_1_460px] flex-col gap-3.5 rounded-xl border border-line bg-surface p-[26px]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted">{project.kind}</span>
        <a
          href={project.repo}
          className="py-2.5 font-mono text-[13px]"
          aria-label={`${project.name} repository on GitHub`}
        >
          repo ↗
        </a>
      </div>
      <h3 className="text-[22px] font-semibold">{project.name}</h3>
      <p className="text-[15px] leading-[1.6] text-ink-3">{project.description}</p>
      <ChipRow items={project.stack} size="sm" className="mt-auto" />
    </article>
  );
}

/** Home "What I work with": production / projects solid, exploring dashed. */
export function SkillBoard({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="flex flex-wrap gap-4">
      {groups.map((g) => {
        const exploring = g.variant === "exploring";
        return (
          <div
            key={g.title}
            className={cx(
              "flex min-w-0 flex-[1_1_300px] flex-col gap-4 rounded-xl border p-6",
              exploring ? "border-dashed border-line-strong" : "border-line bg-surface",
            )}
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">{g.title}</h3>
              <span
                className={cx(
                  "font-mono text-xs",
                  g.variant === "production" ? "text-accent" : "text-muted",
                )}
              >
                <span aria-hidden="true">{g.marker}</span> {g.note}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2 font-mono text-[13px]">
              {g.items.map((item) => (
                <li key={item} className="contents">
                  <Chip dashed={exploring}>{item}</Chip>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
