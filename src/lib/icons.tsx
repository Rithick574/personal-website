import type { LucideIcon } from "lucide-react";
import { Bot, CandlestickChart, Hexagon, SquareTerminal } from "lucide-react";
import {
  siAntdesign, siApachekafka, siBootstrap, siBun, siClaude, siClerk, siCloudflare, siCloudinary, siDart,
  siCursor, siDbeaver, siFirebase, siNumpy, siPandas, siRazorpay, siScikitlearn, siVite, siVitest, siWhatsapp, siBuymeacoffee, siZod, siDocker, siDrizzle, siEjs, siElasticsearch, siExpress, siFastapi, siGit,
  siGithub, siGithubactions, siGitlab, siGooglegemini, siHandlebarsdotjs, siHono, siJavascript, siKubernetes, siMobx,
  siMongodb, siMysql, siNestjs, siNextdotjs, siNginx, siNodedotjs, siNotion, siPostgresql, siPostman,
  siPrisma, siPython, siReact, siRedis, siRedux, siRust, siShadcnui, siSocketdotio, siStripe,
  siTailwindcss, siTerraform, siTypeorm, siTypescript, siVercel, siWebrtc, siX,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";

const brands: Record<string, SimpleIcon> = {
  JavaScript: siJavascript, TypeScript: siTypescript, React: siReact, "Next.js": siNextdotjs,
  "Node.js": siNodedotjs, Express: siExpress, NestJS: siNestjs, PostgreSQL: siPostgresql,
  MongoDB: siMongodb, MySQL: siMysql, Redux: siRedux, Docker: siDocker, Kubernetes: siKubernetes, Terraform: siTerraform,
  Kafka: siApachekafka, "Socket.io": siSocketdotio, "Tailwind CSS": siTailwindcss, Git: siGit,
  GitHub: siGithub, Postman: siPostman, DBeaver: siDbeaver, Gemini: siGooglegemini, Claude: siClaude,
  Cursor: siCursor, Stripe: siStripe, Cloudinary: siCloudinary, EJS: siEjs,
  Python: siPython, Rust: siRust, MobX: siMobx, "shadcn/ui": siShadcnui, "Ant Design": siAntdesign,
  Bootstrap: siBootstrap, Bun: siBun, Hono: siHono, FastAPI: siFastapi, Redis: siRedis,
  Elasticsearch: siElasticsearch, Prisma: siPrisma, Drizzle: siDrizzle, TypeORM: siTypeorm,
  Clerk: siClerk, Cloudflare: siCloudflare, Vercel: siVercel, Nginx: siNginx,
  "GitHub Actions": siGithubactions, GitLab: siGitlab, Notion: siNotion,
  "React Native": siReact, WebRTC: siWebrtc, Handlebars: siHandlebarsdotjs, Dart: siDart,
  pandas: siPandas, NumPy: siNumpy, "scikit-learn": siScikitlearn, Vite: siVite, Vitest: siVitest, Zod: siZod,
  Razorpay: siRazorpay, Firebase: siFirebase,
};

/** Brands Simple Icons doesn't ship (trademark removals) get a neutral glyph instead of a logo. */
const glyphs: Record<string, LucideIcon> = { ChatGPT: Bot, "Grok Build": SquareTerminal, Hygraph: Hexagon, "MetaTrader 5": CandlestickChart };

function isDark(hex: string) {
  const n = parseInt(hex, 16);
  const lum = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  return lum < 0.25;
}

/** Brand-coloured logo. Near-black brands switch to the foreground colour in dark mode. */
export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const icon = brands[name];
  const Glyph = glyphs[name];
  if (Glyph) return <Glyph aria-hidden="true" size={size} strokeWidth={1.8} className="shrink-0 text-foreground/80" />;
  if (!icon) {
    // Simple Icons doesn't ship AWS / Azure logos — use a small wordmark instead.
    return (
      <span
        aria-hidden="true"
        style={{ fontSize: Math.max(8, Math.round(size * 0.5)), minWidth: size, height: size }}
        className="inline-flex shrink-0 items-center justify-center font-mono font-bold tracking-tight text-[#0078d4] lowercase dark:text-sky-400"
      >
        {name === "AWS" ? "aws" : name.slice(0, 2)}
      </span>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      style={{ color: `#${icon.hex}` }}
      className={`shrink-0 ${isDark(icon.hex) ? "dark:!text-foreground" : ""}`}
    >
      <path d={icon.path} />
    </svg>
  );
}

export function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={siGithub.path} />
    </svg>
  );
}

export function BuyMeACoffeeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={siBuymeacoffee.path} />
    </svg>
  );
}

export function WhatsappIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={siX.path} />
    </svg>
  );
}

/** Outline "in" mark (Simple Icons no longer ships LinkedIn). */
export function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10.5V16M8 7.75v.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0v3" />
    </svg>
  );
}
