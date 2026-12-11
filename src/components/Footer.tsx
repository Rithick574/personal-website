import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-3 border-t border-line pt-7 pb-10 font-mono text-[13px] text-muted">
      <span>© 2026 {site.name}</span>
      <span>
        <a href={site.links.github} className="py-3 underline hover:text-accent">
          github
        </a>{" "}
        ·{" "}
        <a href={site.links.linkedin} className="py-3 underline hover:text-accent">
          linkedin
        </a>
      </span>
    </footer>
  );
}
