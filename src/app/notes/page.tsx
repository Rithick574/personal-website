import type { Metadata } from "next";
import { NotesList } from "@/components/NotesList";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Notes",
  description: "Engineering learnings, debugging stories and experiments from building software.",
};

export default function NotesPage() {
  return (
    <>
      <PageIntro eyebrow="// notes" title="Notes" className="pb-10">
        Engineering learnings, debugging stories and experiments from building software. Everything
        below is a draft for now.
      </PageIntro>
      <NotesList />
    </>
  );
}
