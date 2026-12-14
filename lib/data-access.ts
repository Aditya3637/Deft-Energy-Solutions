/**
 * Gated data downloads, stateless: the visitor's details ride inside an
 * HMAC-signed token (DATA_ACCESS_SECRET). The emailed link carries the token;
 * opening it proves the email works, sets a signed access cookie and tells the
 * founder inbox about a confirmed lead. No database needed.
 * Server-only (node:crypto); never import from a client component.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

export type Requester = {
  name: string;
  email: string;
  phone: string;
  company: string;
  designation: string;
  state?: string;
  wants?: string;
  src?: string;
};

export const ACCESS_COOKIE = "dps_data";
/** Readable by the browser so pages can show "download" instead of the form. Holds no personal data. */
export const ACCESS_FLAG_COOKIE = "dps_data_ok";
export const LINK_TTL_MS = 7 * 24 * 3600 * 1000;
export const ACCESS_TTL_S = 365 * 24 * 3600;

function secret(): string {
  const s = process.env.DATA_ACCESS_SECRET;
  if (!s || s.length < 32) throw new Error("DATA_ACCESS_SECRET is not set");
  return s;
}

const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");
const sig = (body: string) => b64(createHmac("sha256", secret()).update(body).digest());

export function sign(payload: object): string {
  const body = b64(JSON.stringify(payload));
  return `${body}.${sig(body)}`;
}

export function verify<T>(token: string | undefined | null): T | null {
  if (!token || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) return null;
  const [body, mac] = token.split(".");
  const want = Buffer.from(sig(body));
  const got = Buffer.from(mac);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    return JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

const clean = (v: unknown, max = 120) => String(v ?? "").replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, max);

/** Validates the form; returns the cleaned requester or an error message. */
export function parseRequester(raw: Record<string, unknown>): Requester | string {
  const r: Requester = {
    name: clean(raw.name, 80),
    email: clean(raw.email, 120).toLowerCase(),
    phone: clean(raw.phone, 20),
    company: clean(raw.company, 120),
    designation: clean(raw.designation, 80),
    state: clean(raw.state, 40) || undefined,
    wants: clean(raw.wants, 60) || undefined,
    src: clean(raw.src, 60).replace(/[^a-z0-9-]/gi, "") || undefined,
  };
  if (r.name.length < 2) return "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(r.email)) return "Please enter a valid email address.";
  const digits = r.phone.replace(/\D/g, "");
  if (!(digits.length === 10 && /^[6-9]/.test(digits)) && !(digits.length === 12 && digits.startsWith("91"))) {
    return "Please enter a 10-digit Indian mobile number.";
  }
  if (r.company.length < 2) return "Please enter your company.";
  if (r.designation.length < 2) return "Please enter your designation.";
  if (raw.consent !== true && raw.consent !== "on" && raw.consent !== "true") return "Please agree to be contacted.";
  return r;
}

const LEAD_ENDPOINT = "https://deftai.in/api/contact";

/** Posts the requester to the founder inbox + WhatsApp via the Deft AI contact endpoint. */
export async function notifyFounder(r: Requester, stage: "requested" | "confirmed"): Promise<boolean> {
  const message = [
    stage === "confirmed" ? "DATA DOWNLOAD: email CONFIRMED" : "DATA DOWNLOAD: requested, email not yet confirmed",
    `Company: ${r.company}`,
    `Designation: ${r.designation}`,
    r.state ? `State: ${r.state}` : "",
    r.wants ? `Interested in: ${r.wants}` : "",
    `Came from: data-${r.src ?? "direct"}`,
  ].filter(Boolean).join("\n");
  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "https://deftpowersolutions.com" },
      body: JSON.stringify({ form_type: "energy", name: r.name, email: r.email, phone: r.phone, company_or_firm: r.company, message }),
      signal: AbortSignal.timeout(15000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Asks deftai.in (the verified mail sender) to email the confirmation link. */
export async function sendConfirmation(r: Requester, link: string): Promise<boolean> {
  const key = process.env.DATA_RELAY_SECRET;
  if (!key) return false;
  try {
    const res = await fetch("https://deftai.in/api/data-verify", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-deft-relay": key },
      body: JSON.stringify({ email: r.email, name: r.name, link }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) console.error("data-verify relay", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("data-verify relay unreachable", e);
    return false;
  }
}
