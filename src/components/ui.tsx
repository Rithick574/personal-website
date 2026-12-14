import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { TechIcon } from "@/lib/icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-3xl px-6 ${className}`}>{children}</div>;
}

/** Small uppercase label, e.g. "GITHUB ACTIVITY", "TECH STACK". */
export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase ${className}`}>{children}</p>
  );
}

/** "Featured" + big heading. */
export function SectionHeading({ eyebrow = "Featured", title, id }: { eyebrow?: string; title: string; id?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-1">
      <p className="text-sm text-muted-foreground">{eyebrow}</p>
      <h2 id={id} className="text-2xl font-bold tracking-tight">
        {title}
      </h2>
    </div>
  );
}

export function PageHeader({ title, description, back = { href: "/", label: "Back home" } }: {
  title: string;
  description: string;
  back?: { href: string; label: string };
}) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <BackLink {...back} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft size={14} />
      {label}
    </Link>
  );
}

/** Bordered square with a coloured logo; name in a tooltip. */
export function TechTile({ name }: { name: string }) {
  return (
    <span
      title={name}
      className="inline-flex size-8 items-center justify-center rounded-md border bg-background shadow-[0_1px_0_var(--border)]"
    >
      <TechIcon name={name} size={16} />
      <span className="sr-only">{name}</span>
    </span>
  );
}

export function TechTiles({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <li key={t}>
          <TechTile name={t} />
        </li>
      ))}
    </ul>
  );
}

/** Logo + name chip (Tech Stack section, project pages). */
export function TechChip({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-md border bg-background px-2.5 py-1.5 text-sm font-medium shadow-[0_1px_0_var(--border)]">
      <TechIcon name={name} size={18} />
      {name}
    </span>
  );
}

export function GreenDot({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block size-2 rounded-full bg-emerald-500 ${className}`} />;
}

export function ShowAll({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className="mt-8 flex justify-center">
      <Link
        href={href}
        className="rounded-md border bg-background px-3 py-1.5 text-xs font-medium shadow-[0_1px_0_var(--border)] hover:bg-muted"
      >
        {children}
      </Link>
    </div>
  );
}

/** Renders **bold** inside a string. */
export function Rich({ text, boldClass = "font-semibold text-foreground" }: { text: string; boldClass?: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className={boldClass}>
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
