import { site } from "@/content/site";
import { ContactLink } from "./ui";

/** Email + GitHub + LinkedIn row. Email shows as a placeholder until set. */
export function ContactLinks({ variant = "handles" }: { variant?: "handles" | "arrows" }) {
  const gh = variant === "handles" ? site.links.githubLabel : "GitHub ↗";
  const li = variant === "handles" ? site.links.linkedinLabel : "LinkedIn ↗";
  return (
    <div className="flex flex-wrap gap-3 font-mono text-[15px]">
      {site.email ? (
        <ContactLink href={`mailto:${site.email}`}>{site.email}</ContactLink>
      ) : (
        <span className="inline-flex min-h-12 items-center rounded-lg border border-dashed border-line-strong px-[18px] text-muted">
          [YOUR EMAIL]
        </span>
      )}
      <ContactLink href={site.links.github}>{gh}</ContactLink>
      <ContactLink href={site.links.linkedin}>{li}</ContactLink>
    </div>
  );
}
