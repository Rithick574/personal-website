import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { BlogList } from "@/components/BlogList";
import { Container, PageHeader } from "@/components/ui";
import { site } from "@/content/site";
import { MediumIcon } from "@/lib/icons";
import { getAllPosts } from "@/lib/medium";

export const metadata: Metadata = {
  title: "Blog",
  description: `Debugging stories and engineering notes by ${site.name}, including articles from Medium.`,
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  return (
    <Container className="pt-10">
      <PageHeader title="Blog" description="Thoughts, debugging stories and notes on engineering." />
      {site.medium && (
        <a
          href={site.medium}
          target="_blank"
          rel="noopener noreferrer"
          className="-mt-4 mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <MediumIcon size={14} /> Follow me on Medium <ArrowUpRight size={13} />
        </a>
      )}
      <BlogList posts={posts} />
    </Container>
  );
}
