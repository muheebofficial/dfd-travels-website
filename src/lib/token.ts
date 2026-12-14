import { SignJWT, jwtVerify } from "jose";

// Edge-safe (used by middleware as well as server code).
export const COOKIE = "dfd_session";
export const MAX_AGE = 60 * 60 * 24 * 7;

export type SessionPayload = { uid: number; role: string };

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s === "change-me") {
    if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET must be set in production");
    return new TextEncoder().encode("dev-only-secret-not-for-production-use-0123456789abcdef");
  }
  return new TextEncoder().encode(s);
}

export async function signToken(p: SessionPayload) {
  return new SignJWT({ uid: p.uid, role: p.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
}

export async function verifyToken(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    return { uid: Number(payload.uid), role: String(payload.role) };
  } catch {
    return null;
  }
}
