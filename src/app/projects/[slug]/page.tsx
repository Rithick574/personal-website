import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Globe } from "lucide-react";
import { ProjectImage } from "@/components/ProjectCard";
import { BackLink, Container, TechChip } from "@/components/ui";
import { projects } from "@/content/projects";
import { GithubIcon } from "@/lib/icons";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.name ?? "Project", description: p?.summary };
}

const pill = "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm";

export default async function ProjectDetail({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <Container className="pt-10">
      <BackLink href="/projects" label="Back to projects" />
      <p className="mt-6 font-mono text-xs text-muted-foreground">
        {p.kind} · {p.status.label}
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">{p.name}</h1>
      <p className="mt-3 leading-relaxed text-muted-foreground">{p.summary}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {p.live ? (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className={`${pill} hover:bg-muted`}>
            <Globe size={14} /> Visit site
          </a>
        ) : (
          <span className={`${pill} text-muted-foreground opacity-60`}>
            <Globe size={14} /> Visit site
          </span>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noopener noreferrer" className={`${pill} hover:bg-muted`}>
            <GithubIcon size={14} /> GitHub
          </a>
        )}
      </div>

      <ul className="mt-5 flex flex-wrap gap-2">
        {p.stack.map((t) => (
          <li key={t}>
            <TechChip name={t} />
          </li>
        ))}
      </ul>

      <div className="mt-8 h-64 overflow-hidden rounded-2xl border sm:h-80">
        <ProjectImage project={p} />
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
          {p.overview.map((o) => (
            <p key={o}>{o}</p>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Key features</h2>
        <div className="mt-2 flex flex-col">
          {p.features.map((f) => (
            <div key={f.title} className="mt-5">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight">Technology stack</h2>
        <table className="mt-5 w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 pr-4 font-semibold">Area</th>
              <th className="py-2 font-semibold">Technologies</th>
            </tr>
          </thead>
          <tbody>
            {p.stackTable.map((r) => (
              <tr key={r.area} className="border-b">
                <td className="py-2.5 pr-4 text-muted-foreground">{r.area}</td>
                <td className="py-2.5 text-muted-foreground">{r.tech}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </Container>
  );
}
