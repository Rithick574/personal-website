import { ExternalLink } from "lucide-react";
import { siUdemy } from "simple-icons";
import type { Certification } from "@/content/certifications";

function IssuerLogo({ cert }: { cert: Certification }) {
  const base = "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted";
  if (cert.logo) {
    return (
      <span className={base}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cert.logo} alt="" className="size-full object-cover" />
      </span>
    );
  }
  if (cert.issuer === "Udemy") {
    return (
      <span className={base}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill={`#${siUdemy.hex}`} aria-hidden="true">
          <path d={siUdemy.path} />
        </svg>
      </span>
    );
  }
  return <span className={`${base} font-mono text-[11px] font-bold`}>{cert.issuer.match(/\(([^)]+)\)/)?.[1] ?? cert.issuer[0]}</span>;
}

export function Certifications({ items }: { items: Certification[] }) {
  return (
    <ul className="flex flex-col gap-6">
      {items.map((c) => (
        <li key={c.title} className="flex gap-4">
          <IssuerLogo cert={c} />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-sm text-muted-foreground">{c.issuer}</p>
            <p className="text-sm text-muted-foreground">Issued {c.issued}</p>
            {c.credentialId && <p className="truncate font-mono text-xs text-muted-foreground">Credential ID {c.credentialId}</p>}
            {c.url && (
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium hover:bg-muted"
              >
                Show credential <ExternalLink size={12} />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
