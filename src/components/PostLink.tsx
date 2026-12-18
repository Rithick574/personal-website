import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { BlogItem } from "@/lib/medium";
import { MediumIcon } from "@/lib/icons";

const link = "flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground";

/** "Read more" for posts on this site, "Read on Medium" (new tab) for external ones. */
export function PostLink({ post }: { post: BlogItem }) {
  return post.source ? (
    <a href={post.href} target="_blank" rel="noopener noreferrer" className={link} aria-label={`Read "${post.title}" on ${post.source}`}>
      Read on {post.source} <ArrowUpRight size={14} />
    </a>
  ) : (
    <Link href={post.href} className={link}>
      Read more <ArrowRight size={14} />
    </Link>
  );
}

/** Small "Medium" label next to the title of an external post. */
export function SourceBadge({ post }: { post: BlogItem }) {
  if (!post.source) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-normal text-muted-foreground">
      <MediumIcon size={11} /> {post.source}
    </span>
  );
}
