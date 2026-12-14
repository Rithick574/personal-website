import type { Metadata } from "next";
import { Guestbook } from "@/components/Guestbook";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Guestbook" };

export default function GuestbookPage() {
  return (
    <Container className="pt-10">
      <PageHeader
        title="Guestbook"
        description="Glad you're here. Leave a note and make yourself part of this little space."
        back={{ href: "/", label: "Back to home" }}
      />
      <Guestbook />
    </Container>
  );
}
