import Link from "next/link";
import { Coffee, Heart, Home, Music } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/lib/icons";
import { PeekCat } from "./PeekCat";

const btn = "flex size-8 items-center justify-center rounded-md border bg-background text-muted-foreground hover:text-foreground";

export function Footer() {
  return (
    <footer className="mt-28 border-t">
      <div className="relative mx-auto flex w-full max-w-3xl flex-wrap items-end justify-between gap-4 px-6 py-6">
        <PeekCat />
        <div className="font-mono text-xs leading-relaxed text-muted-foreground">
          {site.signature && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={site.signature}
              alt={`${site.name}'s signature`}
              width={269}
              height={216}
              className="mb-2 h-14 w-auto opacity-80 dark:invert"
            />
          )}
          <p>© 2026 {site.name}</p>
          <p className="group flex w-fit items-center gap-1">
            Built with love{" "}
            <Heart
              size={11}
              className="transition-[color,fill,transform] duration-200 group-hover:scale-125 group-hover:fill-red-500 group-hover:text-red-500"
            />, music <Music size={11} /> &amp; coffee <Coffee size={11} />
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/" aria-label="Home" className={btn}>
            <Home size={15} />
          </Link>
          <a href={site.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={btn}>
            <GithubIcon size={14} />
          </a>
          {site.x && (
            <a href={site.x} target="_blank" rel="noopener noreferrer" aria-label="X" className={btn}>
              <XIcon size={13} />
            </a>
          )}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={btn}>
            <LinkedinIcon size={15} />
          </a>
          {site.whatsapp && (
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={btn}>
              <WhatsappIcon size={14} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
