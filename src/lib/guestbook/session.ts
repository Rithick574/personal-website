import "server-only";

import { jwtVerify, SignJWT } from "jose";
import type { NextRequest, NextResponse } from "next/server";
import { gbConfig, type Provider } from "./config";

/** Signed, HttpOnly session cookie (HS256 JWT). Nothing about the visitor is stored server-side except their notes. */
export const SESSION_COOKIE = "gb_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export type Session = {
  /** Stable id: "github:<numeric id>" or "google:<sub>". */
  sub: string;
  name: string;
  provider: Provider;
  /** GitHub username or Google email. Only used for the admin check; never stored in the database. */
  handle: string;
};

const key = () => new TextEncoder().encode(gbConfig.secret!);

export const isAdmin = (s: Session | null) => !!s && gbConfig.admins.includes(s.handle.toLowerCase());

export async function getSession(req: NextRequest): Promise<Session | null> {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token || !gbConfig.secret) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    const { sub, name, provider, handle } = payload as Partial<Session>;
    if (!sub || !name || !provider || !handle) return null;
    return { sub, name, provider, handle };
  } catch {
    return null;
  }
}

export async function setSession(res: NextResponse, s: Session) {
  const token = await new SignJWT({ name: s.name, provider: s.provider, handle: s.handle })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(s.sub)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(key());
  res.cookies.set(SESSION_COOKIE, token, cookieOpts(MAX_AGE));
}

export const clearSession = (res: NextResponse) => res.cookies.set(SESSION_COOKIE, "", cookieOpts(0));

export const cookieOpts = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge,
});
