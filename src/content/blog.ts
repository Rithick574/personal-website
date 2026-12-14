export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO, e.g. "2026-12-20"
  tags: string[];
  /** Paragraphs. Use "## " at the start of a string for a heading. */
  body: string[];
};

// No posts yet. Add one here and it appears on the home page and /blog.
export const posts: Post[] = [];
