import type { Metadata } from "next";
import type { PageSeo } from "@/content/seo";

export const SITE_URL = "https://www.neryassessoria.com.br";
export const SITE_NAME = "Nery Assessoria";
export const SITE_NAME_FULL = "Nery Assessoria Marketing";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Nery Assessoria Marketing: gravação, postagens e tráfego pago para empresas",
};

/** Title, description, canonical, Open Graph e Twitter coerentes entre si. */
export function pageMetadata({
  path,
  title,
  absoluteTitle,
  description,
}: PageSeo): Metadata {
  const fullTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME_FULL,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
