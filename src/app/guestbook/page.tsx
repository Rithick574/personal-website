import type { Metadata } from "next";
import { PenLine } from "lucide-react";
import { Giscus } from "@/components/Giscus";
import { Container, PageHeader } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Guestbook" };

export default function GuestbookPage() {
  return (
    <Container className="pt-10">
      <PageHeader
        title="Guestbook"
        description="Glad you're here. Leave a note and make yourself part of this little space."
        back={{ href: "/", label: "Back to home" }}
      />
      {site.giscus ? (
        <Giscus />
      ) : (
        <div className="flex items-center gap-3 rounded-2xl border bg-background p-5 text-sm text-muted-foreground">
          <PenLine size={16} />
          The guestbook opens soon — sign-in with GitHub is on its way.
        </div>
      )}
    </Container>
  );
}
