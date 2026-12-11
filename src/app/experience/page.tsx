import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { education, learning, nuvemrx } from "@/content/experience";
import { site } from "@/content/site";
import { PageIntro, Placeholder, cx } from "@/components/ui";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where I've worked, what I've worked on, and how I got here.",
};

/** Text, or a muted [PLACEHOLDER] when the value isn't known yet. */
const orPh = (value: string | null, placeholder: string) =>
  value ?? <Placeholder>{placeholder}</Placeholder>;

function TimelineItem({
  when,
  current = false,
  last = false,
  children,
}: {
  when: ReactNode;
  current?: boolean;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="flex flex-wrap gap-x-8">
      <p className="mt-1.5 mb-4 shrink-0 basis-[180px] font-mono text-sm text-muted">{when}</p>
      <div className="flex min-w-0 flex-[1_1_600px] gap-5 sm:gap-7">
        <div aria-hidden="true" className="flex shrink-0 basis-3 flex-col items-center pt-2.5">
          <span
            className={cx(
              "size-3 rounded-full",
              current ? "bg-accent" : "border-2 border-muted",
            )}
          />
          {!last && <span className="mt-2 w-px flex-1 bg-line-strong" />}
        </div>
        <div className={cx("flex min-w-0 flex-auto flex-col", !last && "pb-14")}>{children}</div>
      </div>
    </li>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageIntro eyebrow="// experience" title="Experience" className="pb-12">
        Where I&apos;ve worked, what I&apos;ve worked on, and how I got here.
      </PageIntro>

      <section aria-label="Timeline" className="pb-16">
        <ol>
          <TimelineItem current when={<>{orPh(nuvemrx.start, "[START]")} — now</>}>
            <div className="flex flex-col gap-[18px]">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-[30px] font-bold tracking-[-0.02em]">{nuvemrx.company}</h2>
                <p className="font-mono text-sm text-ink-3">
                  {orPh(nuvemrx.title, "[JOB TITLE]")} · {nuvemrx.product}
                </p>
              </div>
              <p className="max-w-[720px] text-[17px] leading-[1.65] text-ink-2">{nuvemrx.summary}</p>
              <div className="flex flex-wrap gap-4">
                {nuvemrx.groups.map((g) => (
                  <div
                    key={g.title}
                    className="flex min-w-0 flex-[1_1_260px] flex-col gap-3 rounded-xl border border-line bg-surface p-[22px]"
                  >
                    <h3 className="font-mono text-[13px] font-medium tracking-[0.06em] text-accent uppercase">
                      {g.title}
                    </h3>
                    <ul className="flex list-disc flex-col gap-2 pl-[18px] text-[15px] leading-normal marker:text-muted">
                      {g.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link href="/work" className="self-start py-2.5 font-mono text-sm">
                read the case studies →
              </Link>
            </div>
          </TimelineItem>

          <TimelineItem
            when={
              <>
                {orPh(learning.from, "[YEAR]")} — {orPh(learning.to, "[YEAR]")}
              </>
            }
          >
            <div className="flex flex-col gap-3">
              <h2 className="text-[26px] font-bold tracking-[-0.02em]">{learning.title}</h2>
              <p className="max-w-[720px] text-[17px] leading-[1.65] text-ink-2">{learning.summary}</p>
              <Link href="/work" className="self-start py-2.5 font-mono text-sm">
                see the projects →
              </Link>
            </div>
          </TimelineItem>

          <TimelineItem last when={orPh(education.year, "[YEAR]")}>
            <div className="flex flex-col gap-2">
              <h2 className="text-[26px] font-bold tracking-[-0.02em]">Education</h2>
              <p className="text-[17px] leading-[1.65] text-ink-2">
                {orPh(education.degree, "[DEGREE] in [Computer Science / IT]")}
              </p>
              <p className="text-[15px] text-muted">
                {education.institution ?? "[INSTITUTION]"}, {education.place ?? "[PLACE]"}
              </p>
            </div>
          </TimelineItem>
        </ol>
      </section>

      <section
        id="resume"
        aria-labelledby="resume-title"
        className="mb-16 flex scroll-mt-6 flex-wrap items-center justify-between gap-5 rounded-[14px] border border-line bg-surface p-6 sm:p-8"
      >
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-1.5">
          <h2 id="resume-title" className="text-[22px] font-semibold">
            Want the one-page version?
          </h2>
          <p className="text-base text-ink-3">Same story, formatted for recruiters.</p>
        </div>
        {site.resumeUrl ? (
          <a
            href={site.resumeUrl}
            download
            className="inline-flex min-h-12 items-center rounded-lg bg-accent px-[22px] font-semibold text-bg no-underline hover:bg-[#5ce6aa] hover:text-bg"
          >
            Download resume (PDF)
          </a>
        ) : (
          <span className="inline-flex min-h-12 items-center rounded-lg border border-dashed border-line-strong px-[22px] font-mono text-sm text-muted">
            [RESUME PDF — coming soon]
          </span>
        )}
      </section>
    </>
  );
}
