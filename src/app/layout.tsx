import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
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
    default: `${SITE_NAME_FULL} | Gestão de Instagram em BH`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Gravação, edição, postagens e tráfego pago em um só lugar. Marketing completo para empresas de Belo Horizonte e região.",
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
        <ToastContainer
          position="top-right"
          autoClose={4000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </body>
    </html>
  );
}
