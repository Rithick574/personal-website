export type Experience = {
  slug: string;
  company: string;
  monogram: string;
  logo: string | null;
  url: string | null;
  role: string;
  period: string;
  /** Role history at this company, newest first — shown when someone was promoted. */
  roles?: { title: string; period: string }[];
  employment: string; // e.g. "Full-time"
  location: string; // company location
  workMode: string; // e.g. "Remote"
  current: boolean;
  points: string[];
  stack: string[];
  highlights?: { title: string; problem: string; approach: string }[];
};

export const experiences: Experience[] = [
  {
    slug: "nuvemrx",
    company: "NuvemRx",
    monogram: "N",
    logo: "/images/logos/nuvemrx.png",
    url: null,
    role: "Full Stack Developer",
    period: "Aug 2025 – Present",
    roles: [
      { title: "Full Stack Developer", period: "Dec 2026 – Present" },
      { title: "Jr. Full Stack Developer", period: "Aug 2025 – Dec 2026" },
    ],
    employment: "Full-time",
    location: "Sharon Hill, Pennsylvania, United States",
    workMode: "Remote",
    current: true,
    points: [
      "Work across the stack on a healthcare platform, building frontend and backend features end to end with React and NestJS.",
      "Process large Excel uploads with Node.js streams and a Piscina worker pool, with job recovery and resource cleanup when a worker fails.",
      "Optimise PostgreSQL queries and indexes, reading query plans first to find the real bottleneck.",
      "Build healthcare data integrations and reporting, with integrity checks and deduplication on submission data.",
      "Investigate Azure production issues and upload performance, and ship app-side fixes for false monitoring alerts on Azure Container Apps.",
      "Review pull requests and work with QA from development through testing.",
    ],
    stack: ["JavaScript", "React", "NestJS", "Node.js", "Express", "PostgreSQL", "Azure", "Docker", "Git", "GitHub", "DBeaver", "Postman"],
    highlights: [
      {
        title: "Streaming large Excel files through a worker pool",
        problem:
          "Large spreadsheet uploads had to be processed without blocking the Node.js event loop or holding whole workbooks in memory.",
        approach:
          "Stream rows instead of loading the file, and run the heavy parsing in a Piscina worker pool. Recover jobs when a worker fails mid-file, and clean up temp files and handles so nothing leaks.",
      },
      {
        title: "False alerts from idle containers",
        problem:
          "An external uptime monitor kept flagging healthy services as slow or down, across a large fleet on Azure Container Apps.",
        approach:
          "Idle containers get CPU-throttled, and infrequent polls kept landing on the slow first request. The monitor couldn't change, so the fixes lived in the app: keepalive timers with setInterval + .unref(), liveness probes, /health registered first, and lazy init moved to startup.",
      },
      {
        title: "Tuning PostgreSQL queries and indexes",
        problem: "Queries that slowed down as the data grew.",
        approach: "Read the query plans to find the real bottleneck, then optimised the slow queries and added targeted indexes.",
      },
      {
        title: "Keeping healthcare submission data clean",
        problem: "Healthcare data submissions have to be accurate — duplicate or inconsistent records can't slip through.",
        approach: "Integrity checks and deduplication before data goes out, alongside work on healthcare data integrations and reporting.",
      },
    ],
  },
  {
    slug: "louvir",
    company: "Louvir",
    monogram: "L",
    logo: "/images/logos/louvir.png",
    url: null,
    role: "Jr. Full Stack Developer",
    period: "Dec 2024 – Aug 2025",
    employment: "Full-time",
    location: "Chicago, Illinois, United States",
    workMode: "Remote",
    current: false,
    // TODO(Rithick): add what you worked on here — LinkedIn only lists the skills (AWS, PostgreSQL +4).
    points: [
      "Joined as a junior full stack developer, building features across the frontend and backend.",
      "Worked with PostgreSQL and services on AWS.",
    ],
    stack: ["JavaScript", "React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    slug: "freelance",
    company: "Freelance & personal projects",
    monogram: "F",
    logo: null,
    url: null,
    role: "Full Stack Developer",
    period: "Before Dec 2024", // TODO(Rithick): add the start, e.g. "Jun 2023 – Nov 2024"
    employment: "Self-employed",
    location: "Kerala, India",
    workMode: "Remote",
    current: false,
    // TODO(Rithick): name a few freelance projects/clients if you can share them.
    points: [
      "Took on multiple freelance projects, building full stack web applications end to end.",
      "Built personal projects to go deeper: a microservices e-learning platform on Kafka and Kubernetes, an AI mock-interview app on the Gemini API, a MERN user management app and a server-rendered e-commerce store.",
    ],
    stack: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express", "MongoDB", "Kafka", "Docker", "Gemini"],
  },
];
