import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Education } from "@/components/Education";
import { BackLink, Container, GreenDot, Rich } from "@/components/ui";
import { about } from "@/content/about";
import { education } from "@/content/education";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon, XIcon } from "@/lib/icons";

export const metadata: Metadata = { title: "About" };

const tagTone: Record<string, string> = {
  sky: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  amber: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300",
  violet: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-300",
};

/** "~word~" → handwritten underline (Off the clock). */
function Hand({ text }: { text: string }) {
  return (
    <>
      {text.split("~").map((part, i) =>
        i % 2 ? (
          <span key={i} className="font-hand text-xl text-foreground underline decoration-1 underline-offset-4">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

const iconBtn = "flex size-9 items-center justify-center rounded-md border bg-background text-muted-foreground hover:text-foreground";

export default function AboutPage() {
  return (
    <Container className="max-w-[720px] pt-10">
      <BackLink href="/" label="Back home" />
      <h1 className="mt-6 text-3xl font-bold tracking-tight">{about.heading}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        I&apos;m {site.name} — an <span className="font-semibold text-emerald-600 dark:text-emerald-400">AI engineer</span> and{" "}
        <span className="font-semibold text-emerald-600 dark:text-emerald-400">full stack developer</span> who leans backend, from {site.location}.
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {about.tags.map((t) => (
          <li key={t.label} className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tagTone[t.tone]}`}>
            {t.label}
          </li>
        ))}
      </ul>

      <dl className="mt-8 grid grid-cols-1 gap-5 border-t pt-6 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs tracking-wide text-muted-foreground uppercase">Location</dt>
          <dd className="mt-1">{site.location}</dd>
        </div>
        <div>
          <dt className="text-xs tracking-wide text-muted-foreground uppercase">Status</dt>
          <dd className="mt-1 flex items-center gap-2">
            <GreenDot />
            {site.status}
          </dd>
        </div>
        <div>
          <dt className="text-xs tracking-wide text-muted-foreground uppercase">Focus</dt>
          <dd className="mt-1">{about.focus}</dd>
        </div>
      </dl>

      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight">About me</h2>
        <div className="mt-5 flex flex-col gap-4 leading-relaxed text-muted-foreground">
          {about.paragraphs.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight">Education</h2>
        <div className="mt-5">
          <Education items={education} />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight">Principles</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {about.principles.map((p, i) => (
            <div key={p.title} className="rounded-2xl border bg-background p-5 sm:p-6">
              <h3 className="text-[17px] font-semibold tracking-tight">
                {String(i + 1).padStart(2, "0")}. {p.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-bold tracking-tight">Off the clock</h2>
        <div className="mt-5 flex flex-col gap-4 leading-relaxed text-muted-foreground">
          {about.offTheClock.map((p) => (
            <p key={p}>
              <Hand text={p} />
            </p>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-2xl border bg-background p-6">
        <h2 className="text-xl font-bold tracking-tight">Let&apos;s connect</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Have an interesting idea, something to build together, or just want to talk backend engineering? Feel free to reach out.
        </p>
        <div className="mt-5 flex gap-2">
          {site.email && (
            <a href={`mailto:${site.email}`} aria-label="Email" className={iconBtn}>
              <Mail size={16} />
            </a>
          )}
          {site.x && (
            <a href={site.x} target="_blank" rel="noopener noreferrer" aria-label="X" className={iconBtn}>
              <XIcon size={14} />
            </a>
          )}
          <a href={site.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
            <GithubIcon size={15} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
            <LinkedinIcon size={16} />
          </a>
        </div>
      </section>
    </Container>
  );
}
