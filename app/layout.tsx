import type { Metadata } from "next";
import { Caveat, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-brand", display: "swap" });
const plexSerif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-hand", display: "swap" });
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { SiteAnalytics } from "@/components/site-analytics";
import { LeadRef } from "@/components/site/lead-ref";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  metadataBase: new URL("https://deftpowersolutions.com"),
  // The GitHub Pages export is a duplicate of the real site; keep it out of search.
  robots: process.env.VERCEL ? undefined : { index: false, follow: true },
  openGraph: {
    siteName: "Deft Power Solutions",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Deft Power Solutions: your independent electricity manager" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  // Google Search Console: set NEXT_PUBLIC_GSC_VERIFICATION on Vercel to the code Google gives.
  // Google is verified through DNS (domain property). Bing Webmaster Tools uses this meta tag.
  verification: {
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : {}),
    other: { "msvalidate.01": "406DC0C2508727F142C66BA34D28AB7A" },
  },
  title: {
    default: "Deft Power Solutions · Your independent electricity manager",
    template: "%s · Deft Power Solutions",
  },
  description:
    "Independent power deal advisor for Indian businesses and generators: free bill audits, landed-cost modelling, and open access, group captive and solar or wind PPAs. We sell no power; every fee is disclosed.",
};

// The company's profiles elsewhere (LinkedIn company page etc.). Add URLs here once they exist;
// search engines and AI tools use them to tie the site to the company.
const SAME_AS: string[] = [];

// Who we are, for search engines. No address or ratings until they exist.
const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  name: "Deft Power Solutions",
  alternateName: "Deft Power",
  url: "https://deftpowersolutions.com",
  description:
    "Independent power deal advisor for Indian businesses and generators: bill audits, open access, group captive and renewable PPAs, consumption automation. Sells no power.",
  email: "founder@deftai.in",
  telephone: "+91-98373-73637",
  areaServed: ["Haryana", "Tamil Nadu", "Maharashtra", "Uttar Pradesh", "Delhi", "Rajasthan", "Punjab"],
  knowsAbout: [
    "Electricity tariffs for Indian businesses",
    "Green energy open access",
    "Captive and group captive solar",
    "Contract demand and power factor",
    "Time-of-day tariffs",
    "Electricity bill audits",
  ],
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  logo: "https://deftpowersolutions.com/logo-512.png",
  image: "https://deftpowersolutions.com/logo-512.png",
};

// Tells Google the site's name, so results read "Deft Power Solutions", not a page title.
const SITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Deft Power Solutions",
  alternateName: ["Deft Power", "Deft Power Solutions India", "deftpowersolutions.com"],
  url: "https://deftpowersolutions.com/",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plex.variable} ${plexSerif.variable} ${caveat.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <LocaleProvider>
          <ToastProvider>{children}</ToastProvider>
        </LocaleProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSONLD) }} />
        {process.env.VERCEL ? <SiteAnalytics /> : null}
        <LeadRef />
      </body>
    </html>
  );
}
