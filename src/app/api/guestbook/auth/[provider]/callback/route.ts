import { NextResponse, type NextRequest } from "next/server";
import { isConfigured } from "@/lib/guestbook/config";
import { isProvider, profileFor } from "@/lib/guestbook/oauth";
import { setSession } from "@/lib/guestbook/session";

/** Step 2: the provider sends the visitor back here with a code. Verify state, fetch the profile, start a session. */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/guestbook/auth/[provider]/callback">) {
  const { provider } = await ctx.params;
  const back = new URL("/guestbook", req.url);
  const fail = (reason: string) => {
    back.searchParams.set("error", reason);
    const res = NextResponse.redirect(back);
    res.cookies.delete("gb_oauth_state");
    res.cookies.delete("gb_oauth_verifier");
    return res;
  };

  if (!isProvider(provider) || !isConfigured()) return fail("unavailable");
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const saved = req.cookies.get("gb_oauth_state")?.value;
  if (req.nextUrl.searchParams.get("error")) return fail("cancelled");
  if (!code || !state || saved !== `${provider}:${state}`) return fail("state");

  try {
    const session = await profileFor(req, provider, code, req.cookies.get("gb_oauth_verifier")?.value ?? null);
    const res = NextResponse.redirect(back);
    res.cookies.delete("gb_oauth_state");
    res.cookies.delete("gb_oauth_verifier");
    await setSession(res, session);
    return res;
  } catch (e) {
    console.error(`[guestbook] ${provider} sign-in failed`, e);
    return fail("signin");
  }
}
