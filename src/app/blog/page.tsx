import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <Container className="pt-10">
      <PageHeader title="Blog" description="Thoughts, debugging stories and notes on engineering." />
      <BlogList />
    </Container>
  );
}
