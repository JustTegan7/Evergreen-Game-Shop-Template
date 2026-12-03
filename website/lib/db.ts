import "server-only";

/**
 * Database (Neon Postgres). Set DATABASE_URL in Vercel (adding Neon from the
 * Vercel Marketplace does this automatically). Tables are created on first
 * use, so there's no setup step.
 *
 * Without DATABASE_URL the site still works: events show the sample list
 * from shop-config.ts (no RSVP), and forms fall back to email delivery.
 *
 * Local testing: DATABASE_URL=pglite:./.pglite runs an in-process Postgres
 * (dev only, see docs/GAME-SHOP.md).
 */
type Row = Record<string, unknown>;
type Driver = (text: string, params?: unknown[]) => Promise<Row[]>;

let driver: Driver | null | undefined;
let ready: Promise<void> | null = null;

export function dbEnabled() {
  return Boolean(process.env.DATABASE_URL);
}

async function getDriver(): Promise<Driver | null> {
  if (driver !== undefined) return driver;
  const url = process.env.DATABASE_URL;
  if (!url) return (driver = null);
  if (url.startsWith("pglite:")) {
    const { PGlite } = await import("@electric-sql/pglite");
    const pg = new PGlite(url.slice("pglite:".length) || undefined);
    driver = async (text, params = []) => (await pg.query<Row>(text, params)).rows;
  } else {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(url);
    driver = (text, params = []) => sql.query(text, params) as Promise<Row[]>;
  }
  return driver;
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS events (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    game TEXT NOT NULL DEFAULT 'other',
    starts_at TIMESTAMPTZ NOT NULL,
    duration_min INT NOT NULL DEFAULT 180,
    fee TEXT NOT NULL DEFAULT 'Free',
    capacity INT,
    format TEXT NOT NULL DEFAULT '',
    prizes TEXT NOT NULL DEFAULT '',
    beginner_friendly BOOLEAN NOT NULL DEFAULT FALSE,
    recurrence_note TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS rsvps (
    id SERIAL PRIMARY KEY,
    event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    attended BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS rsvps_event_email ON rsvps (event_id, LOWER(email))`,
  `CREATE TABLE IF NOT EXISTS drops (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    game TEXT NOT NULL DEFAULT 'other',
    description TEXT NOT NULL DEFAULT '',
    entry_closes_at TIMESTAMPTZ NOT NULL,
    winners INT NOT NULL DEFAULT 10,
    per_customer_limit TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'open',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS drop_entries (
    id SERIAL PRIMARY KEY,
    drop_id INT NOT NULL REFERENCES drops(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    priority INT NOT NULL DEFAULT 0,
    winner BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS drop_entries_drop_email ON drop_entries (drop_id, LOWER(email))`,
  `CREATE TABLE IF NOT EXISTS inbox (
    id SERIAL PRIMARY KEY,
    kind TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    details JSONB NOT NULL DEFAULT '{}',
    status TEXT NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS subscribers (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT '',
    unsubscribed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS subscribers_email ON subscribers (LOWER(email))`,
  `CREATE TABLE IF NOT EXISTS members (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL,
    name TEXT NOT NULL DEFAULT '',
    tier TEXT NOT NULL DEFAULT '',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS members_email ON members (LOWER(email))`,
];

async function migrate(d: Driver) {
  for (const stmt of SCHEMA) await d(stmt);
}

/** Run a parameterized query ($1, $2...). Throws if no database is configured. */
export async function query<T = Row>(text: string, params: unknown[] = []): Promise<T[]> {
  const d = await getDriver();
  if (!d) throw new Error("DATABASE_URL is not set");
  ready ??= migrate(d).catch((e) => {
    ready = null;
    throw e;
  });
  await ready;
  return (await d(text, params)) as T[];
}
