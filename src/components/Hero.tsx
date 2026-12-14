import Link from "next/link";
import { ArrowRight, BadgeCheck, FileText, MessageCircle } from "lucide-react";
import { site } from "@/content/site";
import { CountryFlags } from "./CountryFlags";
import { CoverArt } from "./CoverArt";
import { Avatar, LocalClock, MusicPlayer, RoleRotator, SantaHat } from "./HeroClient";
import { SocialLinks } from "./SocialLinks";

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
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <RoleRotator roles={site.roles} />
          <CountryFlags />
        </div>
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

      <SocialLinks />

      <div className="mt-6">
        <MusicPlayer />
      </div>
    </section>
  );
}
