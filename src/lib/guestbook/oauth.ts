import "server-only";

import { decodeIdToken, GitHub, Google } from "arctic";
import type { NextRequest } from "next/server";
import { gbConfig, type Provider } from "./config";
import type { Session } from "./session";

export const isProvider = (p: string): p is Provider => p === "google" || p === "github";

/** The callback URL registered with each provider: <origin>/api/guestbook/auth/<provider>/callback */
export const callbackUrl = (req: NextRequest, p: Provider) => `${req.nextUrl.origin}/api/guestbook/auth/${p}/callback`;

export function client(req: NextRequest, p: Provider) {
  if (p === "github" && gbConfig.github) return new GitHub(gbConfig.github.id, gbConfig.github.secret, callbackUrl(req, p));
  if (p === "google" && gbConfig.google) return new Google(gbConfig.google.id, gbConfig.google.secret, callbackUrl(req, p));
  return null;
}

const clean = (s: string) => s.replace(/\s+/g, " ").trim().slice(0, 60);

/** Exchange the code for tokens and turn the provider's profile into a session. */
export async function profileFor(req: NextRequest, p: Provider, code: string, verifier: string | null): Promise<Session> {
  if (p === "github") {
    const gh = client(req, "github") as GitHub;
    const tokens = await gh.validateAuthorizationCode(code);
    const res = await fetch("https://api.github.com/user", {
      headers: { Authorization: `Bearer ${tokens.accessToken()}`, "User-Agent": "guestbook", Accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`GitHub profile ${res.status}`);
    const u = (await res.json()) as { id: number; login: string; name: string | null };
    return { sub: `github:${u.id}`, name: clean(u.name || u.login), provider: "github", handle: u.login };
  }

  if (!verifier) throw new Error("Missing PKCE verifier");
  const google = client(req, "google") as Google;
  const tokens = await google.validateAuthorizationCode(code, verifier);
  const claims = decodeIdToken(tokens.idToken()) as { sub: string; name?: string; given_name?: string; email?: string };
  return {
    sub: `google:${claims.sub}`,
    name: clean(claims.name || claims.given_name || "Guest"),
    provider: "google",
    handle: claims.email ?? claims.sub,
  };
}
