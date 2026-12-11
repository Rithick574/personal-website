import type { Metadata } from "next";
import { alsoAtWork, caseStudies } from "@/content/case-studies";
import { alsoBuilt, projects } from "@/content/projects";
import { site } from "@/content/site";
import { CaseStudyCard, ProjectCard } from "@/components/cards";
import { PageIntro, SubHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies from NuvemRx and personal projects, kept separate on purpose.",
};

function AlsoLine({ label, items }: { label: string; items: string[] }) {
  return (
    <p className="mt-2 text-[15px] leading-[1.7] text-ink-3">
      <span className="font-mono text-[13px] text-muted">{label}</span> {items.join(" · ")}
    </p>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageIntro eyebrow="// work" title="Case studies and projects" className="pb-14">
        Professional work from {site.company} first, then things I&apos;ve built on my own — kept
        separate on purpose. Case studies describe the engineering, not the confidential details.
      </PageIntro>

      <section aria-label={`At ${site.company}`} className="flex flex-col gap-4 pb-16">
        <SubHeading title={`At ${site.company}`} note="problem → approach → stack" />
        {caseStudies.map((cs) => (
          <CaseStudyCard key={cs.id} cs={cs} />
        ))}
        <AlsoLine label="also:" items={alsoAtWork} />
      </section>

      <section aria-label="Personal projects" className="flex flex-col gap-4 border-t border-line pt-16 pb-[72px]">
        <SubHeading title="Personal projects" note="built outside work · code on GitHub" />
        <div className="flex flex-wrap gap-4">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <AlsoLine label="also built:" items={alsoBuilt} />
      </section>
    </>
  );
}
