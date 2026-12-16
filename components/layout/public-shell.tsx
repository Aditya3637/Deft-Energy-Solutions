import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Brand } from "@/components/layout/brand";
import { CONTACT, WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

const NAV = [
  { label: "Businesses", href: "/solutions" },
  { label: "PPA deals", href: "/ppa" },
  { label: "Net zero", href: "/net-zero" },
  { label: "Generators", href: "/green-power/sell" },
  { label: "Data", href: "/data" },
  { label: "Guides", href: "/guides" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

const FOOTER: { h: string; links: [string, string][] }[] = [
  { h: "Businesses", links: [["Free bill audit", "/contact"], ["Solutions", "/solutions"], ["See a sample audit", "/analyze/?sample=haryana"], ["ROI calculator", "/roi-calculator"], ["How we charge", "/pricing"]] },
  { h: "Power deals", links: [["How a PPA deal works", "/ppa"], ["Net zero for Scope 2", "/net-zero"], ["Buy green power", "/green-power/buy"], ["For generators", "/green-power/sell"], ["Green power hub", "/green-power"]] },
  { h: "Data", links: [["Developer pipeline", "/data"], ["Capacity by state", "/green-power/supply-tracker"], ["Power Cost Tracker", "/updates"], ["Methodology", "/green-power/methodology"]] },
  { h: "Learn", links: [["About us", "/about"], ["Guides", "/guides"], ["FAQ", "/#faq"], ["Contact", "/contact"]] },
];

/**
 * Marketing / pre-login shell: sticky header, normal page scroll, footer.
 * (DoD: links go somewhere real; sticky header stays pinned on scroll.)
 */
export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="print:hidden sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:gap-6 sm:px-6">
          <Brand />
          <nav className="hidden items-center gap-5 whitespace-nowrap text-sm lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" asChild className="hidden sm:inline-flex">
              <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 text-[#1a9e4b]" /> WhatsApp
              </a>
            </Button>
            <Button asChild>
              <Link href="/contact">
                <span className="sm:hidden">Free audit</span>
                <span className="hidden sm:inline">Free bill audit</span>
              </Link>
            </Button>
            {/* Phone menu: native <details>, no client JS needed */}
            <details className="relative lg:hidden">
              <summary
                aria-label="Menu"
                className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-input [&::-webkit-details-marker]:hidden"
              >
                <Menu className="h-4 w-4" />
              </summary>
              <nav className="absolute right-0 top-12 w-48 rounded-lg border bg-background p-2 shadow-lg">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </details>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* WhatsApp is how most owners share a bill, so keep it one tap away on every screen */}
      <a
        href={whatsappLink(WHATSAPP_BILL_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="print:hidden fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center gap-2 rounded-full bg-[#25D366] text-ink shadow-lg transition-transform hover:-translate-y-0.5 sm:h-12 sm:w-auto sm:px-5"
      >
        <MessageCircle className="h-6 w-6 sm:h-5 sm:w-5" />
        <span className="hidden text-sm font-medium sm:inline">WhatsApp your bill</span>
      </a>

      <footer className="print:hidden bg-ink text-background">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <p className="font-display text-xl font-semibold">Deft Power Solutions</p>
            <p className="mt-2 max-w-xs text-sm text-background/70">
              Independent electricity manager for Indian businesses. Paid from the saving, never by the units you buy.
            </p>
            <div className="mt-5 space-y-1.5 text-sm">
              <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-medium text-[#25D366] hover:underline">
                <MessageCircle className="h-4 w-4" /> WhatsApp {CONTACT.phoneDisplay}
              </a>
              <a href={`tel:${CONTACT.phoneE164}`} className="block text-background/80 hover:text-background">Call {CONTACT.phoneDisplay}</a>
              <a href={`mailto:${CONTACT.email}`} className="block text-background/80 hover:text-background">{CONTACT.email}</a>
            </div>
          </div>
          {FOOTER.map((col) => (
            <div key={col.h}>
              <p className="text-sm font-semibold">{col.h}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map(([label, href]) => (
                  <li key={href}><Link href={href} className="text-background/70 hover:text-background">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-background/15">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-3 px-4 py-5 text-xs text-background/60 sm:px-6">
            <span>© {new Date().getFullYear()} Deft Power Solutions. Every figure on this site is sourced to a regulator, ministry or grid operator document, with its date.</span>
            <span className="flex gap-4">
              <Link href="/privacy" className="hover:text-background">Privacy</Link>
              <Link href="/terms" className="hover:text-background">Terms</Link>
              <Link href="/credits" className="hover:text-background">Photo credits</Link>
              <Link href="/login" className="hover:text-background">Client sign in</Link>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
