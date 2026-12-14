"use client";

import Link from "next/link";
import { useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { Check, Copy, FileText, Mail, SquareTerminal } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/lib/icons";
import { openPalette } from "./CommandPalette";

const CARD_W = 300;
const iconLink = "inline-flex rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground";

/* ------------------------------------------------------------------ card bodies */

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const t = document.createElement("textarea");
      t.value = value;
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className="cursor-pointer rounded-md p-1 text-muted-foreground hover:bg-background/60 hover:text-foreground"
    >
      {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
    </button>
  );
}

function Footer({ title, sub, domain }: { title: string; sub?: string; domain?: string }) {
  return (
    <div className="px-3 pt-2.5 pb-1.5">
      <p className="text-sm font-medium text-foreground">{title}</p>
      {sub && <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{sub}</p>}
      {domain && <p className="mt-0.5 text-xs text-muted-foreground">{domain}</p>}
    </div>
  );
}

function ImageCard({ src, title, sub, domain }: { src: string; title: string; sub?: string; domain: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={800} height={400} className="aspect-[2/1] w-full rounded-xl border object-cover object-top" />
      <Footer title={title} sub={sub} domain={domain} />
    </>
  );
}

function BoxCard({ icon, heading, value, copy, title, sub }: {
  icon: ReactNode;
  heading: string;
  value: ReactNode;
  copy?: { value: string; label: string };
  title: string;
  sub?: string;
}) {
  return (
    <>
      <div className="rounded-xl bg-muted p-4">
        <span className="text-muted-foreground">{icon}</span>
        <p className="mt-3 text-sm font-medium text-foreground">{heading}</p>
        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="min-w-0 truncate">{value}</span>
          {copy && <CopyButton {...copy} />}
        </div>
      </div>
      <Footer title={title} sub={sub} />
    </>
  );
}

/* ------------------------------------------------------------------ hover card */

/** An icon that shows a preview card above it on mouse hover or keyboard focus. Touch taps just follow the link. */
function WithPreview({ trigger, card }: { trigger: ReactNode; card: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const li = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      // Keep the card inside the viewport: nudge it sideways if centring it would overflow.
      const r = li.current?.getBoundingClientRect();
      if (r) {
        const left = r.left + r.width / 2 - CARD_W / 2;
        const clamped = Math.min(Math.max(left, 8), window.innerWidth - CARD_W - 8);
        setShift(clamped - left);
      }
      setOpen(true);
    }, 120);
  };
  const hide = (delay = 140) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), delay);
  };

  const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && show();
  const onLeave = (e: PointerEvent) => e.pointerType === "mouse" && hide();
  const onFocus = (e: FocusEvent) => (e.target as HTMLElement).matches(":focus-visible") && show();
  const onBlur = (e: FocusEvent) => !li.current?.contains(e.relatedTarget as Node) && hide(0);

  return (
    <li
      ref={li}
      className="relative"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={(e) => e.key === "Escape" && hide(0)}
    >
      {trigger}
      {open && (
        <div
          className="absolute bottom-full left-1/2 z-40 pb-3"
          style={{ width: CARD_W, transform: `translateX(calc(-50% + ${shift}px))` }}
        >
          <div className="origin-bottom rounded-2xl border bg-background p-2 shadow-xl shadow-black/10 motion-safe:animate-pop-in dark:shadow-black/60">
            {card}
          </div>
        </div>
      )}
    </li>
  );
}

/* ------------------------------------------------------------------ links */

export function SocialLinks() {
  const domain = (url: string) => new URL(url).hostname.replace(/^www\./, "");
  const handle = site.x ? `@${new URL(site.x).pathname.replace(/\//g, "")}` : "";

  return (
    <ul aria-label="Social links" className="mt-6 flex items-center gap-1.5">
      {site.x && (
        <WithPreview
          trigger={
            <a href={site.x} target="_blank" rel="noopener noreferrer" aria-label="X" className={iconLink}>
              <XIcon size={17} />
            </a>
          }
          card={
            site.previews.x ? (
              <ImageCard src={site.previews.x} title={`${handle} on X`} sub="Quick conversations and ideas" domain="x.com" />
            ) : (
              <BoxCard icon={<XIcon size={18} />} heading="Say hello on X" value={handle} title={`${handle} on X`} />
            )
          }
        />
      )}
      <WithPreview
        trigger={
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
            <LinkedinIcon size={19} />
          </a>
        }
        card={
          site.previews.linkedin ? (
            <ImageCard src={site.previews.linkedin} title={`${site.name} on LinkedIn`} sub={site.title} domain={domain(site.linkedin)} />
          ) : (
            <BoxCard icon={<LinkedinIcon size={18} />} heading="Connect on LinkedIn" value={site.title} title={`${site.name} on LinkedIn`} />
          )
        }
      />
      <WithPreview
        trigger={
          <a href={site.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <GithubIcon size={18} />
          </a>
        }
        card={
          site.previews.github ? (
            <ImageCard src={site.previews.github} title={`@${site.github.username} on GitHub`} domain="github.com" />
          ) : (
            <BoxCard icon={<GithubIcon size={18} />} heading="Code and side projects" value={`@${site.github.username}`} title={`@${site.github.username} on GitHub`} />
          )
        }
      />
      {site.whatsapp && (
        <WithPreview
          trigger={
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={iconLink}>
              <WhatsappIcon size={18} />
            </a>
          }
          card={
            <BoxCard
              icon={<WhatsappIcon size={20} />}
              heading="Chat on WhatsApp"
              value={site.whatsapp.number}
              copy={{ value: site.whatsapp.number.replace(/\s+/g, ""), label: "number" }}
              title="Fastest response"
              sub="Usually the quickest way to reach me."
            />
          }
        />
      )}
      {site.email && (
        <WithPreview
          trigger={
            <a href={`mailto:${site.email}`} aria-label="Email" className={iconLink}>
              <Mail size={19} strokeWidth={1.7} />
            </a>
          }
          card={
            <BoxCard
              icon={<Mail size={20} strokeWidth={1.7} />}
              heading="Get in touch"
              value={site.email}
              copy={{ value: site.email, label: "email address" }}
              title={`Email ${site.name}`}
              sub={site.email}
            />
          }
        />
      )}
      <WithPreview
        trigger={
          <Link href="/resume" aria-label="Resume" className={iconLink}>
            <FileText size={19} strokeWidth={1.7} />
          </Link>
        }
        card={
          <BoxCard
            icon={<FileText size={20} strokeWidth={1.7} />}
            heading="Resume"
            value={site.resumePdf ? "One page · PDF" : "Coming soon"}
            title="The one-page version"
            sub={site.resumePdf ? "Experience, projects and skills at a glance." : "Until then, LinkedIn has the details."}
          />
        }
      />
      <WithPreview
        trigger={
          <button type="button" onClick={openPalette} aria-label="Open command menu" className={`${iconLink} cursor-pointer`}>
            <SquareTerminal size={19} strokeWidth={1.7} />
          </button>
        }
        card={
          <BoxCard
            icon={<SquareTerminal size={20} strokeWidth={1.7} />}
            heading="Command menu"
            value={
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[11px]">⌘</kbd>
                <kbd className="rounded border bg-background px-1.5 py-0.5 font-mono text-[11px]">K</kbd>
              </span>
            }
            title="Jump anywhere"
            sub="Pages, socials, theme and the cat."
          />
        }
      />
    </ul>
  );
}
