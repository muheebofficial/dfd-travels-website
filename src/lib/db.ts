import { createClient, type Client, type InValue } from "@libsql/client";
import bcrypt from "bcryptjs";
import { seedContent } from "./seed";

// Local dev uses a file database. In production use a Turso (libsql://) database
// so data survives serverless deploys. The Vercel Turso integration provides
// TURSO_DATABASE_URL and TURSO_AUTH_TOKEN; DATABASE_URL and DATABASE_AUTH_TOKEN
// work too and take priority if both are set.
const globalForDb = globalThis as unknown as { __dfd?: { client: Client; ready: Promise<void> } };

function init() {
  const url = process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL || "file:./data/dfd.db";
  const authToken = process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN || undefined;
  const client = createClient({ url, authToken });
  const ready = bootstrap(client);
  return { client, ready };
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT 'plane',
    price_from TEXT,
    sort INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS destinations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    city TEXT NOT NULL,
    country TEXT NOT NULL,
    iata TEXT NOT NULL,
    region TEXT NOT NULL DEFAULT '',
    summary TEXT NOT NULL,
    tag TEXT,
    image TEXT,
    sort INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    cover TEXT,
    author TEXT NOT NULL DEFAULT 'DFD Travels Team',
    published INTEGER NOT NULL DEFAULT 0,
    published_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ref TEXT NOT NULL UNIQUE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    from_code TEXT NOT NULL,
    to_code TEXT NOT NULL,
    depart_date TEXT NOT NULL,
    return_date TEXT,
    adults INTEGER NOT NULL DEFAULT 1,
    cabin TEXT NOT NULL DEFAULT 'economy',
    airline TEXT,
    flight_no TEXT,
    depart_time TEXT,
    arrive_time TEXT,
    price INTEGER,
    currency TEXT NOT NULL DEFAULT 'NGN',
    passengers TEXT NOT NULL DEFAULT '[]',
    contact_phone TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
];

async function bootstrap(client: Client) {
  for (const stmt of SCHEMA) await client.execute(stmt);

  const users = await client.execute("SELECT COUNT(*) AS n FROM users");
  if (Number(users.rows[0][0]) === 0) {
    const isProd = process.env.NODE_ENV === "production";
    const hasAdminEnv = Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);
    // Never create an admin with the well-known default credentials on a live site.
    // Set ADMIN_EMAIL and ADMIN_PASSWORD, then redeploy, to create the first admin.
    if (isProd && !hasAdminEnv) {
      console.error("ADMIN_EMAIL and ADMIN_PASSWORD are not set; skipping first admin account.");
    } else {
      const email = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
      const password = process.env.ADMIN_PASSWORD || "change-this-password";
      const hash = await bcrypt.hash(password, 12);
      await client.execute({
        sql: "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
        args: ["Site Administrator", email, hash],
      });
    }
  }

  const svc = await client.execute("SELECT COUNT(*) AS n FROM services");
  if (Number(svc.rows[0][0]) === 0) {
    const stmts = seedContent();
    await client.batch(stmts, "write");
  }
}

export async function db() {
  if (!globalForDb.__dfd) globalForDb.__dfd = init();
  await globalForDb.__dfd.ready;
  return globalForDb.__dfd.client;
}

type Row = Record<string, string | number | null>;

export async function query<T = Row>(sql: string, args: InValue[] = []): Promise<T[]> {
  const c = await db();
  const res = await c.execute({ sql, args });
  return res.rows.map((r) => Object.fromEntries(res.columns.map((col, i) => [col, r[i] as unknown])) as T);
}

export async function one<T = Row>(sql: string, args: InValue[] = []): Promise<T | null> {
  const rows = await query<T>(sql, args);
  return rows[0] ?? null;
}

export async function run(sql: string, args: InValue[] = []) {
  const c = await db();
  return c.execute({ sql, args });
}

// ---- Typed shapes ----
export type User = { id: number; name: string; email: string; phone: string | null; role: string; created_at: string };
export type Service = {
  id: number; slug: string; title: string; summary: string; description: string;
  icon: string; price_from: string | null; sort: number; published: number;
};
export type Destination = {
  id: number; slug: string; city: string; country: string; iata: string; region: string;
  summary: string; tag: string | null; image: string | null; sort: number; published: number;
};
export type Post = {
  id: number; slug: string; title: string; excerpt: string; content: string; cover: string | null;
  author: string; published: number; published_at: string | null; created_at: string; updated_at: string;
};
export type Enquiry = {
  id: number; name: string; email: string; phone: string | null; service: string | null;
  message: string; status: string; created_at: string;
};
export type Booking = {
  id: number; ref: string; user_id: number | null; from_code: string; to_code: string;
  depart_date: string; return_date: string | null; adults: number; cabin: string;
  airline: string | null; flight_no: string | null; depart_time: string | null; arrive_time: string | null;
  price: number | null; currency: string; passengers: string; contact_phone: string | null;
  status: string; notes: string | null; created_at: string;
};
