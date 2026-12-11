// All drafts for now. Later each becomes /notes/[slug] from MDX.
export const topics = ["All", "Debugging", "Node.js", "Databases", "Experiments"] as const;
export type Topic = Exclude<(typeof topics)[number], "All">;

export type Note = {
  slug: string;
  /** null while the note is a draft — shown as [DRAFT]. */
  date: string | null;
  topic: Topic;
  title: string;
  blurb: string;
};

export const notes: Note[] = [
  {
    slug: "uptime-monitor-cried-wolf",
    date: null,
    topic: "Debugging",
    title: "Why our uptime monitor cried wolf",
    blurb: "Idle CPU throttling on Azure Container Apps, infrequent polling, and the app-side fixes that stopped the false alerts.",
  },
  {
    slug: "streaming-excel-piscina",
    date: null,
    topic: "Node.js",
    title: "Streaming big Excel files with Piscina workers",
    blurb: "Keeping large uploads off the main thread with streams and a worker pool.",
  },
  {
    slug: "worker-dies-mid-file",
    date: null,
    topic: "Node.js",
    title: "When a worker dies mid-file",
    blurb: "Recovering jobs and cleaning up resources after a worker fails.",
  },
  {
    slug: "query-plan-before-index",
    date: null,
    topic: "Databases",
    title: "Read the query plan before you add an index",
    blurb: "What I look at in PostgreSQL before reaching for an index.",
  },
  {
    slug: "keepalive-timers-unref",
    date: null,
    topic: "Node.js",
    title: "Keepalive timers that don't block shutdown",
    blurb: "setInterval, .unref(), and why the difference matters in a long-running service.",
  },
  {
    slug: "building-with-ai-agents",
    date: null,
    topic: "Experiments",
    title: "Building with AI coding agents",
    blurb: "What changes when Claude Code and Cursor are part of everyday work.",
  },
];
