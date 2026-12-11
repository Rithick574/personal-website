/** A paragraph with an optional "still to fill in" marker rendered muted. */
export type Para = { text: string; todo?: string };

export type CaseStudy = {
  id: string; // "CS-01"
  title: string;
  problem: Para;
  approach: Para;
  approachLabel?: string; // defaults to "APPROACH"
  stack: string[];
  /** Shown as a card in "Selected work" on the home page. */
  featured?: { blurb: string; tags: string[] };
};

// NuvemRx work. Keep confidential details out: no internal names, acronyms,
// vendors or metrics that haven't been confirmed.
export const caseStudies: CaseStudy[] = [
  {
    id: "CS-01",
    title: "Streaming large Excel files through a worker pool",
    problem: {
      text: "Large spreadsheet uploads had to be processed without blocking the Node.js event loop or holding whole workbooks in memory.",
    },
    approach: {
      text: "Stream rows instead of loading the file, and run the heavy parsing in a Piscina worker pool. Recover jobs when a worker fails mid-file, and clean up temp files and handles so nothing leaks.",
    },
    stack: ["Node.js", "streams", "Piscina", "worker_threads"],
    featured: {
      blurb:
        "Row-by-row streaming plus Piscina workers keep big uploads off the main thread, with recovery and cleanup when a worker fails.",
      tags: ["Node.js", "streams", "Piscina"],
    },
  },
  {
    id: "CS-02",
    title: "Tuning PostgreSQL queries and indexes",
    problem: {
      text: "Queries that slowed down as the data grew.",
      todo: "[ADD: which screens or jobs felt it]",
    },
    approach: {
      text: "Read the query plans to find the real bottleneck, then optimised the slow queries and added targeted indexes.",
      todo: "[ADD SPECIFICS]",
    },
    stack: ["PostgreSQL", "query plans", "indexing", "DBeaver"],
    featured: {
      blurb:
        "Reading query plans first, then fixing the slow paths with better queries and targeted indexes.",
      tags: ["PostgreSQL", "indexing", "query plans"],
    },
  },
  {
    id: "CS-03",
    title: "Keeping healthcare submission data clean",
    problem: {
      text: "Healthcare data submissions have to be accurate — duplicate or inconsistent records can't slip through.",
    },
    approach: {
      text: "Integrity checks and deduplication before data goes out, alongside work on healthcare data integrations and reporting.",
      todo: "[ADD SPECIFICS]",
    },
    stack: ["Node.js", "PostgreSQL", "data integrity"],
  },
  {
    id: "CS-04",
    title: "False alerts from idle containers",
    problem: {
      text: "An external uptime monitor kept flagging healthy services as slow or down, across a large fleet on Azure Container Apps.",
    },
    approachLabel: "ROOT CAUSE & APPROACH",
    approach: {
      text: "Idle containers get CPU-throttled, and infrequent polls kept landing on the slow first request. The monitor couldn't change, so the fixes had to live in the app.",
    },
    stack: [
      "keepalive · setInterval + .unref()",
      "liveness probes",
      "/health registered first",
      "lazy init → startup",
    ],
  },
];

export const alsoAtWork = [
  "upload performance investigations",
  "Azure production investigations",
  "frontend and backend features",
  "pull request reviews",
  "working with QA",
];
