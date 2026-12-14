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
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Talk to an advisor</h1>
          <p className="mt-3 text-muted-foreground">
            Send us one electricity bill. We review it line by line and tell you, in
            rupees, what you are overpaying and how to stop it. The audit is free; if you want us to
            fix it, you pay only from the savings.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li>
              <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                <MessageCircle className="h-4 w-4 text-primary" /> WhatsApp a photo of your bill
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phoneE164}`} className="inline-flex items-center gap-2 hover:text-primary">
                <Phone className="h-4 w-4 text-primary" /> {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-primary">
                <Mail className="h-4 w-4 text-primary" /> {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="rounded-md border border-ink/15 bg-white p-6">
          <LeadForm source="Contact page" />
        </div>
      </section>
    </PublicShell>
  );
}
