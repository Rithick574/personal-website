import type { Metadata } from "next";
import { Download, ExternalLink, FileText } from "lucide-react";
import { BackLink, Container } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Resume" };

const btn = "inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm font-medium hover:bg-muted";

export default function ResumePage() {
  return (
    <Container className="pt-10">
      <BackLink href="/" label="Back home" />
      <div className="mt-6 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Resume</h1>
          <p className="mt-2 text-muted-foreground">A quick look at my experience, projects, and skills.</p>
        </div>
        {site.resumePdf && (
          <div className="flex gap-2">
            <a href={site.resumePdf} target="_blank" rel="noopener noreferrer" className={btn}>
              Open PDF <ExternalLink size={14} />
            </a>
            <a href={site.resumePdf} download className={btn}>
              Download <Download size={14} />
            </a>
          </div>
        )}
      </div>
      {site.resumePdf ? (
        <iframe
          src={site.resumePdf}
          title={`${site.name} resume`}
          className="h-[80vh] w-full rounded-2xl border-8 border-neutral-900 bg-white"
        />
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-background/60 p-12 text-center">
          <FileText size={28} className="text-muted-foreground" />
          <p className="font-semibold">Resume coming soon</p>
          <p className="text-sm text-muted-foreground">
            In the meantime, find me on{" "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
              LinkedIn
            </a>
            .
          </p>
        </div>
      )}
    </Container>
  );
}
