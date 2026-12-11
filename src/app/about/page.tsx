import type { Metadata } from "next";
import Image from "next/image";
import { interests, principles } from "@/content/about";
import { education } from "@/content/experience";
import { site } from "@/content/site";
import { ContactLinks } from "@/components/ContactLinks";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Full stack developer in Kerala, India, with 2+ years in the React and Node.js ecosystem.",
};

function PillList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-[15px]">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line-strong px-3.5 py-2">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="flex flex-wrap items-start gap-14 py-14 sm:py-[72px]">
        <div className="flex min-w-0 flex-[1.5_1_520px] flex-col gap-[22px]">
          <Eyebrow>{"// about"}</Eyebrow>
          <h1 className="text-[40px] leading-[1.08] font-bold tracking-[-0.025em] sm:text-[52px]">
            Hey, I&apos;m {site.name}.
          </h1>
          <p className="text-lg leading-[1.65] text-ink-2 sm:text-[19px]">
            I&apos;m a full stack developer in {site.location}, with {site.experience} of building web
            applications in the React and Node.js ecosystem.
          </p>
          <p className="text-[17px] leading-[1.7] text-ink-3">
            At {site.company} I contribute to the {site.product} platform — building features,
            processing large datasets, optimising PostgreSQL queries, investigating production issues
            and making the app more reliable. Over time I&apos;ve been pulled further toward the
            backend: databases, distributed systems and performance.
          </p>
          <p className="text-[17px] leading-[1.7] text-ink-3">
            Outside work I&apos;ve built e-commerce, user management, e-learning and AI-powered apps.
            Lately I&apos;m curious how coding agents like Claude Code and Cursor change the way
            engineers work.
          </p>
        </div>
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3">
          {site.photoUrl ? (
            <Image
              src={site.photoUrl}
              alt={`Photo of ${site.name}`}
              width={640}
              height={800}
              priority
              className="aspect-[4/5] w-full rounded-[14px] border border-line object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label="Photo placeholder"
              className="flex aspect-[4/5] items-center justify-center rounded-[14px] border border-dashed border-line-strong bg-surface font-mono text-sm text-muted"
            >
              [YOUR PHOTO]
            </div>
          )}
          <p className="font-mono text-[13px] text-muted">
            {site.location} · {site.timezone}
          </p>
        </div>
      </section>

      <section aria-labelledby="how-i-work" className="border-t border-line py-16">
        <Eyebrow className="mb-2.5">{"// how I work"}</Eyebrow>
        <h2 id="how-i-work" className="mb-8 text-[30px] font-bold tracking-[-0.02em] sm:text-4xl">
          Learn, question, improve
        </h2>
        <div className="flex flex-wrap gap-4">
          {principles.map((p) => (
            <div
              key={p.n}
              className="flex min-w-0 flex-[1_1_300px] flex-col gap-2.5 rounded-xl border border-line bg-surface p-6"
            >
              <span className="font-mono text-[13px] text-accent">{p.n}</span>
              <h3 className="text-[19px] font-semibold">{p.title}</h3>
              <p className="text-[15px] leading-[1.6] text-ink-3">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Interests" className="flex flex-wrap gap-x-14 gap-y-8 border-t border-line py-16">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px]">
          <Eyebrow>{"// at the keyboard"}</Eyebrow>
          <PillList items={interests.keyboard} />
        </div>
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px]">
          <Eyebrow>{"// away from it"}</Eyebrow>
          <PillList items={interests.away} />
        </div>
      </section>

      <section aria-label="Education" className="flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-line py-12">
        <Eyebrow className="shrink-0 basis-[180px]">{"// education"}</Eyebrow>
        <p className="min-w-0 flex-[1_1_400px] text-[17px] leading-[1.6]">
          {education.degree ?? <span className="text-muted">[DEGREE] in [Computer Science / IT]</span>}{" "}
          <span className="text-muted">
            · {education.institution ?? "[INSTITUTION]"} · {education.year ?? "[YEAR]"}
          </span>
        </p>
      </section>

      <section
        aria-labelledby="say-hi"
        className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-16 pb-[72px]"
      >
        <h2 id="say-hi" className="font-mono text-[30px] font-medium tracking-[-0.02em] sm:text-4xl">
          <span className="text-accent">$</span> say hi
        </h2>
        <ContactLinks variant="arrows" />
      </section>
    </>
  );
}
