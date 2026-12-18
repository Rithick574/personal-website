import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const base = site.url ?? "http://localhost:3000";

/** /sitemap.xml: every public page. Submit it in Google Search Console. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: `${base}${path}`,
    changeFrequency,
    priority,
  });

  return [
    page("", 1, "weekly"),
    page("/about", 0.8),
    page("/work", 0.8),
    page("/projects", 0.8),
    page("/hire", 0.7),
    page("/ask", 0.6),
    page("/certifications", 0.6),
    page("/resume", 0.6),
    page("/blog", 0.6, "weekly"),
    page("/guestbook", 0.4, "weekly"),
    ...projects.map((p) => page(`/projects/${p.slug}`, 0.7)),
    ...experiences.map((e) => page(`/work/${e.slug}`, 0.6)),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.7), lastModified: p.date })),
  ];
}
