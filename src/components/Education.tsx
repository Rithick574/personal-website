import { GraduationCap } from "lucide-react";
import type { Education as Edu } from "@/content/education";

export function Education({ items }: { items: Edu[] }) {
  return (
    <ul className="flex flex-col gap-6">
      {items.map((e) => (
        <li key={e.qualification} className="flex gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-muted text-muted-foreground">
            <GraduationCap size={19} />
          </span>
          <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-6 gap-y-0.5">
            <div className="flex flex-col gap-0.5">
              <h3 className="font-semibold">{e.qualification}</h3>
              {e.field && <p className="text-sm text-muted-foreground">{e.field}</p>}
              {e.institution && <p className="text-sm text-muted-foreground">{e.institution}</p>}
            </div>
            {e.period && <span className="text-sm text-muted-foreground">{e.period}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}
