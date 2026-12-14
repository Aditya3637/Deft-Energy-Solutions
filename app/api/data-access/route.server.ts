/** POST: a visitor asks for the data. Validates, emails a confirmation link, tells the founder. */
import { LINK_TTL_MS, notifyFounder, parseRequester, sendConfirmation, sign } from "@/lib/data-access";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  // Honeypot: real people never fill the hidden "website" field.
  if (raw.website) return Response.json({ ok: true });
  const r = parseRequester(raw);
  if (typeof r === "string") return Response.json({ error: r }, { status: 400 });

  const token = sign({ ...r, exp: Date.now() + LINK_TTL_MS });
  const link = `https://deftpowersolutions.com/data/access/?t=${token}`;
  const [sent] = await Promise.all([sendConfirmation(r, link), notifyFounder(r, "requested")]);
  if (!sent) return Response.json({ error: "We couldn't send the email just now. Please try again, or WhatsApp us." }, { status: 502 });
  return Response.json({ ok: true });
}
