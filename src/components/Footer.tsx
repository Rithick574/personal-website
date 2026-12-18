import Link from "next/link";
import { Coffee, GitFork, Heart, Home, Music } from "lucide-react";
import { site } from "@/content/site";
import { BuyMeACoffeeIcon, GithubIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/lib/icons";
import { PeekCat } from "./PeekCat";

const btn = "flex size-8 items-center justify-center rounded-md border bg-background text-foreground transition-colors hover:bg-muted";

export function Footer() {
  return (
    <footer className="mt-28 border-t">
      {/* Zero-height anchor so the cat peeks over the footer's top border. */}
      <div className="relative mx-auto w-full max-w-3xl">
        <PeekCat />
      </div>
      {(site.repo || site.buyMeACoffee) && <ForkAndBeer />}
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-end justify-between gap-4 px-6 py-6">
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

/** "Fork the repo / buy me a beer" note above the footer row. */
function ForkAndBeer() {
  const pill = "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors";
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-dashed bg-background p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">Like this site?</span> Fork the repo and build your own, take
          whatever inspires you. If it helped, a beer keeps me shipping{" "}
          <span role="img" aria-label="beer">🍺</span>
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">
          {site.repo && (
            <a href={`${site.repo}/fork`} target="_blank" rel="noopener noreferrer" className={`${pill} hover:bg-muted`}>
              <GitFork size={13} /> Fork the repo
            </a>
          )}
          {site.buyMeACoffee && (
            <a
              href={site.buyMeACoffee}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} border-[#FFDD00] bg-[#FFDD00] text-black hover:brightness-95`}
            >
              <BuyMeACoffeeIcon size={13} /> Buy me a beer
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
