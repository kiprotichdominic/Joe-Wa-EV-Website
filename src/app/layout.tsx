import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Geist } from "next/font/google";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { LanguageProvider } from "@/components/language";
import { PromoBubble } from "@/components/promo-bubble";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { site } from "@/lib/site";

import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["italic", "normal"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · Electric cars for ride-hailing in Nairobi`, template: `%s · ${site.name}` },
  description: site.description,
  // Studio credit: <meta name="author">, <link rel="author">, <meta name="creator">.
  authors: [{ name: "Chesogori Studio", url: "https://www.chesogori.com/" }],
  creator: "Chesogori Studio",
  publisher: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_KE", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${geist.variable} ${barlow.variable}`}>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before hydration. */}
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-volt focus:px-4 focus:py-2 focus:font-semibold">
          Skip to content
        </a>
        <LanguageProvider>
          <Header />
          <main id="main">{children}</main>
        </LanguageProvider>
        <Footer />
        <PromoBubble />
        <WhatsAppButton />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: site.name,
            url: site.url,
            logo: `${site.url}/logo.png`,
            telephone: site.phone,
            email: site.email,
            address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
          }}
        />
      </body>
    </html>
  );
}
