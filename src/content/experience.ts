// `null` = placeholder still to fill in (shown muted on the page).
export const nuvemrx = {
  company: "NuvemRx",
  /** TODO(Rithick): job title. */
  title: null as string | null,
  /** TODO(Rithick): start date, e.g. "Mar 2024". */
  start: null as string | null,
  product: "Louvir platform",
  summary:
    "I work across the stack on Louvir: features on the frontend and backend, plus the data processing and production work that keeps the platform reliable.",
  groups: [
    {
      title: "Backend & data",
      items: [
        "Large Excel file processing with streams and Piscina workers",
        "Worker failure recovery and resource cleanup",
        "PostgreSQL query optimisation and indexing",
        "Healthcare data integrations and reporting",
        "Submission data integrity and deduplication",
      ],
    },
    {
      title: "Reliability & infra",
      items: [
        "Azure infrastructure and production issue investigations",
        "Upload performance investigations",
        "App-side fixes for false monitoring alerts on Azure Container Apps",
      ],
    },
    {
      title: "Product & team",
      items: [
        "Frontend and backend feature development",
        "Pull request reviews",
        "Working with QA from development through testing",
      ],
    },
  ],
};

export const learning = {
  title: "Learning by building",
  /** TODO(Rithick): years for this period. */
  from: null as string | null,
  to: null as string | null,
  summary:
    "I taught myself full-stack JavaScript one project at a time — a server-rendered e-commerce store, a MERN user management app, a microservices e-learning platform and an AI interview app.",
};

/** TODO(Rithick): fill all four. */
export const education = {
  degree: null as string | null, // e.g. "B.Tech in Computer Science"
  institution: null as string | null,
  place: null as string | null,
  year: null as string | null,
};
