import type { Metadata } from "next";
import { AskAgent } from "@/components/AskAgent";
import { Info } from "lucide-react";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Ask",
  description: "Ask an AI assistant about Rithick's experience, projects and stack, answered from this portfolio.",
};

export default function AskPage() {
  return (
    <Container className="pt-10">
      <PageHeader
        title="Ask me anything"
        description="Skip the scrolling. My AI assistant knows my experience, the projects I've built and the stack I use, so ask it whatever you'd like to know."
      />
      <AskAgent />
      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <Info size={13} className="mt-0.5 shrink-0" />
        <span>Answers are AI-generated from this site&apos;s content and can be wrong. For anything important, reach out directly.</span>
      </p>
    </Container>
  );
}
