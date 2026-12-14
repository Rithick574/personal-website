import type { Metadata } from "next";
import { Certifications } from "@/components/Certifications";
import { Container, PageHeader } from "@/components/ui";
import { certifications } from "@/content/certifications";

export const metadata: Metadata = { title: "Licenses & Certifications" };

export default function CertificationsPage() {
  return (
    <Container className="pt-10">
      <PageHeader
        title="Licenses & Certifications"
        description={`${certifications.length} credentials I've earned along the way.`}
      />
      <Certifications items={certifications} />
    </Container>
  );
}
