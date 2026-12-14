/** GET ?t=: the emailed link. Valid → access cookies + founder alert → back to /data/. */
import { cookies } from "next/headers";

import { ACCESS_COOKIE, ACCESS_FLAG_COOKIE, ACCESS_TTL_S, type Requester, notifyFounder, sign, verify } from "@/lib/data-access";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const t = verify<Requester & { exp: number }>(url.searchParams.get("t"));
  const home = new URL("/data/", url.origin);
  if (!t || t.exp < Date.now()) {
    home.searchParams.set("access", "expired");
    return Response.redirect(home.toString() + "#get-access", 303);
  }
  const jar = await cookies();
  const existing = verify<{ email: string }>(jar.get(ACCESS_COOKIE)?.value);
  const opts = { maxAge: ACCESS_TTL_S, path: "/", sameSite: "lax" as const, secure: true };
  jar.set(ACCESS_COOKIE, sign({ email: t.email, at: Date.now() }), { ...opts, httpOnly: true });
  jar.set(ACCESS_FLAG_COOKIE, "1", opts);
  // Alert once per browser per email: re-opening the same link doesn't re-notify.
  if (existing?.email !== t.email) {
    const { exp: _exp, ...r } = t;
    await notifyFounder(r, "confirmed");
  }
  home.searchParams.set("access", "granted");
  return Response.redirect(home.toString() + "#downloads", 303);
}
