import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Curtain } from "@/components/curtain";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { WhatsAppLauncher } from "@/components/whatsapp-launcher";
import { email, officeList, siteName, siteUrl } from "@/content/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], style: ["normal", "italic"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  applicationName: siteName,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#111215" };

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organisation`,
  name: siteName,
  legalName: "Kamuchi Engineering Pty Limited",
  url: siteUrl,
  logo: `${siteUrl}/brand/kamuchi-logo.svg`,
  email,
  areaServed: ["South Africa", "Zambia"],
  contactPoint: officeList.map((office) => ({
    "@type": "ContactPoint",
    contactType: "customer service",
    name: `${office.city} office`,
    telephone: office.phoneE164,
    email,
    areaServed: office.countryCode,
  })),
  location: officeList.map((office) => ({
    "@type": "Place",
    name: `${office.legalName}, ${office.city}`,
    address: {
      "@type": "PostalAddress",
      ...(office.streetAddress && { streetAddress: office.streetAddress }),
      addressLocality: office.city,
      addressCountry: office.countryCode,
    },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${cormorant.variable} ${manrope.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="font-sans">
        <a
          href="#main"
          className="btn btn-red fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <WhatsAppLauncher />
        <Curtain />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
