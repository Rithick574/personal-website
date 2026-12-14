import "server-only";

/**
 * Guestbook configuration, all from environment variables (see .env.example and the README).
 * The guestbook opens when there's a database, a session secret and at least one sign-in provider.
 */
const env = (k: string) => process.env[k]?.trim() || null;

export const gbConfig = {
  databaseUrl: env("DATABASE_URL"),
  secret: env("AUTH_SECRET"),
  google: env("AUTH_GOOGLE_ID") && env("AUTH_GOOGLE_SECRET") ? { id: env("AUTH_GOOGLE_ID")!, secret: env("AUTH_GOOGLE_SECRET")! } : null,
  github: env("AUTH_GITHUB_ID") && env("AUTH_GITHUB_SECRET") ? { id: env("AUTH_GITHUB_ID")!, secret: env("AUTH_GITHUB_SECRET")! } : null,
  /** Who can pin and delete any note: GitHub usernames and/or Google emails, comma-separated. */
  admins: (env("GUESTBOOK_ADMINS") ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean),
};

export type Provider = "google" | "github";

export const providers = () => ({ google: !!gbConfig.google, github: !!gbConfig.github });

export const isConfigured = () => !!(gbConfig.databaseUrl && gbConfig.secret && (gbConfig.google || gbConfig.github));

export const LIMITS = { message: 500, perUserPerDay: 3 };
