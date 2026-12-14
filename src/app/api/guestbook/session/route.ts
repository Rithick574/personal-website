import type { NextRequest } from "next/server";
import { json, sameOrigin } from "@/lib/guestbook/http";
import { clearSession } from "@/lib/guestbook/session";

/** Sign out. */
export async function DELETE(req: NextRequest) {
  if (!sameOrigin(req)) return json({ error: "forbidden" }, 403);
  const res = json({ ok: true });
  clearSession(res);
  return res;
}
