import { generateCodeVerifier, generateState, type GitHub, type Google } from "arctic";
import { NextResponse, type NextRequest } from "next/server";
import { isConfigured } from "@/lib/guestbook/config";
import { client, isProvider } from "@/lib/guestbook/oauth";
import { cookieOpts } from "@/lib/guestbook/session";

/** Step 1: send the visitor to Google / GitHub, remembering a random state (and PKCE verifier for Google). */
export async function GET(req: NextRequest, ctx: RouteContext<"/api/guestbook/auth/[provider]">) {
  const { provider } = await ctx.params;
  const back = new URL("/guestbook", req.url);
  const c = isProvider(provider) && isConfigured() ? client(req, provider) : null;
  if (!c || !isProvider(provider)) {
    back.searchParams.set("error", "unavailable");
    return NextResponse.redirect(back);
  }

  const state = generateState();
  let url: URL;
  let verifier: string | null = null;
  if (provider === "google") {
    verifier = generateCodeVerifier();
    url = (c as Google).createAuthorizationURL(state, verifier, ["openid", "profile", "email"]);
  } else {
    url = (c as GitHub).createAuthorizationURL(state, []); // public profile only
  }

  const res = NextResponse.redirect(url);
  res.cookies.set("gb_oauth_state", `${provider}:${state}`, cookieOpts(600));
  if (verifier) res.cookies.set("gb_oauth_verifier", verifier, cookieOpts(600));
  return res;
}
