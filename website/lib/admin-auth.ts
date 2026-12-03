import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Owner admin (/admin). One shared password set in Vercel: ADMIN_PASSWORD.
 * The login cookie is a signature of the password, so changing the
 * password logs everyone out.
 */
const COOKIE = "eg_admin";

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 8);

const token = () => createHmac("sha256", process.env.ADMIN_PASSWORD ?? "").update("evergreen-admin-v1").digest("hex");

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const c = (await cookies()).get(COOKIE)?.value ?? "";
  return safeEqual(c, token());
}

/** Call at the top of every admin server action. */
export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Not signed in");
}

export async function signIn(password: string) {
  if (!adminConfigured() || !safeEqual(password, process.env.ADMIN_PASSWORD!)) return false;
  (await cookies()).set(COOKIE, token(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return true;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}

/** Signed token for unsubscribe links (so nobody can unsubscribe others). */
export function emailToken(email: string) {
  const secret = process.env.CRON_SECRET || process.env.ADMIN_PASSWORD || "unsubscribe";
  return createHmac("sha256", secret).update(email.toLowerCase()).digest("hex").slice(0, 32);
}
export const emailTokenValid = (email: string, t: string) => safeEqual(emailToken(email), t);
