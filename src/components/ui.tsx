import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>;
}

/** Muted marker for content that still has to be filled in, e.g. `[YOUR EMAIL]`. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="text-muted">{children}</span>;
}

/** Mono section label in accent, e.g. `// featured`. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("font-mono text-[13px] text-accent", className)}>{children}</p>;
}

type LinkProps = ComponentProps<typeof Link>;

const buttonBase =
  "inline-flex min-h-12 items-center rounded-lg px-[22px] text-base no-underline";

export function PrimaryButton({ className, ...props }: LinkProps) {
  return (
    <Link
      {...props}
      className={cx(buttonBase, "bg-accent font-semibold text-bg hover:bg-[#5ce6aa] hover:text-bg", className)}
    />
  );
}

export function SecondaryButton({ className, ...props }: LinkProps) {
  return (
    <Link
      {...props}
      className={cx(buttonBase, "border border-line-strong font-medium hover:border-accent", className)}
    />
  );
}

/** Outlined mono link used in the contact rows (`$ ping rithick`, `$ say hi`). */
export function ContactLink({ className, ...props }: LinkProps) {
  return (
    <Link
      {...props}
      className={cx(
        "inline-flex min-h-12 items-center rounded-lg border border-line-strong px-[18px] no-underline hover:border-accent",
        className,
      )}
    />
  );
}

export function Chip({
  children,
  dashed = false,
  size = "md",
}: {
  children: ReactNode;
  dashed?: boolean;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={cx(
        "rounded-md border border-line-strong",
        dashed && "border-dashed",
        size === "sm" ? "px-2 py-1" : "px-2.5 py-1.5",
      )}
    >
      {children}
    </span>
  );
}

export function ChipRow({ items, size = "md", className }: { items: string[]; size?: "sm" | "md"; className?: string }) {
  return (
    <ul
      className={cx(
        "flex flex-wrap gap-2 font-mono text-ink-3",
        size === "sm" ? "gap-1.5 text-xs" : "text-[13px]",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="contents">
          <Chip size={size}>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}

/** Rounded outline pill with a small accent dot. */
export function StatusPill({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-2 font-mono text-[13px] text-muted">
      <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
      {children}
    </p>
  );
}

/** Page intro used on Work / Experience / Notes. */
export function PageIntro({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cx("flex flex-col gap-[18px] pt-14 sm:pt-[72px]", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="text-[40px] leading-[1.08] font-bold tracking-[-0.025em] sm:text-[52px]">{title}</h1>
      <p className="max-w-[680px] text-lg leading-[1.6] text-ink-3 sm:text-[19px]">{children}</p>
    </section>
  );
}

/** Sub-section header: h2 on the left, mono note on the right. */
export function SubHeading({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
      <h2 className="text-[28px] font-bold tracking-[-0.02em]">{title}</h2>
      <p className="font-mono text-[13px] text-muted">{note}</p>
    </div>
  );
}
