import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Noto_Serif_Devanagari } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Curtain, curtainScript } from "@/components/brand/Curtain";
import { products, toneStyles } from "@/content/products";
import { site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Only used for the word "लोक" on the Our Story page.
const devanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari-serif",
  subsets: ["devanagari"],
  weight: ["300"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | 100% Merino Wool Knitwear from Kathmandu`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "LOKAA",
    "100% merino wool",
    "merino sweaters",
    "knitwear",
    "Kathmandu",
    "Nepal",
    "wool sweaters",
    "cardigans",
    "Chabahil",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#062a29",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/lokaa-logo.png`,
  slogan: site.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.location.area,
    addressLocality: site.location.city,
    addressCountry: "NP",
  },
  sameAs: site.socials.map((s) => s.href),
};

/** Pages that open on a dark colour, where the header starts in ivory. */
const darkPaths = [
  "/merino",
  ...products.filter((p) => toneStyles[p.tone].dark).map((p) => `/collections/${p.slug}`),
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${devanagari.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: curtainScript }} />
      </head>
      <body className="flex min-h-svh flex-col bg-ivory font-sans text-charcoal">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <Curtain />
        <Providers>
          <Suspense fallback={null}>
            <SmoothScroll />
          </Suspense>
          <Suspense fallback={<Header pathname={null} darkPaths={darkPaths} />}>
            <Header darkPaths={darkPaths} />
          </Suspense>
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
