import { posts } from "@/content/blog";
import { site } from "@/content/site";

/** One entry in the blog lists: a post written on this site or an article on Medium. */
export type BlogItem = {
  key: string;
  title: string;
  description: string;
  date: string; // ISO
  tags: string[];
  href: string;
  /** Set for articles hosted elsewhere; the link opens in a new tab. */
  source?: "Medium";
};

const REVALIDATE_SECONDS = 3600; // pick up new Medium articles within an hour, no redeploy needed

const unwrap = (s: string) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
const decode = (s: string) =>
  unwrap(s)
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

const text = (html: string) => decode(unwrap(html).replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const tag = (xml: string, name: string) => xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? "";

function clip(s: string, n = 200) {
  if (s.length <= n) return s;
  const cut = s.slice(0, n);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** Medium's RSS feed for the profile in `site.medium`. Returns [] when it isn't set or the feed can't be read. */
export async function getMediumPosts(): Promise<BlogItem[]> {
  if (!site.medium) return [];
  const feed = site.medium.replace("medium.com/", "medium.com/feed/");
  try {
    const res = await fetch(feed, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "application/rss+xml, application/xml" },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].flatMap(([, item]) => {
      const link = decode(tag(item, "link")).split("?")[0];
      let url: URL;
      try {
        url = new URL(link);
      } catch {
        return [];
      }
      if (url.protocol !== "https:" || !/(^|\.)medium\.com$/.test(url.hostname)) return [];

      const content = decode(tag(item, "content:encoded"));
      const firstParagraph = content.match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? content;
      const date = new Date(tag(item, "pubDate"));
      return [
        {
          key: `medium:${url.pathname}`,
          title: text(tag(item, "title")),
          description: clip(text(firstParagraph)),
          date: Number.isNaN(date.getTime()) ? new Date(0).toISOString() : date.toISOString(),
          tags: [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map(([, c]) => text(c)),
          href: url.toString(),
          source: "Medium" as const,
        },
      ];
    });
  } catch {
    return [];
  }
}

/** Posts from src/content/blog.ts and Medium together, newest first. */
export async function getAllPosts(): Promise<BlogItem[]> {
  const local: BlogItem[] = posts.map((p) => ({
    key: `local:${p.slug}`,
    title: p.title,
    description: p.description,
    date: p.date,
    tags: p.tags,
    href: `/blog/${p.slug}`,
  }));
  const medium = await getMediumPosts();
  return [...local, ...medium].sort((a, b) => b.date.localeCompare(a.date));
}
