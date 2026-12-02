import { SITE_NAME_FULL, SITE_URL } from "./seo";
import { services } from "@/content/services";

const ORG_ID = `${SITE_URL}/#organization`;

const areaServed = [
  { "@type": "City", name: "Belo Horizonte" },
  {
    "@type": "AdministrativeArea",
    name: "Região Metropolitana de Belo Horizonte",
  },
];

/** Serializa para <script type="application/ld+json"> sem permitir "</script>". */
export const toJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/**
 * Dados institucionais. Só entra o que o site já publica e é verificável.
 * PENDENTE com o dono (ver RELATORIO): endereço completo, horário de
 * atendimento, coordenadas e faixa de preço. Não inventar.
 */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME_FULL,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo/logo-horizontal.png`,
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+55-31-99656-9568",
        email: "contato@neryassessoria.com.br",
        contactType: "customer service",
        availableLanguage: "Portuguese",
      },
      sameAs: [
        "https://www.instagram.com/nery.assessoria/",
        "https://www.facebook.com/share/16cuNUoQcV/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME_FULL,
      publisher: { "@id": ORG_ID },
      inLanguage: "pt-BR",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#localbusiness`,
      name: SITE_NAME_FULL,
      url: SITE_URL,
      image: `${SITE_URL}/logo/logo-horizontal.png`,
      telephone: "+55-31-99656-9568",
      email: "contato@neryassessoria.com.br",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Belo Horizonte",
        addressRegion: "MG",
        addressCountry: "BR",
      },
      areaServed,
      parentOrganization: { "@id": ORG_ID },
      sameAs: [
        "https://www.instagram.com/nery.assessoria/",
        "https://www.facebook.com/share/16cuNUoQcV/",
      ],
    },
  ],
};

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Um Service por serviço listado (e visível) em /servicos. */
export const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": services.map((s) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/servicos#${slug(s.title)}`,
    name: s.title,
    description: s.description,
    serviceType: s.title,
    provider: { "@id": ORG_ID },
    areaServed,
    url: `${SITE_URL}/servicos`,
  })),
};
