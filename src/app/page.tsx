import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, PenLine, Sparkles } from "lucide-react";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { ExperienceAccordion } from "@/components/ExperienceItem";
import { GithubActivity } from "@/components/GithubActivity";
import { Hero } from "@/components/Hero";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { QuoteCard } from "@/components/QuoteCard";
import { PostLink, SourceBadge } from "@/components/PostLink";
import { ShipReplay } from "@/components/ShipReplay";
import { Container, Label, SectionHeading, ShowAll, TechChip } from "@/components/ui";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { featuredProjects } from "@/content/projects";
import { site } from "@/content/site";
import { techStack } from "@/content/stack";
import { getAllPosts } from "@/lib/medium";

export default async function HomePage() {
  const posts = await getAllPosts();
  return (
    <Container className="pb-8">
      <PersonJsonLd />
      <Hero />
      <GithubActivity />

      <section aria-labelledby="experience" className="mt-20">
        <SectionHeading id="experience" title="Experience" />
        <div className="flex flex-col gap-6">
          {experiences.slice(0, 3).map((e, i) => (
            <ExperienceAccordion key={e.slug} exp={e} defaultOpen={i === 0} />
          ))}
        </div>
        <ShowAll href="/work">Show all work experiences</ShowAll>
      </section>

      <section aria-labelledby="workflow" className="mt-20">
        <p className="text-sm text-muted-foreground">Workflow</p>
        <h2 id="workflow" className="mt-1 text-2xl font-bold tracking-tight">
          How I ship features 3× faster
          <span className="block text-muted-foreground">without breaking prod.</span>
        </h2>
        <p className="mt-3 mb-7 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A real replay of how I drive Claude Code through a feature ticket. Spec → plan → implementation → tests → PR — with me in the
          loop on every architectural decision, not babysitting boilerplate.
        </p>
        <ShipReplay />
        <p className="mt-3 flex flex-wrap items-center gap-x-1.5 text-xs text-muted-foreground">
          Condensed from the session that built this site&apos;s Ask page.
          <a
            href={`${site.github.url}/personal-website/commit/f095934`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-medium text-foreground hover:underline"
          >
            See the commit <ArrowUpRight size={12} />
          </a>
        </p>
      </section>

      <section aria-labelledby="certifications" className="mt-20">
        <SectionHeading id="certifications" eyebrow="Credentials" title={`Licenses & certifications (${certifications.length})`} />
        <Certifications items={certifications} />
        <ShowAll href="/certifications">View all licenses &amp; certifications</ShowAll>
      </section>

      <section aria-labelledby="education" className="mt-20">
        <SectionHeading id="education" eyebrow="Background" title="Education" />
        <Education items={education} />
      </section>

      <section aria-labelledby="projects" className="mt-20">
        <SectionHeading id="projects" title="Projects" />
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <ShowAll href="/projects">Show all projects</ShowAll>
      </section>

      <section aria-labelledby="stack" className="mt-20">
        <Label className="mb-5">
          <span id="stack">Tech Stack</span>
        </Label>
        <ul className="flex flex-wrap gap-2">
          {techStack.map((t) => (
            <li key={t}>
              <TechChip name={t} />
            </li>
          ))}
        </ul>
      </section>

      {posts.length > 0 && (
        <section aria-labelledby="blog" className="mt-20">
          <SectionHeading id="blog" title="Blog" />
          <ul className="flex flex-col gap-8">
            {posts.slice(0, 3).map((p) => (
              <li key={p.key} className="flex items-center gap-6">
                <div className="flex-1">
                  <h3 className="flex flex-wrap items-center gap-2 text-[17px] font-semibold">
                    {p.title}
                    <SourceBadge post={p} />
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar size={12} />
                    {new Date(p.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </p>
                </div>
                <PostLink post={p} />
              </li>
            ))}
          </ul>
          <ShowAll href="/blog">Show all blogs</ShowAll>
        </section>
      )}

      <section aria-labelledby="ask" className="mt-20">
        <h2 id="ask" className="text-2xl font-bold tracking-tight">
          Ask me anything
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">Skip the scrolling and ask my AI assistant about my work.</p>
        <Link
          href="/ask"
          className="mt-6 flex items-center gap-3 rounded-2xl border bg-background p-5 text-sm text-muted-foreground hover:bg-muted/50"
        >
          <Sparkles size={16} />
          <span className="flex-1">Projects, stack, experience, fit for your team.</span>
          <span className="flex items-center gap-1.5 font-medium text-foreground">
            Ask now <ArrowRight size={14} />
          </span>
        </Link>
      </section>

      <section aria-labelledby="guestbook" className="mt-20">
        <h2 id="guestbook" className="text-2xl font-bold tracking-tight">
          Guestbook
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">Little notes from people who stopped by.</p>
        <Link
          href="/guestbook"
          className="mt-6 flex items-center gap-3 rounded-2xl border bg-background p-5 text-sm text-muted-foreground hover:bg-muted/50"
        >
          <PenLine size={16} />
          <span className="flex-1">Sign in with Google or GitHub and leave a note.</span>
          <span className="flex items-center gap-1.5 font-medium text-foreground">
            View guestbook <ArrowRight size={14} />
          </span>
        </Link>
      </section>

      <Contact />
      <QuoteCard />
    </Container>
  );
}
