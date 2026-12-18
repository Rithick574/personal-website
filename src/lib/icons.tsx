import type { LucideIcon } from "lucide-react";
import { Bot, CandlestickChart, Hexagon, Mail, SquareTerminal } from "lucide-react";
import {
  siAntdesign, siApachekafka, siBootstrap, siBun, siClaude, siClerk, siCloudflare, siCloudinary, siDart,
  siCursor, siDbeaver, siFirebase, siNumpy, siPandas, siRazorpay, siScikitlearn, siVite, siVitest, siWhatsapp, siBuymeacoffee, siZod, siDocker, siDrizzle, siEjs, siElasticsearch, siExpress, siFastapi, siGit,
  siGithub, siGithubactions, siGitlab, siGooglegemini, siHandlebarsdotjs, siHono, siJavascript, siKubernetes, siMobx,
  siMongodb, siMysql, siNestjs, siNextdotjs, siNginx, siNodedotjs, siNotion, siPostgresql, siPostman,
  siPrisma, siPython, siReact, siRedis, siRedux, siRust, siShadcnui, siSocketdotio, siStripe,
  siTailwindcss, siTerraform, siTypeorm, siTypescript, siVercel, siWebrtc, siX,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { site } from "@/content/site";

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

/** Medium's mark: three ellipses (reads better than the wordmark at small sizes). */
export function MediumIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="shrink-0">
      <ellipse cx="6.6" cy="12" rx="6.6" ry="6.6" />
      <ellipse cx="17" cy="12" rx="3.3" ry="6.2" />
      <ellipse cx="22.6" cy="12" rx="1.3" ry="5.6" />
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

/** WhatsApp's logo in WhatsApp green; `mono` follows the text colour instead. */
export function WhatsappIcon({ size = 18, mono = false }: { size?: number; mono?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill={mono ? "currentColor" : "#25D366"} className="shrink-0">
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

/**
 * LinkedIn's official "in" mark in LinkedIn blue. Simple Icons dropped LinkedIn in v9, so the path
 * comes from simple-icons@8.15.0 (CC0). `mono` follows the text colour instead.
 */
const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

export function LinkedinIcon({ size = 18, mono = false }: { size?: number; mono?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill={mono ? "currentColor" : "#0A66C2"} className="shrink-0">
      <path d={LINKEDIN_PATH} />
    </svg>
  );
}

/** Gmail's four-colour "M". */
export function GmailIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="52 42 88 66" width={size} height={size} className="shrink-0">
      <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
    </svg>
  );
}

/** The Gmail logo for a Gmail address, otherwise a plain envelope. */
export function EmailIcon({ size = 18 }: { size?: number }) {
  return site.email?.toLowerCase().endsWith("@gmail.com") ? (
    <GmailIcon size={size} />
  ) : (
    <Mail size={size} strokeWidth={1.7} />
  );
}
