import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { Figure } from "@/components/marketing/figure";
import { Audience } from "@/components/site/kit";
import { ClosingCta } from "@/components/site/closing-cta";
import { CONTACT, WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

export const metadata = {
  alternates: { canonical: "/about/" },
  title: "About Deft Power Solutions",
  description:
    "An independent electricity cost advisory for Indian businesses. We own no plant and sell no power; we are paid by you, at a price agreed up front.",
};

const FACTS: [string, string][] = [
  [
    "What we do",
    "We read business electricity bills against the state tariff order, fix what is being overcharged, and, where it pays, help the business buy cheaper renewable power through open access, group captive or a PPA. For companies with a net-zero target, we plan the route to zero Scope 2 emissions and keep the evidence for their BRSR report.",
  ],
  [
    "Who we work for",
    "HT and large LT industrial and commercial sites, offices and campuses, anywhere in India. On the supply side, solar, wind, hybrid and storage developers looking for business buyers.",
  ],
  [
    "Why independent matters",
    "We own no plant and sell no units, so we have no reason to push one option over another. If a supplier or developer ever pays us, you see it in your proposal before you sign.",
  ],
  [
    "How we are paid",
    "The first bill check is free. A full assessment of every saving is a fixed fee, quoted up front. Fixes are delivered with partners and priced in the proposal, measured against a baseline agreed in writing.",
  ],
  [
    "Where our numbers come from",
    "Regulators' own orders: tariff orders, open access charges and connectivity records from CERC, CTUIL and the state commissions. Every figure on this site links to its source.",
  ],
  [
    "Who you'll deal with",
    "A small team. Every audit report is checked and sent by our team, and WhatsApp and email go straight to our team. Power is sold by licensed traders and developers who sign with you directly.",
  ],
];

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0"><Figure name="transmission" dark className="duotone h-full w-full" imgClassName="h-full w-full object-cover" sizes="100vw" /></div>
        <div className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <Audience who={["owners", "managers", "developers"]} dark className="mb-5" />
          <h1 className="max-w-3xl text-[2.5rem] font-medium leading-[1.05] sm:text-6xl">An independent electricity cost advisory for Indian businesses.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
            We find what your bill is overcharging, in rupees, and we agree our price with you before any paid work starts.
          </p>
        </div>
      </section>
      <section className="mx-auto w-full max-w-4xl px-4 py-20 sm:px-6">
        <dl className="divide-y divide-ink/10 border-y-2 border-y-ink">
          {FACTS.map(([t, b]) => (
            <div key={t} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="font-display text-xl font-medium">{t}</dt>
              <dd className="leading-relaxed text-muted-foreground">{b}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-medium">Talk to us</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                  <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp {CONTACT.phoneDisplay}
                </a>
              </li>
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
          </div>
          <div>
            <h2 className="font-display text-xl font-medium">See the work first</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/analyze/?sample=haryana" className="text-primary hover:underline">Sample audit: Haryana (DHBVN)</Link></li>
              <li><Link href="/analyze/?sample=maharashtra" className="text-primary hover:underline">Sample audit: Maharashtra (MSEDCL)</Link></li>
              <li><Link href="/data/" className="text-primary hover:underline">The data desk: plant lists by state</Link></li>
              <li><Link href="/guides/" className="text-primary hover:underline">Guides, with sources</Link></li>
            </ul>
          </div>
        </div>
      </section>
      <ClosingCta />
    </PublicShell>
  );
}
