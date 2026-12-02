import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Atualize a data de uma página quando o conteúdo dela mudar de verdade.
// (/obrigado fica de fora de propósito: é noindex.)
const pages = [
  { path: "/", lastModified: "2026-12-02" },
  { path: "/sobre", lastModified: "2026-12-02" },
  { path: "/servicos", lastModified: "2026-12-02" },
  { path: "/depoimentos", lastModified: "2026-12-02" },
  { path: "/contato", lastModified: "2026-12-02" },
  { path: "/politica-de-privacidade", lastModified: "2026-01-06" },
  { path: "/termos-de-servico", lastModified: "2026-01-06" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: new Date(lastModified),
  }));
}
