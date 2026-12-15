import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { CONTACT, WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

export const metadata = {
  alternates: { canonical: "/about/" },
  title: "About Deft Power Solutions",
  description:
    "An independent, founder-led electricity cost advisory for Indian businesses. We own no plant and sell no power; we are paid from the savings we find.",
};

const FACTS: [string, string][] = [
  [
    "What we do",
    "We read business electricity bills against the state tariff order, fix what is being overcharged, and, where it pays, help the business buy cheaper power through open access, group captive or a PPA.",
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
    "The bill audit is free. Fixes and power purchase are paid as a share of verified savings on your actual bills, agreed in writing against a baseline before we start.",
  ],
  [
    "Where our numbers come from",
    "Regulators' own orders: tariff orders, open access charges and connectivity records from CERC, CTUIL and the state commissions. Every figure on this site links to its source.",
  ],
  [
    "Who you'll deal with",
    "Aditya Singh, founder: 11 years running operations and costs for large businesses. Every audit report is checked and sent by Aditya, and WhatsApp and email reach Aditya directly. Power is sold by licensed traders and developers who sign with you directly.",
  ],
];

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">About Deft Power Solutions</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          An independent electricity cost advisory for Indian businesses. We find what your bill is overcharging, in rupees,
          and we are paid only from what we save you.
        </p>
        <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/15">
          {FACTS.map(([t, b]) => (
            <div key={t} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="font-display text-lg font-semibold">{t}</dt>
              <dd className="leading-relaxed text-muted-foreground">{b}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="font-semibold">Talk to us</h2>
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
            <h2 className="font-semibold">See the work first</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/analyze/?sample=haryana" className="text-primary hover:underline">Sample audit: Haryana (DHBVN)</Link></li>
              <li><Link href="/analyze/?sample=maharashtra" className="text-primary hover:underline">Sample audit: Maharashtra (MSEDCL)</Link></li>
              <li><Link href="/data/" className="text-primary hover:underline">The data desk: plant lists by state</Link></li>
              <li><Link href="/guides/" className="text-primary hover:underline">Guides, with sources</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
