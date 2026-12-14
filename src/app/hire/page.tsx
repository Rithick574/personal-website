import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, FileText, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { CopyEmail } from "@/components/CopyEmail";
import { LocalClock } from "@/components/HeroClient";
import { Container, Label, PageHeader } from "@/components/ui";
import { hire } from "@/content/hire";
import { site } from "@/content/site";
import { LinkedinIcon, WhatsappIcon } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Hire me",
  description: `${site.name}: availability, the kind of work I take on, and how to reach me.`,
};

function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t} className="rounded-md border bg-background px-2.5 py-1 text-sm font-medium shadow-[0_1px_0_var(--border)]">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 border-b px-5 py-4 last:border-b-0 sm:flex-row sm:items-start sm:gap-6">
      <dt className="shrink-0 pt-0.5 text-sm text-muted-foreground sm:w-28">{label}</dt>
      <dd className="min-w-0 flex-1 text-sm">{children}</dd>
    </div>
  );
}

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4 border-b px-5 py-4 last:border-b-0">
      <span className="mt-0.5 text-muted-foreground">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <div className="mt-0.5 text-sm">{children}</div>
      </div>
    </li>
  );
}

export default function HirePage() {
  const whatsapp = site.whatsapp
    ? `${site.whatsapp.url}?text=${encodeURIComponent(`Hi ${site.shortName}, I found you through your portfolio.`)}`
    : null;
  const mailto = site.email ? `mailto:${site.email}?subject=${encodeURIComponent("Let's work together")}` : site.linkedin;

  return (
    <Container className="pt-10">
      <PageHeader
        title="Hire me"
        description="Need a full stack developer who leans backend and can ship AI features? Here's where I stand and how to reach me."
      />

      {/* availability */}
      <section aria-labelledby="availability" className="overflow-hidden rounded-2xl border bg-background">
        <div className="flex items-center justify-between gap-3 border-b px-5 py-4">
          <Label>
            <span id="availability">Availability</span>
          </Label>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            {hire.status}
          </span>
        </div>
        <dl>
          <Row label="Start">
            <span className="font-medium">{hire.start}</span>
          </Row>
          <Row label="Engagement">
            <Chips items={hire.engagement} />
          </Row>
          <Row label="Focus">
            <Chips items={hire.focus} />
          </Row>
          <Row label="Time zone">
            <span className="font-medium">{hire.timezone}</span>
            <span className="block text-muted-foreground">{hire.timezoneNote}</span>
          </Row>
        </dl>
      </section>

      {/* reach me */}
      <section aria-labelledby="reach" className="mt-16">
        <h2 id="reach" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Let&apos;s build something <span className="text-emerald-600 dark:text-emerald-400">solid.</span>
        </h2>
        <p className="mt-3 text-muted-foreground">
          {site.whatsapp ? "For the fastest reply, message me on WhatsApp — or just email." : "The easiest way to reach me — just email."}
        </p>

        <ul className="mt-8 overflow-hidden rounded-2xl border bg-background">
          {site.whatsapp && (
            <ContactRow icon={<WhatsappIcon size={17} />} label="WhatsApp · fastest response">
              <a href={whatsapp ?? site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
                {site.whatsapp.number}
              </a>
            </ContactRow>
          )}
          {site.email && (
            <ContactRow icon={<Mail size={17} strokeWidth={1.7} />} label="Email">
              <CopyEmail email={site.email} />
            </ContactRow>
          )}
          {hire.phone && (
            <ContactRow icon={<Phone size={17} strokeWidth={1.7} />} label="Phone">
              <a href={`tel:${hire.phone.replace(/\s+/g, "")}`} className="font-medium hover:underline">
                {hire.phone}
              </a>
            </ContactRow>
          )}
          <ContactRow icon={<MapPin size={17} strokeWidth={1.7} />} label="Where">
            <p className="font-medium">
              {site.location} · {hire.timezone.split(" ")[0]} · {hire.remote}
            </p>
            <LocalClock className="mt-1 justify-start" />
          </ContactRow>
          <ContactRow icon={<LinkedinIcon size={17} />} label="LinkedIn">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
              Connect with me on LinkedIn
            </a>
          </ContactRow>
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <WhatsappIcon size={15} />
              Chat on WhatsApp
            </a>
          )}
          <a
            href={mailto}
            className={
              whatsapp
                ? "inline-flex h-10 items-center gap-2 rounded-full border bg-background px-5 text-sm font-medium hover:bg-muted"
                : "inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
            }
          >
            <Mail size={16} />
            Email me
          </a>
          <Link href="/resume" className="inline-flex h-10 items-center gap-2 rounded-full border bg-background px-5 text-sm font-medium hover:bg-muted">
            <FileText size={16} />
            View resume
          </Link>
          <Link href="/ask" className="inline-flex h-10 items-center gap-2 rounded-full border bg-background px-5 text-sm font-medium hover:bg-muted">
            <Sparkles size={16} />
            Ask my AI assistant
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </Container>
  );
}
