export type Project = {
  slug: string;
  name: string;
  kind: "Personal project" | "Professional project";
  status: { label: string; tone: "green" | "amber" | "gray" };
  repo: string | null;
  live: string | null;
  image: string | null; // TODO(Rithick): screenshot in public/images/projects
  summary: string;
  stack: string[];
  overview: string[];
  features: { title: string; body: string }[];
  stackTable: { area: string; tech: string }[];
};

// Link repos only — nothing here is claimed as deployed.
export const projects: Project[] = [
  {
    slug: "learnwise",
    name: "LearnWise",
    kind: "Personal project",
    status: { label: "On GitHub", tone: "gray" },
    repo: "https://github.com/Rithick574/learnwise-server",
    live: null,
    image: null,
    summary:
      "An e-learning platform with a backend split into microservices that talk over Kafka, real-time features over Socket.io and payments through Stripe.",
    stack: ["React", "TypeScript", "NestJS", "Express", "MongoDB", "Kafka", "Socket.io", "Stripe", "Docker", "Kubernetes"],
    overview: [
      "LearnWise is an e-learning platform I built to learn how a microservices backend fits together.",
      "Services communicate over Kafka, the app is containerised with Docker and orchestrated with Kubernetes, and real-time features run over Socket.io.",
    ],
    features: [
      { title: "Microservices over Kafka", body: "The backend is split into services that exchange events over Kafka instead of calling each other directly." },
      { title: "Real-time features", body: "Live updates and messaging over Socket.io." },
      { title: "Media and payments", body: "Course media stored on Cloudinary, payments handled through Stripe." },
      { title: "Containerised", body: "Each service runs in Docker, with Kubernetes for orchestration." },
    ],
    stackTable: [
      { area: "Frontend", tech: "React, TypeScript" },
      { area: "Backend", tech: "NestJS, Express, Kafka, Socket.io" },
      { area: "Data", tech: "MongoDB" },
      { area: "Services", tech: "Stripe, Cloudinary" },
      { area: "Infrastructure", tech: "Docker, Kubernetes" },
    ],
  },
  {
    slug: "ai-mock-interview",
    name: "AI Mock Interview",
    kind: "Personal project",
    status: { label: "On GitHub", tone: "gray" },
    repo: "https://github.com/Rithick574/AI-Mock-Interview-App-with-Next-JS",
    live: null,
    image: null,
    summary: "A Next.js app for practising technical interviews, with AI-generated feedback on answers from the Gemini API.",
    stack: ["Next.js", "JavaScript", "Gemini"],
    overview: [
      "AI Mock Interview is a Next.js app for practising technical interviews.",
      "Answers are sent to the Gemini API, which returns feedback on each response.",
    ],
    features: [
      { title: "Interview practice", body: "Work through interview questions in the browser." },
      { title: "AI feedback", body: "Feedback on each answer generated with the Gemini API." },
    ],
    stackTable: [
      { area: "App", tech: "Next.js, JavaScript" },
      { area: "AI", tech: "Gemini API" },
    ],
  },
  {
    slug: "user-management",
    name: "User Management",
    kind: "Personal project",
    status: { label: "On GitHub", tone: "gray" },
    repo: "https://github.com/Rithick574/user_management_mern_reduxjs-toolkit",
    live: null,
    image: null,
    summary: "A MERN user management app with JWT authentication and Redux Toolkit for state, structured as a monolithic MVC app.",
    stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    overview: [
      "A user management app built on the MERN stack, structured as a monolithic MVC application.",
      "Authentication uses JWT, and client state is managed with Redux Toolkit.",
    ],
    features: [
      { title: "JWT authentication", body: "Token-based sign-in and protected routes." },
      { title: "State with Redux Toolkit", body: "Client state managed with Redux Toolkit slices." },
      { title: "MVC structure", body: "A single Express app organised into models, views and controllers." },
    ],
    stackTable: [
      { area: "Frontend", tech: "React, Redux Toolkit, Tailwind CSS" },
      { area: "Backend", tech: "Node.js, Express, JWT" },
      { area: "Data", tech: "MongoDB" },
    ],
  },
  {
    slug: "e-commerce",
    name: "E-commerce Store",
    kind: "Personal project",
    status: { label: "On GitHub", tone: "gray" },
    repo: "https://github.com/Rithick574/E-commerce",
    live: null,
    image: null,
    summary: "A smartphone store built as a monolithic MVC app, with server-rendered EJS views.",
    stack: ["Node.js", "Express", "MongoDB", "EJS"],
    overview: [
      "An online smartphone store built as a monolithic MVC app.",
      "Pages are rendered on the server with EJS templates.",
    ],
    features: [
      { title: "Server-rendered views", body: "EJS templates rendered by Express." },
      { title: "MVC structure", body: "Models, views and controllers in a single Node.js app." },
    ],
    stackTable: [
      { area: "Backend", tech: "Node.js, Express" },
      { area: "Views", tech: "EJS" },
      { area: "Data", tech: "MongoDB" },
    ],
  },
];
