import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** /robots.txt: crawl everything except the API routes, and point at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(site.url && { sitemap: `${site.url}/sitemap.xml`, host: site.url }),
  };
}
