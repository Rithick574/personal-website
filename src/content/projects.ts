export type Project = {
  slug: string;
  name: string;
  kind: "Personal project" | "Professional project" | "Client project" | "Collaborative project";
  status: { label: string; tone: "green" | "amber" | "gray" };
  repo: string | null;
  live: string | null;
  image: string | null; // screenshot in public/images/projects
  /** CSS object-position for the cropped card image (default "top"), e.g. "24% top" to keep a logo on the left in view. */
  imagePosition?: string;
  /** true when `image` is an illustration rather than a real screenshot (shows an "Illustration" tag). */
  mockup?: boolean;
  summary: string;
  stack: string[];
  overview: string[];
  features: { title: string; body: string }[];
  stackTable: { area: string; tech: string }[];
};

export const projects: Project[] = [
  {
    slug: "bhagyarekha",
    name: "BhagyaRekha",
    kind: "Personal project",
    status: { label: "In development", tone: "amber" },
    repo: "https://github.com/Rithick574/bhagyarekha",
    live: null,
    image: "/images/projects/bhagyarekha.jpg",
    summary:
      "A Kerala lottery results web app: check results, scan the barcode on a ticket to check it instantly, browse past draws, and get last-digit predictions for the lower prizes based on a year of previous results.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "TypeScript", "Tailwind CSS", "Docker"],
    overview: [
      "BhagyaRekha is an independent web app for Kerala lottery results (not an official government service). People can look up results, check a ticket by typing its number or scanning the barcode printed on it, and browse past draws by lottery, date and draw code.",
      "It also has a prediction feature: it looks at roughly a year of previous results and suggests likely last digits for the lower prize tiers. They're statistical guesses, not guarantees.",
      "It's a TypeScript monorepo: a Next.js web app and a NestJS API on PostgreSQL, with shared Zod contracts that generate the OpenAPI spec, and tests in Vitest and Playwright.",
    ],
    features: [
      { title: "Scan to check", body: "Point the camera at the barcode on a ticket and it's checked against the published results — no typing." },
      { title: "Results and history", body: "Latest results, plus every recorded draw filterable by lottery, date range and draw code." },
      { title: "Last-digit predictions", body: "Analyses about a year of past results to suggest likely last digits for the lower prizes." },
      { title: "Bilingual and accessible", body: "English and Malayalam, with adjustable text size." },
      { title: "Admin publishing", body: "Results are imported with a preview, reviewed and published atomically, with corrections and an audit trail." },
    ],
    stackTable: [
      { area: "Web", tech: "Next.js, React, Tailwind CSS" },
      { area: "API", tech: "NestJS, TypeORM" },
      { area: "Data", tech: "PostgreSQL" },
      { area: "Contracts", tech: "Zod, OpenAPI" },
      { area: "Testing", tech: "Vitest, Playwright, axe" },
      { area: "Infrastructure", tech: "Docker, pnpm workspaces" },
    ],
  },
  {
    slug: "learnwise",
    name: "LearnWise",
    kind: "Personal project",
    status: { label: "Live", tone: "green" },
    repo: "https://github.com/Rithick574/learnwise-server",
    live: "https://learnwise-client.vercel.app/",
    image: "/images/projects/learnwise.jpg",
    imagePosition: "24% top",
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
    slug: "xauusd-bot",
    name: "XAUUSD Forex Bot",
    kind: "Personal project",
    status: { label: "On GitHub", tone: "gray" },
    repo: "https://github.com/Rithick574/XAUUSD-bot-forex",
    live: null,
    image: "/images/projects/xauusd-bot.jpg",
    mockup: true,
    summary:
      "An automated gold (XAUUSD) trading bot for MetaTrader 5 with a 58% success rate: EMA crossovers confirmed by an ADX trend filter, ATR-based stops, and a machine-learning filter that skips weak setups.",
    stack: ["Python", "MetaTrader 5", "pandas", "NumPy", "scikit-learn"],
    overview: [
      "A trend-following bot for gold (XAUUSD) that trades through the MetaTrader 5 terminal from Python.",
      "Entries come from an EMA crossover confirmed by an ADX trend filter. Each trade gets an ATR-based stop-loss and take-profit, and position size is a fixed percentage of the account at risk.",
      "On top of the rules sits a machine-learning filter: a gradient-boosting model trained on past crossovers scores each new signal and vetoes the ones that look like losers. It never invents trades. The bot is meant to be backtested and run on a demo account first — trading carries real risk.",
    ],
    features: [
      { title: "Trend-following strategy", body: "EMA crossover entries, confirmed by ADX so it stays out of choppy markets." },
      { title: "Risk management", body: "ATR-based stop and target on every trade, % risk position sizing, one position at a time, early exit on an opposite cross." },
      { title: "ML signal filter", body: "Gradient boosting scores each crossover; training reports whether the filter actually beats taking every trade." },
      { title: "Backtesting", body: "Replays historical bars with the same features used live, so there's no train/serve skew." },
    ],
    stackTable: [
      { area: "Language", tech: "Python" },
      { area: "Trading", tech: "MetaTrader 5 (Python API)" },
      { area: "Data", tech: "pandas, NumPy" },
      { area: "Machine learning", tech: "scikit-learn (gradient boosting), joblib" },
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
    slug: "monis-foods",
    name: "Monis Foods",
    kind: "Collaborative project",
    status: { label: "Live", tone: "green" },
    repo: "https://github.com/Rithick574/Monisfoods_frontend",
    live: "https://monis-food.vercel.app/",
    image: "/images/projects/monis-foods.jpg",
    mockup: true,
    summary:
      "A meal booking app for a Chennai restaurant that supplies breakfast and lunch to hostels and PGs. A friend's project that I helped build.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Redux", "Tailwind CSS", "Razorpay", "Firebase", "Cloudinary"],
    overview: [
      "Monis Foods is a food ordering and meal booking website for a Chennai-based restaurant owner who supplies meals to hostels and PGs. It's my friend's project; I helped build it.",
      "The frontend is React (Vite) with Redux Toolkit and Tailwind CSS. The backend is a Node.js and Express API on MongoDB, with Razorpay for payments.",
    ],
    features: [
      { title: "Meal booking", body: "Customers book breakfast, lunch and other meals for delivery to their hostel or PG." },
      { title: "Online payments", body: "Payments through Razorpay." },
      { title: "Sign-in", body: "Google sign-in and phone OTP verification." },
      { title: "Emails and PDFs", body: "Emails sent with Nodemailer and PDFs generated with PDFKit." },
    ],
    stackTable: [
      { area: "Frontend", tech: "React (Vite), Redux Toolkit, Tailwind CSS" },
      { area: "Backend", tech: "Node.js, Express, JWT" },
      { area: "Data", tech: "MongoDB (Mongoose)" },
      { area: "Services", tech: "Razorpay, Firebase, Cloudinary, Nodemailer" },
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
    mockup: true,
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
];

/** Shown on the home page, in this order. "Show all projects" links to /projects, which lists every project above. */
export const featuredSlugs = ["nalkera", "learnwise"];
export const featuredProjects = featuredSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is Project => Boolean(p));
