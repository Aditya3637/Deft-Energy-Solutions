import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { Audience, btn, type Who } from "@/components/site/kit";
import { WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

/** The ask at the foot of every page, worded for whoever the page is for. */
export function ClosingCta({ who = ["owners", "managers"] }: { who?: Who | Who[] }) {
  const list = Array.isArray(who) ? who : [who];
  const dev = list.length === 1 && list[0] === "developers";
  return (
    <section className="blueprint bg-ink text-white">
      <div className="mx-auto grid w-full max-w-6xl items-end gap-10 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <div>
          <Audience who={who} dark className="mb-5" />
          <h2 className="max-w-2xl text-4xl font-medium sm:text-5xl">
            {dev ? "Tell us what you can supply. We'll tell you who can buy it." : "Send us one bill. We'll show you the money."}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            {dev
              ? "Technology, MW and where the plant connects is enough to start. Nothing is published without your consent."
              : "The audit is free, the report comes back on WhatsApp within one working day, and you pay nothing unless we save you money."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {dev ? (
            <Link href="/green-power/sell/" className={btn.light}>Send plant details</Link>
          ) : (
            <>
              <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-md bg-[#25D366] px-6 text-base font-medium text-ink hover:bg-[#25D366]/90">
                <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp your bill
              </a>
              <Link href="/contact/" className={btn.ghostDark}>Leave your number</Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
