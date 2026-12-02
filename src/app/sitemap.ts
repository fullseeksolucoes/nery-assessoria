import type { MetadataRoute } from "next";
import { pages } from "@/content/seo";
import { SITE_URL } from "@/lib/seo";

// Datas vêm de src/content/seo.ts (lastModified). /obrigado fica de fora: é noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: new Date(lastModified),
  }));
}
