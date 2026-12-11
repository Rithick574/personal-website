import { site } from "@/content/site";

const rows: { label: string; value: React.ReactNode }[] = [
  { label: "name", value: site.name },
  { label: "role", value: `Full stack developer @ ${site.company}` },
  { label: "based", value: site.location },
  { label: "stack", value: "React · Node.js · PostgreSQL" },
  { label: "into", value: "system design · AI-assisted dev" },
  { label: "offline", value: "motorcycles · road trips · lifting" },
];

export function TerminalCard() {
  return (
    <figure
      aria-label="whoami"
      className="min-w-0 flex-[1_1_400px] overflow-hidden rounded-xl border border-line bg-surface font-mono text-sm"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3.5">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-line-strong" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-line-strong" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-2 text-[13px] text-muted">~/whoami</span>
      </div>
      <div className="flex flex-col gap-2.5 px-[22px] pt-[22px] pb-[26px] leading-normal">
        <div>
          <span className="text-accent">$</span> whoami
        </div>
        <dl className="contents">
          {rows.map((row) => (
            <div key={row.label} className="flex gap-4">
              <dt className="shrink-0 basis-[84px] text-muted">{row.label}</dt>
              <dd className="min-w-0">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <span className="text-accent">$</span>{" "}
          <span
            aria-hidden="true"
            className="inline-block h-[17px] w-[9px] animate-blink bg-ink align-[-3px]"
          />
        </div>
      </div>
    </figure>
  );
}
