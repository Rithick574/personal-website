import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar } from "lucide-react";
import { BackLink, Container } from "@/components/ui";
import { posts } from "@/content/blog";

export const dynamicParams = false;
// Static export needs at least one param; "_" renders a 404 until real posts exist.
export const generateStaticParams = () => (posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_" }]);

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title ?? "Blog", description: post?.description };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <Container className="pt-10">
      <BackLink href="/blog" label="Back to blog" />
      <h1 className="mt-6 text-3xl font-bold tracking-tight">{post.title}</h1>
      <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Calendar size={14} />
        {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
      </p>
      <article className="mt-10 flex flex-col gap-4 leading-relaxed text-muted-foreground">
        {post.body.map((b, i) =>
          b.startsWith("## ") ? (
            <h2 key={i} className="mt-6 text-xl font-bold text-foreground">
              {b.slice(3)}
            </h2>
          ) : (
            <p key={i}>{b}</p>
          ),
        )}
      </article>
    </Container>
  );
}
