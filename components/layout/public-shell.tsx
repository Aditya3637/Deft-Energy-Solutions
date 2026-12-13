import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Brand } from "@/components/layout/brand";
import { CONTACT, WHATSAPP_BILL_TEXT, whatsappLink } from "@/lib/contact";

const NAV = [
  { label: "Businesses", href: "/solutions" },
  { label: "PPA deals", href: "/ppa" },
  { label: "Generators", href: "/green-power/sell" },
  { label: "Data", href: "/green-power" },
  { label: "Guides", href: "/guides" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

/**
 * Marketing / pre-login shell: sticky header, normal page scroll, footer.
 * (DoD: links go somewhere real; sticky header stays pinned on scroll.)
 */
export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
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
            <Button variant="ghost" asChild className="hidden sm:inline-flex">
              <a href={whatsappLink(WHATSAPP_BILL_TEXT)} target="_blank" rel="noopener noreferrer">
                WhatsApp us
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

      {/* Phone: WhatsApp is how most owners share a bill, so keep it one tap away */}
      <a
        href={whatsappLink(WHATSAPP_BILL_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg sm:hidden"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      <footer className="border-t bg-card">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Brand />
          <p>
            © {new Date().getFullYear()} Deft Power Solutions ·{" "}
            <a href={`tel:${CONTACT.phoneE164}`} className="hover:text-foreground">{CONTACT.phoneDisplay}</a> ·{" "}
            <a href={`mailto:${CONTACT.email}`} className="hover:text-foreground">{CONTACT.email}</a>
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/solutions" className="hover:text-foreground">Solutions</Link>
            <Link href="/guides" className="hover:text-foreground">Guides</Link>
            <Link href="/updates" className="hover:text-foreground">Power Cost Tracker</Link>
            <Link href="/green-power/supply-tracker" className="hover:text-foreground">Green power supply tracker</Link>
            <Link href="/ppa" className="hover:text-foreground">PPA deals</Link>
            <Link href="/green-power/sell" className="hover:text-foreground">For generators</Link>
            <Link href="/#faq" className="hover:text-foreground">FAQ</Link>
            <Link href="/pricing" className="hover:text-foreground">How we charge</Link>
            <Link href="/contact" className="hover:text-foreground">Contact</Link>
            <Link href="/analyze" className="hover:text-foreground">Sample report</Link>
            <Link href="/roi-calculator" className="hover:text-foreground">ROI calculator</Link>
            <Link href="/login" className="hover:text-foreground">Client sign in</Link>
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <Link href="/credits" className="hover:text-foreground">Photo credits</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
