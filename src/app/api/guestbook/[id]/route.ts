import type { NextRequest } from "next/server";
import { deleteEntry, setPinned } from "@/lib/guestbook/db";
import { guard, json, parseId } from "@/lib/guestbook/http";
import { getSession, isAdmin } from "@/lib/guestbook/session";

/** Delete a note: your own, or any note if you're an admin. */
export async function DELETE(req: NextRequest, ctx: RouteContext<"/api/guestbook/[id]">) {
  const blocked = guard(req);
  if (blocked) return blocked;
  const me = await getSession(req);
  if (!me) return json({ error: "unauthorized" }, 401);
  const id = parseId((await ctx.params).id);
  if (id === null) return json({ error: "bad_id" }, 400);
  const ok = await deleteEntry(id, me.sub, isAdmin(me));
  return ok ? json({ ok: true }) : json({ error: "not_found" }, 404);
}

/** Pin or unpin a note (admins only). Body: { pinned: boolean } */
export async function PATCH(req: NextRequest, ctx: RouteContext<"/api/guestbook/[id]">) {
  const blocked = guard(req);
  if (blocked) return blocked;
  const me = await getSession(req);
  if (!isAdmin(me)) return json({ error: "forbidden" }, 403);
  const id = parseId((await ctx.params).id);
  const body = (await req.json().catch(() => null)) as { pinned?: unknown } | null;
  if (id === null || typeof body?.pinned !== "boolean") return json({ error: "bad_request" }, 400);
  const ok = await setPinned(id, body.pinned);
  return ok ? json({ ok: true }) : json({ error: "not_found" }, 404);
}
