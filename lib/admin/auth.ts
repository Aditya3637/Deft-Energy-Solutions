/**
 * Admin portal auth. Server-only. The repo is public, so nothing secret lives here:
 *   ADMIN_PASSWORD_HASH   "scrypt:<salt hex>:<hash hex>"  (make one with scripts/admin-password-hash.mjs)
 *   ADMIN_SESSION_SECRET  random string used to sign the session cookie
 * Both are Vercel environment variables. If either is missing, login is refused.
 */
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "dp_admin";
const SESSION_HOURS = 12;

export function checkPassword(password: string): boolean {
  const stored = process.env.ADMIN_PASSWORD_HASH ?? "";
  const [kind, salt, hash] = stored.split(":");
  if (kind !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, Buffer.from(salt, "hex"), expected.length);
  return timingSafeEqual(actual, expected);
}

function sign(value: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not set");
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function newSessionToken(): { token: string; maxAge: number } {
  const expires = Date.now() + SESSION_HOURS * 3600 * 1000;
  return { token: `${expires}.${sign(String(expires))}`, maxAge: SESSION_HOURS * 3600 };
}

export async function isSignedIn(): Promise<boolean> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value ?? "";
  const [expires, sig] = raw.split(".");
  if (!expires || !sig || Number(expires) < Date.now() || !process.env.ADMIN_SESSION_SECRET) return false;
  const good = Buffer.from(sign(expires), "hex");
  const given = Buffer.from(sig, "hex");
  return good.length === given.length && timingSafeEqual(good, given);
}
