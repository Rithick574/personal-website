// Personal projects. Link repos only — never claim one is deployed or finished.
export type Project = {
  slug: string;
  name: string;
  kind: string;
  repo: string;
  description: string;
  stack: string[];
  /** Shown as a card in "Selected work" on the home page. */
  featured?: { title: string; blurb: string; tags: string[] };
};

export const projects: Project[] = [
  {
    slug: "learnwise",
    name: "LearnWise",
    kind: "e-learning platform",
    repo: "https://github.com/Rithick574/learnwise-server",
    description:
      "A backend split into microservices that talk over Kafka, containerised with Docker and Kubernetes. Real-time features over Socket.io, media on Cloudinary, payments through Stripe.",
    stack: ["React", "TypeScript", "NestJS", "Express", "MongoDB", "Kafka", "Socket.io", "Stripe"],
    featured: {
      title: "LearnWise — an e-learning platform",
      blurb:
        "Microservices that talk over Kafka, real-time features with Socket.io, payments through Stripe, containerised with Docker and Kubernetes.",
      tags: ["React", "NestJS", "Kafka", "MongoDB"],
    },
  },
  {
    slug: "ai-mock-interview",
    name: "AI Mock Interview",
    kind: "AI interview practice",
    repo: "https://github.com/Rithick574/AI-Mock-Interview-App-with-Next-JS",
    description:
      "A Next.js app for practising technical interviews, with AI-generated feedback on answers from the Gemini API.",
    stack: ["Next.js", "JavaScript", "Gemini API"],
  },
  {
    slug: "user-management",
    name: "User Management",
    kind: "MERN · MVC",
    repo: "https://github.com/Rithick574/user_management_mern_reduxjs-toolkit",
    description:
      "A user management app with JWT authentication and Redux Toolkit for state, structured as a monolithic MVC app.",
    stack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Tailwind", "JWT"],
  },
  {
    slug: "e-commerce",
    name: "E-commerce store",
    kind: "server-rendered MVC",
    repo: "https://github.com/Rithick574/E-commerce",
    description:
      "A smartphone store built as a monolithic MVC app, with server-rendered EJS views.",
    stack: ["Node.js", "Express", "MongoDB", "EJS"],
  },
];

export const alsoBuilt = ["OLX clone", "Netflix homepage clone", "MERN to-do app"];
