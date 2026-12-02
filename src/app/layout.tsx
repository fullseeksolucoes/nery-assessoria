import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/analytics";
import CookieBanner from "@/components/cookie-banner";
import { pages } from "@/content/seo";
import { GA_ID } from "@/lib/analytics";
import { SHOW_PLACEHOLDERS } from "@/lib/env";
import { siteJsonLd, toJsonLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_NAME_FULL, SITE_URL } from "@/lib/seo";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2b1b4d",
};

// Cada página define title, description, canonical e Open Graph via
// pageMetadata() (src/lib/seo.ts). A imagem OG vem de app/opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: pages.home.absoluteTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: pages.home.description,
  authors: [{ name: SITE_NAME_FULL }],
  creator: SITE_NAME_FULL,
  publisher: SITE_NAME_FULL,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  category: "Marketing",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(siteJsonLd) }}
        />
      </head>
      <body className={`${manrope.variable} ${inter.variable} antialiased`}>
        {children}
        {GA_ID && (
          <>
            <CookieBanner showReviewNote={SHOW_PLACEHOLDERS} />
            <Analytics />
          </>
        )}
      </body>
    </html>
  );
}
