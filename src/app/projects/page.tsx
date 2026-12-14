import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { Container, PageHeader } from "@/components/ui";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <Container className="pt-10">
      <PageHeader title="Projects" description="Things I've built, explored and learned from along the way." />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Container>
  );
}
