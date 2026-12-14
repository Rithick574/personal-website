import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyLogo, ExperienceBody, ExperienceHeader } from "@/components/ExperienceItem";
import { BackLink, Container } from "@/components/ui";
import { experiences } from "@/content/experience";

export const dynamicParams = false;
export const generateStaticParams = () => experiences.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const exp = experiences.find((e) => e.slug === slug);
  return { title: exp ? `${exp.company} — ${exp.role}` : "Work" };
}

export default async function WorkDetail({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const exp = experiences.find((e) => e.slug === slug);
  if (!exp) notFound();
  return (
    <Container className="pt-10">
      <BackLink href="/work" label="Back to work experience" />
      <div className="mt-8 flex items-start gap-3">
        <CompanyLogo exp={exp} />
        <ExperienceHeader exp={exp} />
      </div>
      <ExperienceBody exp={exp} detailsLink={false} />
      {exp.highlights && (
        <section className="mt-12 sm:pl-[52px]">
          <h2 className="text-lg font-bold tracking-tight">Engineering highlights</h2>
          <div className="mt-5 flex flex-col gap-4">
            {exp.highlights.map((h) => (
              <article key={h.title} className="rounded-xl border bg-background p-5">
                <h3 className="font-semibold">{h.title}</h3>
                <dl className="mt-3 grid gap-3 text-sm leading-relaxed sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Problem</dt>
                    <dd className="mt-1 text-muted-foreground">{h.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Approach</dt>
                    <dd className="mt-1 text-muted-foreground">{h.approach}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
