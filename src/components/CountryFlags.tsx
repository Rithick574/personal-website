import { site } from "@/content/site";

/** Countries visited: overlapping flags that fan out on hover, with a "Visited countries" label above them. */
export function CountryFlags({ className = "" }: { className?: string }) {
  const list = site.countriesVisited;
  if (!list.length) return null;
  return (
    <div
      role="group"
      aria-label={`Visited countries: ${list.map((c) => c.name).join(", ")}`}
      className={`group/flags relative inline-flex items-center ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 shadow-md transition-all duration-150 group-hover/flags:translate-y-0 group-hover/flags:opacity-100"
      >
        Visited countries
      </span>
      <ul className="flex items-center -space-x-1.5 transition-all duration-200 group-hover/flags:space-x-1">
        {list.map((c, i) => (
          <li key={c.code} style={{ zIndex: list.length - i }} className="transition-all duration-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/flags/${c.code}.svg`}
              alt={c.name}
              width={22}
              height={16}
              className="h-4 w-[22px] rounded-[3px] object-cover shadow-[0_0_0_1.5px_var(--background)] ring-1 ring-black/10 dark:ring-white/15"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
