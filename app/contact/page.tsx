import { Mail, MessageCircle, Phone } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { LeadForm } from "@/components/lead/lead-form";
import { CONTACT, WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

export const metadata = {
  alternates: { canonical: "/contact/" },
  title: "Talk to an advisor",
  description: "Get a free audit of your electricity bill. We find the money first and you pay only from savings.",
};

export default function ContactPage() {
  return (
    <PublicShell>
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Talk to an advisor</h1>
          <p className="mt-3 text-muted-foreground">
            Send us one electricity bill. We review it line by line and tell you, in
            rupees, what you are overpaying and how to stop it. The audit is free; if you want us to
            fix it, you pay only from the savings.
          </p>
          <a
            href={whatsappLink(WHATSAPP_BILL_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center gap-4 rounded-md bg-[#25D366] px-5 py-4 text-ink transition-colors hover:bg-[#25D366]/90"
          >
            <MessageCircle className="h-7 w-7 shrink-0" />
            <span>
              <span className="block font-semibold">WhatsApp a photo of your bill</span>
              <span className="text-sm">{CONTACT.phoneDisplay} · the fastest way; a person replies</span>
            </span>
          </a>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={`tel:${CONTACT.phoneE164}`} className="inline-flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4 text-primary" /> Call {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-primary">
                <Mail className="h-4 w-4 text-primary" /> {CONTACT.email}
              </a>
            </li>
          </ul>
          <ol className="mt-10 border-t-2 border-ink">
            {[
              ["You send one bill", "A photo or PDF of your latest electricity bill. Any state, any DISCOM."],
              ["We read it against your tariff order", "58 checks: contract demand, power factor, time-of-day, category, surcharges and more."],
              ["You get the money, in rupees", "Each overcharge with its figure and the clause behind it. Free, no obligation."],
              ["If you want, we fix it", "You pay only a share of the verified saving. Nothing if there's no saving."],
            ].map(([h, b], i) => (
              <li key={h} className="flex gap-4 border-b border-ink/10 py-4">
                <span className="font-display text-xl font-semibold tabular-nums text-primary">{i + 1}</span>
                <span><span className="block font-medium">{h}</span><span className="text-sm text-muted-foreground">{b}</span></span>
              </li>
            ))}
          </ol>
          <div id="what-to-send" className="mt-10 rounded-md border border-ink/15 bg-white p-5 text-sm">
            <p className="font-semibold">For energy managers: what we&rsquo;ll ask for</p>
            <p className="mt-1 text-muted-foreground">One bill is enough for the free audit. For the full plan:</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>12 months of bills</li>
              <li>15-minute meter data (your DISCOM or meter vendor can export it)</li>
              <li>Your contract demand sanction letter</li>
              <li>The single-line diagram of your electrical network</li>
            </ul>
            <p className="mt-3 text-muted-foreground">
              Used only for your audit, never shared or sold, deleted on request, in line with India&rsquo;s DPDP Act.
              Need an NDA first? Send yours and we&rsquo;ll sign it before you share anything.
            </p>
          </div>
        </div>
        <div className="self-start rounded-md border border-ink/15 bg-white p-6 sm:p-8 lg:sticky lg:top-24">
          <p className="text-lg font-semibold">Or leave your number</p>
          <p className="mt-1 text-sm text-muted-foreground">We call within one working day.</p>
          <div className="mt-5"><LeadForm source="Contact page" variant="short" /></div>
        </div>
      </section>
    </PublicShell>
  );
}
