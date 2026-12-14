import "server-only";

import postgres from "postgres";
import { gbConfig } from "./config";

/**
 * Postgres via the `postgres` driver — works with Neon / Supabase / any hosted Postgres (use the pooled URL on Vercel)
 * and with a local database in development. Tables are created on first use.
 */
type Sql = ReturnType<typeof postgres>;
const g = globalThis as unknown as { __gbSql?: Sql; __gbSchema?: Promise<void> };

function sql(): Sql {
  if (!g.__gbSql) {
    const local = /@(localhost|127\.0\.0\.1)[:/]/.test(gbConfig.databaseUrl!);
    g.__gbSql = postgres(gbConfig.databaseUrl!, {
      max: 3,
      idle_timeout: 20,
      prepare: false, // safe behind transaction poolers (PgBouncer / Neon pooler)
      ssl: local ? false : "require",
      onnotice: () => {},
    });
  }
  return g.__gbSql;
}

function ready(): Promise<void> {
  g.__gbSchema ??= (async () => {
    const db = sql();
    await db`
      create table if not exists guestbook_entries (
        id bigserial primary key,
        user_id text not null,
        name text not null,
        message text not null check (char_length(message) between 1 and 500), -- keep in sync with LIMITS.message
        pinned boolean not null default false,
        created_at timestamptz not null default now()
      )`;
    await db`create index if not exists guestbook_entries_user_idx on guestbook_entries (user_id, created_at)`;
    await db`
      create table if not exists guestbook_likes (
        entry_id bigint not null references guestbook_entries(id) on delete cascade,
        user_id text not null,
        primary key (entry_id, user_id)
      )`;
  })().catch((e) => {
    g.__gbSchema = undefined; // retry next time
    throw e;
  });
  return g.__gbSchema;
}

export type Entry = {
  id: number;
  name: string;
  message: string;
  pinned: boolean;
  createdAt: string;
  likes: number;
  liked: boolean;
  mine: boolean;
};

type Row = { id: string; user_id: string; name: string; message: string; pinned: boolean; created_at: Date; likes: string; liked: boolean };

export async function listEntries(viewer: string | null): Promise<Entry[]> {
  await ready();
  const rows = await sql()<Row[]>`
    select e.id, e.user_id, e.name, e.message, e.pinned, e.created_at,
           count(l.user_id) as likes,
           coalesce(bool_or(l.user_id = ${viewer ?? ""}), false) as liked
    from guestbook_entries e
    left join guestbook_likes l on l.entry_id = e.id
    group by e.id
    order by e.pinned desc, e.created_at desc
    limit 200`;
  return rows.map((r) => ({
    id: Number(r.id),
    name: r.name,
    message: r.message,
    pinned: r.pinned,
    createdAt: r.created_at.toISOString(),
    likes: Number(r.likes),
    liked: r.liked,
    mine: !!viewer && r.user_id === viewer,
  }));
}

export async function postsToday(userId: string): Promise<number> {
  await ready();
  const [r] = await sql()<{ n: string }[]>`
    select count(*) as n from guestbook_entries where user_id = ${userId} and created_at > now() - interval '1 day'`;
  return Number(r.n);
}

export async function createEntry(userId: string, name: string, message: string) {
  await ready();
  await sql()`insert into guestbook_entries (user_id, name, message) values (${userId}, ${name}, ${message})`;
}

/** Toggles a like; returns false if the note doesn't exist. */
export async function toggleLike(entryId: number, userId: string): Promise<boolean> {
  await ready();
  const db = sql();
  const [exists] = await db`select 1 from guestbook_entries where id = ${entryId}`;
  if (!exists) return false;
  const removed = await db`delete from guestbook_likes where entry_id = ${entryId} and user_id = ${userId} returning 1`;
  if (removed.length === 0) await db`insert into guestbook_likes (entry_id, user_id) values (${entryId}, ${userId}) on conflict do nothing`;
  return true;
}

/** Deletes a note if the user wrote it (or is an admin). Returns whether anything was deleted. */
export async function deleteEntry(entryId: number, userId: string, admin: boolean): Promise<boolean> {
  await ready();
  const rows = admin
    ? await sql()`delete from guestbook_entries where id = ${entryId} returning 1`
    : await sql()`delete from guestbook_entries where id = ${entryId} and user_id = ${userId} returning 1`;
  return rows.length > 0;
}

export async function setPinned(entryId: number, pinned: boolean): Promise<boolean> {
  await ready();
  const rows = await sql()`update guestbook_entries set pinned = ${pinned} where id = ${entryId} returning 1`;
  return rows.length > 0;
}
