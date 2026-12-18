import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import type { Project } from "@/content/projects";
import { GithubIcon } from "@/lib/icons";
import { TechTiles } from "./ui";

const tone = { green: "bg-emerald-500", amber: "bg-amber-500", gray: "bg-muted-foreground/50" };

export function ProjectImage({ project, className = "" }: { project: Project; className?: string }) {
  return project.image ? (
    <span className="relative block size-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.image}
        alt={`${project.name} ${project.mockup ? "illustration" : "screenshot"}`}
        className={`size-full object-cover object-top ${className}`}
        style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
      />
      {project.mockup && (
        <span className="absolute right-2 bottom-2 rounded-md border bg-background/85 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground backdrop-blur-sm">
          Illustration
        </span>
      )}
    </span>
  ) : (
    <div
      aria-hidden="true"
      className={`flex size-full items-center justify-center bg-muted bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:14px_14px] ${className}`}
    >
      <span className="rounded-md border bg-background px-3 py-1.5 font-mono text-sm text-muted-foreground">{project.name}</span>
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-1 text-muted-foreground">
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} website`} className="rounded-md p-1.5 hover:bg-muted hover:text-foreground">
          <Globe size={17} />
        </a>
      )}
      {project.repo && (
        <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`} className="rounded-md p-1.5 hover:bg-muted hover:text-foreground">
          <GithubIcon size={16} />
        </a>
      )}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border bg-background">
      <div className="h-48 overflow-hidden border-b sm:h-56">
        <ProjectImage project={project} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-sm text-muted-foreground">{project.kind}</p>
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              {project.name}
              <span title={project.status.label} className={`size-2 rounded-full ${tone[project.status.tone]}`} />
            </h3>
            <ProjectLinks project={project} />
          </div>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-auto flex flex-col gap-2.5 pt-3">
          <p className="text-sm font-medium">Technologies</p>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <TechTiles items={project.stack.slice(0, 5)} label={`${project.name} technologies`} />
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium hover:bg-muted"
            >
              View Details
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
