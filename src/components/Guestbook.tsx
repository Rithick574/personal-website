"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Heart, LogOut, PenLine, Pin, PinOff, Trash2 } from "lucide-react";
import { siGoogle } from "simple-icons";
import { GithubIcon } from "@/lib/icons";

type Entry = { id: number; name: string; message: string; pinned: boolean; createdAt: string; likes: number; liked: boolean; mine: boolean };
type Data = {
  configured: boolean;
  providers: { google: boolean; github: boolean };
  me: { name: string; provider: "google" | "github"; admin: boolean } | null;
  entries: Entry[];
  limits?: { message: number; perUserPerDay: number };
};

const ERRORS: Record<string, string> = {
  cancelled: "Sign-in was cancelled.",
  state: "Sign-in expired. Please try again.",
  signin: "Couldn't sign you in. Please try again.",
  unavailable: "That sign-in option isn't available right now.",
  rate_limited: "That's plenty for today — thanks! Come back tomorrow.",
  too_long: "That note is a little long.",
  empty: "Write something first.",
  unauthorized: "Your session ended. Please sign in again.",
};

const COLORS = ["bg-sky-500", "bg-rose-500", "bg-amber-500", "bg-emerald-500", "bg-violet-500", "bg-orange-500", "bg-teal-500", "bg-pink-500"];
const colorFor = (name: string) => COLORS[[...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % COLORS.length];

function fmtDate(iso: string) {
  const d = new Date(iso);
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", ...(sameYear ? {} : { year: "numeric" }) });
}

function GoogleIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={siGoogle.path} />
    </svg>
  );
}

