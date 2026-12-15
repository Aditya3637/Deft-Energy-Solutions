/**
 * How a prospect reaches a human. Leads go through the Deft AI contact
 * endpoint (deftai.in/api/contact), which emails founder@deftai.in and
 * WhatsApps the founder — so this site needs no mail keys of its own.
 */
export const CONTACT = {
  phoneDisplay: "+91 98373 73637",
  phoneE164: "+919837373637",
  email: "founder@deftai.in",
  leadEndpoint: "https://deftai.in/api/contact",
} as const;

/** wa.me deep link with a prefilled message. */
export function whatsappLink(text: string): string {
  return `https://wa.me/${CONTACT.phoneE164.replace("+", "")}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_BILL_TEXT =
  "Hi Deft Power Solutions, I'd like a free audit of my electricity bill. Attaching my latest bill.";

export type Lead = {
  name: string;
  company: string;
  phone: string;
  email?: string;
  state?: string;
  monthlyBill?: string;
  source: string;
  note?: string;
};

/** Sends a lead; resolves true when the founder inbox accepted it. */
export async function submitLead(lead: Lead): Promise<boolean> {
  const message = [
    `Company: ${lead.company || "(not given)"}`,
    lead.state ? `State: ${lead.state}` : "",
    lead.monthlyBill ? `Monthly bill: ${lead.monthlyBill}` : "",
    `Came from: ${lead.source}`,
    lead.note ? `Note: ${lead.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const res = await fetch(CONTACT.leadEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        form_type: "energy",
        name: lead.name || "(name not given)",
        email: lead.email ?? "",
        phone: lead.phone,
        company_or_firm: lead.company,
        message,
      }),
      signal: AbortSignal.timeout(15000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Newsletter signup rides the same lead endpoint, tagged in the message. */
export async function subscribeNewsletter(email: string, source: string): Promise<boolean> {
  try {
    const res = await fetch(CONTACT.leadEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        form_type: "energy",
        name: "Newsletter subscriber",
        email,
        phone: "",
        company_or_firm: "",
        message: `Newsletter signup: Power Cost Brief\nCame from: ${source}`,
      }),
      signal: AbortSignal.timeout(15000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
