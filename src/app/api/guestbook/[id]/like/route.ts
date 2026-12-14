import type { NextRequest } from "next/server";
import { toggleLike } from "@/lib/guestbook/db";
import { guard, json, parseId } from "@/lib/guestbook/http";
import { getSession } from "@/lib/guestbook/session";

/** Like / unlike a note. */
export async function POST(req: NextRequest, ctx: RouteContext<"/api/guestbook/[id]/like">) {
  const blocked = guard(req);
  if (blocked) return blocked;
  const me = await getSession(req);
  if (!me) return json({ error: "unauthorized" }, 401);
  const id = parseId((await ctx.params).id);
  if (id === null) return json({ error: "bad_id" }, 400);
  return (await toggleLike(id, me.sub)) ? json({ ok: true }) : json({ error: "not_found" }, 404);
}