function Initial({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${colorFor(name)}`}>
      {name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}

const iconBtn = "flex size-11 items-center justify-center rounded-xl border bg-background text-foreground hover:bg-muted";

async function fetchData(): Promise<Data> {
  const res = await fetch("/api/guestbook", { cache: "no-store" });
  if (!res.ok) throw new Error("unavailable");
  return res.json();
}

async function call(path: string, init: RequestInit) {
  const res = await fetch(path, { ...init, headers: { "Content-Type": "application/json", ...init.headers } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((body as { error?: string }).error ?? "unavailable");
  return body;
}

export function Guestbook() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);

  const load = useCallback(async () => {
    try {
      setData(await fetchData());
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    // Sign-in errors come back as ?error=…; show them once, then tidy the URL.
    const url = new URL(window.location.href);
    const err = url.searchParams.get("error");
    if (err) {
      url.searchParams.delete("error");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    let alive = true;
    fetchData()
      .then((d) => {
        if (!alive) return;
        setData(d);
        if (err) setError(ERRORS[err] ?? ERRORS.signin);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  const max = data?.limits?.message ?? 500;

  const post = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() || posting) return;
    setPosting(true);
    setError(null);
    try {
      await call("/api/guestbook", { method: "POST", body: JSON.stringify({ message: text }) });
      setText("");
      await load();
    } catch (err) {
      setError(ERRORS[(err as Error).message] ?? "Couldn't post your note. Please try again.");
    } finally {
      setPosting(false);
    }
  };

  const like = async (id: number) => {
    if (!data?.me) return;
    // optimistic
    setData((d) => d && { ...d, entries: d.entries.map((x) => (x.id === id ? { ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) } : x)) });
    try {
      await call(`/api/guestbook/${id}/like`, { method: "POST" });
    } catch {
      await load();
    }
  };

  const remove = async (id: number) => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await call(`/api/guestbook/${id}`, { method: "DELETE" });
    } finally {
      await load();
    }
  };

  const pin = async (id: number, pinned: boolean) => {
    try {
      await call(`/api/guestbook/${id}`, { method: "PATCH", body: JSON.stringify({ pinned }) });
    } finally {
      await load();
    }
  };

  const signOut = async () => {
    await call("/api/guestbook/session", { method: "DELETE" }).catch(() => {});
    await load();
  };

  const open = !!data?.configured;
  const me = data?.me ?? null;

  return (
    <div>
      {/* sign in / write */}
      {me ? (
        <form onSubmit={post} className="rounded-2xl border bg-background p-4 sm:p-5">
          <label htmlFor="gb-note" className="sr-only">
            Your note
          </label>
          <textarea
            id="gb-note"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={max}
            rows={3}
            placeholder="Leave a note…"
            className="w-full resize-none bg-transparent text-[15px] leading-relaxed outline-none placeholder:text-muted-foreground"
          />
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t pt-3">
            <div className="flex min-w-0 basis-full items-center gap-3 sm:flex-1 sm:basis-auto">
              <Initial name={me.name} />
              <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
                Signed in as <span className="font-medium text-foreground">{me.name}</span>
              </span>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <LogOut size={13} /> Sign out
              </button>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <span className={`font-mono text-xs ${text.length > max - 40 ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground"}`}>
                {text.length}/{max}
              </span>
              <button
                type="submit"
                disabled={!text.trim() || posting}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <PenLine size={14} />
                {posting ? "Posting…" : "Post note"}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border bg-background p-5 sm:p-6">
          <PenLine size={18} className="shrink-0 text-muted-foreground" />
          <p className="min-w-0 flex-1 text-sm text-muted-foreground sm:text-[15px]">
            {data && !open ? "The guestbook opens soon — sign-in is being set up." : "Sign in with Google or GitHub to leave a note."}
          </p>
          <div className="flex gap-2.5">
            {(["google", "github"] as const).map((p) => {
              const label = p === "google" ? "Sign in with Google" : "Sign in with GitHub";
              const icon = p === "google" ? <GoogleIcon /> : <GithubIcon size={19} />;
              return open && data?.providers[p] ? (
                <a key={p} href={`/api/guestbook/auth/${p}`} aria-label={label} title={label} className={iconBtn}>
                  {icon}
                </a>
              ) : (
                <span key={p} aria-label={`${label} (unavailable)`} title="Coming soon" className={`${iconBtn} cursor-not-allowed opacity-40 hover:bg-background`}>
                  {icon}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      {/* notes */}
      {(!data || open) && (
        <section aria-labelledby="gb-notes" className="mt-14">
          <h2 id="gb-notes" className="text-2xl font-bold tracking-tight">
            Notes from visitors
          </h2>

          {failed && <p className="mt-6 text-sm text-muted-foreground">The guestbook is taking a nap. Try again in a moment.</p>}

          {!data && !failed && (
            <div aria-hidden="true" className="mt-6 grid gap-5 sm:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-36 animate-pulse rounded-2xl border bg-muted/40" />
              ))}
            </div>
          )}

          {data && data.entries.length === 0 && (
            <p className="mt-6 rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">No notes yet — be the first to say hello.</p>
          )}

          {data && data.entries.length > 0 && (
            <ul className="mt-6 gap-5 sm:columns-2">
              {data.entries.map((n) => (
                <li key={n.id} className="mb-5 break-inside-avoid rounded-2xl border bg-background p-5">
                  {n.pinned && (
                    <p className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Pin size={14} /> Pinned
                    </p>
                  )}
                  <p className="text-[15px] leading-relaxed break-words whitespace-pre-line">
                    <span aria-hidden="true" className="mr-1 align-top font-serif text-lg leading-none text-amber-500">
                      “
                    </span>
                    {n.message}
                  </p>
                  <div className="mt-5 flex items-center gap-2.5">
                    <Initial name={n.name} />
                    <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">{n.name}</span>
                    {data.me?.admin && (
                      <button
                        type="button"
                        onClick={() => pin(n.id, !n.pinned)}
                        aria-label={n.pinned ? "Unpin note" : "Pin note"}
                        className="cursor-pointer rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        {n.pinned ? <PinOff size={14} /> : <Pin size={14} />}
                      </button>
                    )}
                    {(n.mine || data.me?.admin) && (
                      <button
                        type="button"
                        onClick={() => remove(n.id)}
                        aria-label="Delete note"
                        className="cursor-pointer rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-red-600 dark:hover:text-red-400"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => like(n.id)}
                      disabled={!data.me}
                      aria-pressed={n.liked}
                      aria-label={data.me ? (n.liked ? "Unlike" : "Like") : "Sign in to like"}
                      title={data.me ? undefined : "Sign in to like"}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-sm text-foreground hover:bg-muted disabled:cursor-default disabled:hover:bg-transparent"
                    >
                      <Heart size={16} className={n.liked ? "fill-red-500 text-red-500" : ""} />
                      {n.likes}
                    </button>
                    <time dateTime={n.createdAt} className="font-mono text-xs text-muted-foreground">
                      {fmtDate(n.createdAt)}
                    </time>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
