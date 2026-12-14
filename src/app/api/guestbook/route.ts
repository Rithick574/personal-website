import type { NextRequest } from "next/server";
import { isConfigured, LIMITS, providers } from "@/lib/guestbook/config";
import { createEntry, listEntries, postsToday } from "@/lib/guestbook/db";
import { guard, json } from "@/lib/guestbook/http";
import { getSession, isAdmin } from "@/lib/guestbook/session";

export const dynamic = "force-dynamic";

/** Notes plus who's signed in. Never fails hard: an unconfigured guestbook just reports `configured: false`. */
export async function GET(req: NextRequest) {
  if (!isConfigured()) return json({ configured: false, providers: providers(), me: null, entries: [] });
  const me = await getSession(req);
  try {
    const entries = await listEntries(me?.sub ?? null);
    return json({
      configured: true,
      providers: providers(),
      me: me && { name: me.name, provider: me.provider, admin: isAdmin(me) },
      entries,
      limits: LIMITS,
    });
  } catch (e) {
    console.error("[guestbook] list failed", e);
    return json({ error: "unavailable" }, 503);
  }
}

export async function POST(req: NextRequest) {
  const blocked = guard(req);
  if (blocked) return blocked;
  const me = await getSession(req);
  if (!me) return json({ error: "unauthorized" }, 401);

  const body = (await req.json().catch(() => null)) as { message?: unknown } | null;
  const message = typeof body?.message === "string" ? body.message.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() : "";
  if (!message) return json({ error: "empty" }, 400);
  if (message.length > LIMITS.message) return json({ error: "too_long" }, 400);

  try {
    if ((await postsToday(me.sub)) >= LIMITS.perUserPerDay && !isAdmin(me)) return json({ error: "rate_limited" }, 429);
    await createEntry(me.sub, me.name, message);
    return json({ ok: true }, 201);
  } catch (e) {
    console.error("[guestbook] create failed", e);
    return json({ error: "unavailable" }, 503);
  }
}
