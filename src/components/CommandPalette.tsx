"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Cat, FileText, Home, Moon, Search } from "lucide-react";
import { moreNav, nav, site } from "@/content/site";
import { BuyMeACoffeeIcon, EmailIcon, GithubIcon, MediumIcon, LinkedinIcon, WhatsappIcon, XIcon } from "@/lib/icons";
import { toggleOneko } from "./Oneko";
import { toggleTheme } from "./theme";

const EVENT = "palette:open";
export const openPalette = () => window.dispatchEvent(new Event(EVENT));

type Item = { id: string; group: string; label: string; icon: ReactNode; external?: boolean; run: () => void };

export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const open = (url: string) => window.open(url, "_blank", "noopener");
  const items: Item[] = [
    ...[...nav, ...moreNav].map((p) => ({
      id: p.href,
      group: "Pages",
      label: p.label,
      icon: p.href === "/" ? <Home size={16} /> : <FileText size={16} />,
      run: () => router.push(p.href),
    })),
    { id: "gh", group: "Socials", label: "GitHub", icon: <GithubIcon size={16} />, external: true, run: () => open(site.github.url) },
    { id: "li", group: "Socials", label: "LinkedIn", icon: <LinkedinIcon size={16} />, external: true, run: () => open(site.linkedin) },
    ...(site.x ? [{ id: "x", group: "Socials", label: "X", icon: <XIcon size={16} />, external: true, run: () => open(site.x!) }] : []),
    ...(site.whatsapp
      ? [{ id: "wa", group: "Socials", label: "WhatsApp", icon: <WhatsappIcon size={16} />, external: true, run: () => open(site.whatsapp!.url) }]
      : []),
    ...(site.email
      ? [{ id: "mail", group: "Socials", label: "Email", icon: <EmailIcon size={16} />, run: () => window.location.assign(`mailto:${site.email}`) }]
      : []),
    ...(site.medium
      ? [{ id: "medium", group: "Socials", label: "Medium", icon: <MediumIcon size={16} />, external: true, run: () => open(site.medium!) }]
      : []),
    ...(site.buyMeACoffee
      ? [{ id: "bmc", group: "Socials", label: "Buy me a beer", icon: <BuyMeACoffeeIcon size={16} />, external: true, run: () => open(site.buyMeACoffee!) }]
      : []),
    { id: "theme", group: "Actions", label: "Toggle theme", icon: <Moon size={16} />, run: toggleTheme },
    { id: "cat", group: "Actions", label: "Toggle the cat", icon: <Cat size={16} />, run: toggleOneko },
  ];

  const q = query.trim().toLowerCase();
  const results = q ? items.filter((i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)) : items;
  const current = Math.min(active, Math.max(0, results.length - 1));

  useEffect(() => {
    const show = () => {
      const d = dialogRef.current;
      if (!d || d.open) return;
      setQuery("");
      setActive(0);
      d.showModal();
      inputRef.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) dialogRef.current.close();
        else show();
      }
    };
    window.addEventListener(EVENT, show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(EVENT, show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const choose = (item?: Item) => {
    if (!item) return;
    dialogRef.current?.close();
    item.run();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search"
      onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
      className="m-auto mt-[15vh] w-[min(540px,calc(100%-2rem))] overflow-hidden rounded-xl border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-center gap-2.5 border-b px-4">
        <Search size={16} className="text-muted-foreground" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            const n = Math.max(results.length, 1);
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((current + 1) % n);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((current - 1 + n) % n);
            } else if (e.key === "Enter") {
              e.preventDefault();
              choose(results[current]);
            }
          }}
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdk-list"
          aria-activedescendant={results[current] ? `cmdk-${results[current].id}` : undefined}
          placeholder="Type a command or search..."
          className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <kbd className="rounded border bg-muted px-1.5 font-mono text-[10px] leading-5 text-muted-foreground">ESC</kbd>
      </div>
      <ul id="cmdk-list" role="listbox" aria-label="Results" className="max-h-80 overflow-y-auto p-1.5">
        {results.length === 0 && <li className="py-8 text-center text-sm text-muted-foreground">No results found.</li>}
        {results.map((item, i) => (
          <li key={item.id} role="presentation">
            {results[i - 1]?.group !== item.group && (
              <p aria-hidden="true" className="px-2.5 pt-2.5 pb-1 text-xs font-medium text-muted-foreground">
                {item.group}
              </p>
            )}
            <div
              id={`cmdk-${item.id}`}
              role="option"
              aria-selected={i === current}
              onMouseMove={() => setActive(i)}
              onClick={() => choose(item)}
              className={`flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm ${
                i === current ? "bg-muted" : ""
              }`}
            >
              <span className="text-muted-foreground">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {item.external && <ArrowUpRight size={14} className="text-muted-foreground" />}
            </div>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
