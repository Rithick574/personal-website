import Link from "next/link";
import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { site } from "@/content/site";
import { caseStudyAnchor, FeaturedCard, SkillBoard } from "@/components/cards";
import { ContactLinks } from "@/components/ContactLinks";
import { TerminalCard } from "@/components/TerminalCard";
import { Eyebrow, PrimaryButton, SecondaryButton, StatusPill } from "@/components/ui";

export default function HomePage() {
  const featured = [
    ...caseStudies
      .filter((cs) => cs.featured)
      .map((cs) => ({
        key: cs.id,
        href: `/work#${caseStudyAnchor(cs.id)}`,
        label: `${site.company} · case study`,
        title: cs.title,
        blurb: cs.featured!.blurb,
        tags: cs.featured!.tags,
      })),
    ...projects
      .filter((p) => p.featured)
      .map((p) => ({
        key: p.slug,
        href: p.repo,
        label: "personal project · repo ↗",
        title: p.featured!.title,
        blurb: p.featured!.blurb,
        tags: p.featured!.tags,
      })),
  ];

  return (
    <>
      <section className="flex flex-wrap items-center gap-14 pt-16 pb-16 sm:pt-[88px] sm:pb-20">
        <div className="flex min-w-0 flex-[1.25_1_520px] flex-col items-start gap-[26px]">
          <StatusPill>currently building at {site.company}</StatusPill>
          <h1 className="text-[40px] leading-[1.06] font-bold tracking-[-0.025em] sm:text-[56px]">
            Full stack developer who enjoys the hard backend problems.
          </h1>
          <p className="max-w-[600px] text-lg leading-[1.6] text-ink-3 sm:text-[19px]">
            I&apos;m Rithick. For the past {site.experience} I&apos;ve built production web apps with
            JavaScript, React, Node.js and PostgreSQL. At {site.company} I work on the {site.product}{" "}
            platform — processing large files, tuning queries, keeping data clean and chasing down
            production issues.
          </p>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton href="/work">See my work</PrimaryButton>
            <SecondaryButton href={site.links.github}>GitHub ↗</SecondaryButton>
          </div>
        </div>
        <TerminalCard />
      </section>

      <section aria-labelledby="selected-work" className="border-t border-line py-16 sm:py-[72px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow className="mb-2.5">{"// featured"}</Eyebrow>
            <h2 id="selected-work" className="text-[30px] font-bold tracking-[-0.02em] sm:text-4xl">
              Selected work
            </h2>
          </div>
          <Link href="/work" className="py-3 font-mono text-sm">
            all work →
          </Link>
        </div>
        <div className="flex flex-wrap gap-4">
          {featured.map(({ key, ...card }) => (
            <FeaturedCard key={key} {...card} />
          ))}
        </div>
      </section>

      <section aria-labelledby="skills" className="border-t border-line py-16 sm:py-[72px]">
        <Eyebrow className="mb-2.5">{"// status board"}</Eyebrow>
        <h2 id="skills" className="mb-2.5 text-[30px] font-bold tracking-[-0.02em] sm:text-4xl">
          What I work with
        </h2>
        <p className="mb-8 max-w-[640px] text-[17px] text-ink-3">
          Grouped by how I&apos;ve actually used it — not everything here is at the same depth.
        </p>
        <SkillBoard groups={skillGroups} />
      </section>

      <section id="contact" aria-labelledby="contact-title" className="flex flex-col gap-6 border-t border-line py-16 sm:py-20">
        <h2 id="contact-title" className="font-mono text-[32px] font-medium tracking-[-0.02em] sm:text-[44px]">
          <span className="text-accent">$</span> ping rithick
        </h2>
        <p className="max-w-[600px] text-lg text-ink-3">
          Happy to talk backend engineering, databases, or anything JavaScript.
        </p>
        <ContactLinks />
      </section>
    </>
  );
}
