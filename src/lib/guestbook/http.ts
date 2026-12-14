import "server-only";

import { NextResponse, type NextRequest } from "next/server";
import { isConfigured } from "./config";

export const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Mutations must come from this site (the session cookie is SameSite=Lax, this is the second layer). */
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.nextUrl.host;
  } catch {
    return false;
  }
}

/** Common guard for mutating endpoints. Returns an error response, or null to continue. */
export function guard(req: NextRequest): NextResponse | null {
  if (!isConfigured()) return json({ error: "not_configured" }, 503);
  if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
  return null;
}

export const parseId = (raw: string) => (/^\d{1,15}$/.test(raw) ? Number(raw) : null);
