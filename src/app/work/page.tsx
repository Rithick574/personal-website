import type { Metadata } from "next";
import { CompanyLogo, ExperienceBody, ExperienceHeader } from "@/components/ExperienceItem";
import { Container, PageHeader } from "@/components/ui";
import { experiences } from "@/content/experience";

export const metadata: Metadata = { title: "Work Experience" };

export default function WorkPage() {
  return (
    <Container className="pt-10">
      <PageHeader title="Work Experience" description="My work experience across companies and roles." />
      <ol className="flex flex-col">
        {experiences.map((e, i) => (
          <li key={e.slug} className="relative pb-14">
            {i < experiences.length - 1 && (
              <span aria-hidden="true" className="absolute top-12 bottom-2 left-5 w-px bg-emerald-500/50" />
            )}
            <div className="flex items-start gap-3">
              <CompanyLogo exp={e} />
              <ExperienceHeader exp={e} />
            </div>
            <ExperienceBody exp={e} />
          </li>
        ))}
      </ol>
    </Container>
  );
}
