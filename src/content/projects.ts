export type Project = {
  slug: string;
  name: string;
  kind: "Personal project" | "Professional project" | "Client project";
  status: { label: string; tone: "green" | "amber" | "gray" };
  repo: string | null;
  live: string | null;
  image: string | null; // screenshot in public/images/projects
  summary: string;
  stack: string[];
  overview: string[];
  features: { title: string; body: string }[];
  stackTable: { area: string; tech: string }[];
};

export const projects: Project[] = [
  {
    slug: "learnwise",
    name: "LearnWise",
    kind: "Personal project",
    status: { label: "Live", tone: "green" },
    repo: "https://github.com/Rithick574/learnwise-server",
    live: "https://learnwise-client.vercel.app/",
    image: "/images/projects/learnwise.jpg",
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
    slug: "nalkera",
    name: "Nalkera Foodco",
    kind: "Client project",
    status: { label: "Live", tone: "green" },
    repo: null,
    live: "https://nalkera.com/",
    image: "/images/projects/nalkera.jpg",
    summary:
      "Brand website for Nalkera Foodco, a coconut oil producer from Poochol, Kerala, covering the products, the brand story, ordering and contact.",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    overview: [
      "Nalkera Foodco makes coconut oil in Poochol, Kerala. I built their brand website to present the product and make it easy for customers to get in touch and order.",
      "It's a Next.js site styled with Tailwind CSS, prerendered and served from Vercel.",
    ],
    features: [
      { title: "Brand storytelling", body: "Home, About Us and Our Story pages built around the brand's Kerala roots." },
      { title: "Products and ordering", body: "Product pages and an order section that point customers to a direct enquiry." },
      { title: "Contact on WhatsApp", body: "Enquiries go straight to WhatsApp or a phone call." },
      { title: "Fast and static", body: "Pages are prerendered and cached on Vercel's edge." },
    ],
    stackTable: [
      { area: "Frontend", tech: "Next.js, React, Tailwind CSS" },
      { area: "Hosting", tech: "Vercel" },
    ],
  },
  {
    slug: "ai-mock-interview",
    name: "AI Mock Interview",
    kind: "Personal project",
    status: { label: "Live", tone: "green" },
    repo: "https://github.com/Rithick574/AI-Mock-Interview-App-with-Next-JS",
    live: "https://ai-mock-interview.vercel.app/",
    image: "/images/projects/ai-mock-interview.jpg",
    summary:
      "A Next.js app for practising interviews: answer on camera, speak your answers, and get AI feedback on each one from the Gemini API.",
    stack: ["Next.js", "React", "Gemini", "Clerk", "PostgreSQL", "Drizzle", "Tailwind CSS", "shadcn/ui"],
    overview: [
      "AI Mock Interview is a Next.js app for practising interviews.",
      "Gemini generates the questions and rates each answer. You answer out loud with your webcam on, speech is converted to text, and sign-in is handled by Clerk. Interviews and feedback are stored in Postgres (Neon) through Drizzle ORM.",
    ],
    features: [
      { title: "AI-generated interviews", body: "Questions are generated with the Gemini API for the role and experience you enter." },
      { title: "Answer out loud", body: "Webcam preview and speech-to-text, so answers are spoken rather than typed." },
      { title: "Feedback on every answer", body: "Gemini rates each answer and suggests how to improve it." },
      { title: "Accounts and history", body: "Clerk authentication, with past interviews and feedback saved per user." },
    ],
    stackTable: [
      { area: "App", tech: "Next.js, React, Tailwind CSS, shadcn/ui" },
      { area: "AI", tech: "Gemini API" },
      { area: "Auth", tech: "Clerk" },
      { area: "Data", tech: "PostgreSQL (Neon), Drizzle ORM" },
      { area: "Hosting", tech: "Vercel" },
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
