import * as M from "@/lib/mock/bill";
import { getApiBase, isApiConfigured } from "@/lib/api/client";

export type { ExtractedField } from "@/lib/mock/bill";

const DEMO_ORG_ID = "00000000-0000-0000-0000-000000000001";

export type BillerParam = { name: string; label: string; placeholder?: string };
export type Biller = { id: string; discom: string; state: string; params: BillerParam[] };

/** Built-in list so the picker works without the live backend. Pan-India, grouped by state in the UI. */
const FALLBACK_BILLERS: Biller[] = [
  { id: "dhbvn", discom: "DHBVN (Dakshin Haryana)", state: "Haryana", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "uhbvn", discom: "UHBVN (Uttar Haryana)", state: "Haryana", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "brpl", discom: "BSES Rajdhani", state: "Delhi", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "bypl", discom: "BSES Yamuna", state: "Delhi", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "tpddl", discom: "Tata Power-DDL", state: "Delhi", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "ndmc", discom: "NDMC", state: "Delhi", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "pvvnl", discom: "PVVNL (Paschimanchal)", state: "Uttar Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "mvvnl", discom: "MVVNL (Madhyanchal)", state: "Uttar Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "dvvnl", discom: "DVVNL (Dakshinanchal)", state: "Uttar Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "puvvnl", discom: "PuVVNL (Purvanchal)", state: "Uttar Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "kesco", discom: "KESCo (Kanpur)", state: "Uttar Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "npcl", discom: "Noida Power (NPCL)", state: "Uttar Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "msedcl", discom: "MSEDCL (Mahavitaran)", state: "Maharashtra", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "adani-mumbai", discom: "Adani Electricity Mumbai", state: "Maharashtra", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "tata-mumbai", discom: "Tata Power Mumbai", state: "Maharashtra", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "best", discom: "BEST Mumbai", state: "Maharashtra", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "ugvcl", discom: "UGVCL", state: "Gujarat", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "mgvcl", discom: "MGVCL", state: "Gujarat", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "pgvcl", discom: "PGVCL", state: "Gujarat", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "dgvcl", discom: "DGVCL", state: "Gujarat", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "torrent", discom: "Torrent Power", state: "Gujarat", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "jvvnl", discom: "JVVNL (Jaipur)", state: "Rajasthan", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "avvnl", discom: "AVVNL (Ajmer)", state: "Rajasthan", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "jdvvnl", discom: "JdVVNL (Jodhpur)", state: "Rajasthan", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "pspcl", discom: "PSPCL", state: "Punjab", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "upcl", discom: "UPCL", state: "Uttarakhand", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "hpsebl", discom: "HPSEBL", state: "Himachal Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "mpmkvvcl", discom: "MP Madhya Kshetra (Central)", state: "Madhya Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "mppkvvcl", discom: "MP Paschim Kshetra (West)", state: "Madhya Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "mppvvcl", discom: "MP Poorv Kshetra (East)", state: "Madhya Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "bescom", discom: "BESCOM", state: "Karnataka", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "mescom", discom: "MESCOM", state: "Karnataka", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "hescom", discom: "HESCOM", state: "Karnataka", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "gescom", discom: "GESCOM", state: "Karnataka", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "cesc-mysore", discom: "CESC Mysore", state: "Karnataka", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "tangedco", discom: "TNPDCL (formerly TANGEDCO)", state: "Tamil Nadu", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "tgspdcl", discom: "TGSPDCL", state: "Telangana", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "tgnpdcl", discom: "TGNPDCL", state: "Telangana", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "apspdcl", discom: "APSPDCL", state: "Andhra Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "apcpdcl", discom: "APCPDCL", state: "Andhra Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "apepdcl", discom: "APEPDCL", state: "Andhra Pradesh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "kseb", discom: "KSEB", state: "Kerala", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "wbsedcl", discom: "WBSEDCL", state: "West Bengal", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "cesc-kolkata", discom: "CESC Kolkata", state: "West Bengal", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "tpcodl", discom: "TPCODL (Central Odisha)", state: "Odisha", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
  { id: "cspdcl", discom: "CSPDCL", state: "Chhattisgarh", params: [{ name: "consumerNumber", label: "Consumer / account number" }] },
];

export type FetchOutcome =
  | {
      ok: true;
      fields: M.ExtractedField[];
      note: string;
      billerName: string;
      provider: string;
      source: "bbps" | "bbps-demo";
    }
  | { ok: false; note: string };

type ServerBillers = { billers: Biller[]; configured: boolean };
type ServerFetch = {
  fields: M.ExtractedField[];
  billerName: string;
  found: number;
  total: number;
  source: "bbps" | "bbps-demo";
  provider: string;
  summary: true;
};

export const billfetch = {
  /** DISCOM catalog for the picker (live when configured, else a built-in list). */
  async billers(): Promise<{ billers: Biller[]; configured: boolean }> {
    if (!isApiConfigured()) return { billers: FALLBACK_BILLERS, configured: false };
    try {
      const res = await fetch(`${getApiBase()}/v1/billfetch/billers`, {
        signal: AbortSignal.timeout(10000),
        headers: { "x-org-id": DEMO_ORG_ID },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as ServerBillers;
        if (Array.isArray(data.billers) && data.billers.length) return data;
      }
    } catch {
      /* fall back */
    }
    return { billers: FALLBACK_BILLERS, configured: false };
  },

  /** Fetch a bill summary by biller + customer params (BBPS-style channel). */
  async fetch(billerId: string, params: Record<string, string>): Promise<FetchOutcome> {
    if (!isApiConfigured()) {
      return { ok: false, note: "No live backend configured — bill fetch needs the server running." };
    }
    try {
      const res = await fetch(`${getApiBase()}/v1/billfetch`, {
        signal: AbortSignal.timeout(10000),
        method: "POST",
        headers: { "Content-Type": "application/json", "x-org-id": DEMO_ORG_ID },
        body: JSON.stringify({ billerId, params }),
      });
      if (!res.ok) {
        let msg = `Fetch failed (${res.status}).`;
        try {
          const b = (await res.json()) as { message?: string };
          if (b?.message) msg = b.message;
        } catch {
          /* keep default */
        }
        return { ok: false, note: msg };
      }
      const data = (await res.json()) as ServerFetch;
      const note =
        data.source === "bbps-demo"
          ? `Demo data for ${data.billerName} — connect a BBPS aggregator for live fetch. BBPS returns a summary; upload the full bill for the 58-check diagnosis.`
          : `Fetched a summary from ${data.billerName} via BBPS. For the full 58-check diagnosis, also upload the detailed bill.`;
      return {
        ok: true,
        fields: data.fields,
        note,
        billerName: data.billerName,
        provider: data.provider,
        source: data.source,
      };
    } catch {
      return { ok: false, note: "Couldn't reach the bill-fetch service." };
    }
  },
};
