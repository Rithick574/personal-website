"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";

/** Guestbook comments via giscus (GitHub Discussions). Configure `site.giscus` first. */
export function Giscus() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cfg = site.giscus;
    const host = ref.current;
    if (!cfg || !host || host.childElementCount) return;
    const dark = document.documentElement.classList.contains("dark");
    const s = document.createElement("script");
    s.src = "https://giscus.app/client.js";
    s.async = true;
    s.crossOrigin = "anonymous";
    Object.entries({
      "data-repo": cfg.repo,
      "data-repo-id": cfg.repoId,
      "data-category": cfg.category,
      "data-category-id": cfg.categoryId,
      "data-mapping": "specific",
      "data-term": "guestbook",
      "data-reactions-enabled": "1",
      "data-input-position": "top",
      "data-theme": dark ? "dark" : "light",
      "data-lang": "en",
    }).forEach(([k, v]) => s.setAttribute(k, v));
    host.appendChild(s);
  }, []);
  return <div ref={ref} />;
}
