import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/lib/icons";
import { ContactForm } from "./ContactForm";
import { GreenDot, Label } from "./ui";

export function Contact() {
  const rows = [
    site.whatsapp && {
      href: site.whatsapp.url,
      icon: <WhatsappIcon size={16} />,
      title: "Chat on WhatsApp",
      sub: `${site.whatsapp.number} · fastest response`,
    },
    site.email && { href: `mailto:${site.email}`, icon: <Mail size={17} strokeWidth={1.7} />, title: "Email me", sub: site.email },
    { href: site.linkedin, icon: <LinkedinIcon size={17} />, title: "Connect on LinkedIn", sub: "Work and professional connections" },
    site.x
      ? { href: site.x, icon: <XIcon size={15} />, title: "Say hello on X", sub: "Quick conversations and ideas" }
      : { href: site.github.url, icon: <GithubIcon size={16} />, title: "Find me on GitHub", sub: "Code and side projects" },
  ].filter(Boolean) as { href: string; icon: React.ReactNode; title: string; sub: string }[];

  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-24 scroll-mt-20">
      <Label className="mb-5">
        <span id="contact-title">Let&apos;s Talk</span>
      </Label>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col overflow-hidden rounded-2xl border bg-background">
          <div className="p-5">
            <h3 className="text-lg font-semibold">Have something in mind?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Have a project, an opportunity, or a question? I&apos;d love to hear from you.
            </p>
          </div>
          <ul className="border-t">
            {rows.map((r) => (
              <li key={r.title} className="border-b last:border-b-0">
                <a
                  href={r.href}
                  {...(r.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-4 px-5 py-3.5 hover:bg-muted/60"
                >
                  <span className="text-muted-foreground">{r.icon}</span>
                  <span className="flex-1">
                    <span className="block text-sm font-medium">{r.title}</span>
                    <span className="block text-xs text-muted-foreground">{r.sub}</span>
                  </span>
                  <ArrowUpRight size={15} className="text-muted-foreground group-hover:text-foreground" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-2 border-t px-5 py-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2.5">
              <GreenDot />
              {site.status}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={15} />
              Based in {site.location}
            </span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
