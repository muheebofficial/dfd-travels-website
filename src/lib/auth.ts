import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { COOKIE, MAX_AGE, signToken, verifyToken } from "./token";
import { one, type User } from "./db";

export async function startSession(user: { id: number; role: string }) {
  const token = await signToken({ uid: user.id, role: user.role });
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

// Always reads the user from the database, so a deleted or demoted
// account loses access immediately rather than when the token expires.
export async function currentUser(): Promise<User | null> {
  const jar = await cookies();
  const payload = await verifyToken(jar.get(COOKIE)?.value);
  if (!payload) return null;
  return one<User>("SELECT id,name,email,phone,role,created_at FROM users WHERE id = ?", [payload.uid]);
}

export async function requireUser(next = "/account") {
  const u = await currentUser();
  if (!u) redirect(`/login?next=${encodeURIComponent(next)}`);
  return u;
}

export async function requireAdmin() {
  const u = await currentUser();
  if (!u) redirect("/login?next=/admin");
  if (u.role !== "admin") redirect("/account");
  return u;
}

export const hashPassword = (p: string) => bcrypt.hash(p, 12);
export const checkPassword = (p: string, hash: string) => bcrypt.compare(p, hash);

// Small in-memory throttle for login attempts. On serverless this is per
// instance, so treat it as a speed bump and add an edge rate limit in production.
const attempts = new Map<string, { n: number; t: number }>();
export function throttled(key: string, limit = 8, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const a = attempts.get(key);
  if (!a || now - a.t > windowMs) {
    attempts.set(key, { n: 1, t: now });
    return false;
  }
  a.n += 1;
  return a.n > limit;
}
export function clearThrottle(key: string) {
  attempts.delete(key);
}

export function safeNext(next: string | null | undefined, fallback = "/account") {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return fallback;
  return next;
}
