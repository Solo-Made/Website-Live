import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, COMPANY } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/inter-latin-ext-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Calcuu – De app voor schilders: calculatie en offerte op locatie",
    template: "%s | Calcuu",
  },
  description:
    "Met Calcuu maak je calculaties en offertes direct op locatie. Opname, uren, materiaal en offerte in één app voor schilders. Probeer 14 dagen gratis.",
  applicationName: "Calcuu",
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Calcuu",
    url: SITE_URL,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Calcuu – Klaar op locatie." }],
  },
  twitter: { card: "summary_large_image" },
  appleWebApp: { title: "Calcuu" },
  other: { "apple-itunes-app": "app-id=1609226426" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#242447",
  width: "device-width",
  initialScale: 1,
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Calcuu",
  legalName: COMPANY.name,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  email: COMPANY.email,
  vatID: COMPANY.btw,
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    postalCode: COMPANY.postalCode,
    addressLocality: COMPANY.city,
    addressCountry: "NL",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${GeistSans.variable} ${GeistMono.variable} ${inter.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
