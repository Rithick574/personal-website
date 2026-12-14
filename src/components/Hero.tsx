import Link from "next/link";
import { ArrowRight, BadgeCheck, FileText, Mail, MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { GithubIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/lib/icons";
import { CoverArt } from "./CoverArt";
import { Avatar, LocalClock, MusicPlayer, RoleRotator, SantaHat } from "./HeroClient";
import { PaletteButton } from "./PaletteButton";

const iconLink = "rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground";

export function Hero() {
  return (
    <section aria-label="Intro" className="pt-8">
      {/* Banner */}
      <div className="relative h-40 overflow-hidden rounded-sm border bg-muted sm:h-44">
        {site.banner?.type === "image" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={site.banner.src} alt={site.banner.alt} className="size-full object-cover" />
        )}
        {site.banner?.type === "video" && (
          <video src={site.banner.src} autoPlay muted loop playsInline className="size-full object-cover" aria-label={site.banner.alt} />
        )}
        {!site.banner && <CoverArt />}
      </div>

      <div className="flex items-start justify-between gap-4">
        <Avatar />
        <div className="pt-2">
          <LocalClock />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-1">
        <h1 className="flex items-center gap-2 text-4xl font-bold tracking-tight sm:text-[40px]">
          {site.name}
          <BadgeCheck size={28} className="fill-sky-500 text-white dark:text-background" aria-label="Verified" />
        </h1>
        <RoleRotator roles={site.roles} />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/resume"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          <FileText size={16} />
          Resume
        </Link>
        <Link
          href="/#contact"
          className="relative inline-flex h-10 items-center gap-2 rounded-full border bg-background px-5 text-sm font-medium hover:bg-muted"
        >
          <MessageCircle size={16} />
          Let&apos;s Talk
          <SantaHat />
        </Link>
      </div>

      <p className="mt-7 max-w-xl text-[17px] leading-[1.7] text-muted-foreground">{site.bio}</p>

      <Link href="/about" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
        More about me
        <ArrowRight size={15} />
      </Link>

      <ul aria-label="Social links" className="mt-6 flex items-center gap-1.5">
        {site.x && (
          <li>
            <a href={site.x} target="_blank" rel="noopener noreferrer" aria-label="X" className={iconLink}>
              <XIcon size={17} />
            </a>
          </li>
        )}
        <li>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`${iconLink} inline-flex`}>
            <LinkedinIcon size={19} />
          </a>
        </li>
        <li>
          <a href={site.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={`${iconLink} inline-flex`}>
            <GithubIcon size={18} />
          </a>
        </li>
        {site.whatsapp && (
          <li>
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={`${iconLink} inline-flex`}>
              <WhatsappIcon size={18} />
            </a>
          </li>
        )}
        {site.email && (
          <li>
            <a href={`mailto:${site.email}`} aria-label="Email" className={`${iconLink} inline-flex`}>
              <Mail size={19} strokeWidth={1.7} />
            </a>
          </li>
        )}
        <li>
          <Link href="/resume" aria-label="Resume" className={`${iconLink} inline-flex`}>
            <FileText size={19} strokeWidth={1.7} />
          </Link>
        </li>
        <li>
          <PaletteButton className={`${iconLink} inline-flex cursor-pointer`} />
        </li>
      </ul>

      <div className="mt-6">
        <MusicPlayer />
      </div>
    </section>
  );
}
