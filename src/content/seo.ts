/**
 * Títulos, descriptions e datas de cada página, num único lugar.
 * - title: sem a marca (o template do layout acrescenta " | Nery Assessoria").
 * - absoluteTitle: título completo, sem template (só a home).
 * - lastModified: atualize quando o CONTEÚDO da página mudar (alimenta o sitemap).
 * Limites: título completo até ~60 caracteres; description até ~155.
 */
export type PageSeo = {
  path: string;
  title: string;
  absoluteTitle?: string;
  description: string;
  lastModified: string; // AAAA-MM-DD
};

export const pages = {
  home: {
    path: "/",
    title: "Início",
    absoluteTitle: "Nery Assessoria Marketing | Gestão de Instagram em BH",
    description:
      "Gravação, edição, postagens e tráfego pago em um só lugar. Marketing completo para empresas de Belo Horizonte e região.",
    lastModified: "2026-12-02",
  },
  sobre: {
    path: "/sobre",
    title: "Sobre a assessoria de marketing",
    description:
      "Conheça a Nery Assessoria: nossa história, no que acreditamos e como cuidamos do Instagram de empresas de Belo Horizonte e região.",
    lastModified: "2026-12-02",
  },
  servicos: {
    path: "/servicos",
    title: "Serviços de marketing para Instagram",
    description:
      "Gestão de Instagram, conteúdo, gravação no local, postagens, stories e tráfego pago para empresas. Veja o que a Nery Assessoria faz.",
    lastModified: "2026-12-02",
  },
  depoimentos: {
    path: "/depoimentos",
    title: "Depoimentos de clientes",
    description:
      "Veja o que clientes dizem sobre o trabalho da Nery Assessoria em gestão de Instagram e marketing.",
    lastModified: "2026-12-02",
  },
  contato: {
    path: "/contato",
    title: "Solicite um orçamento de marketing",
    description:
      "Peça um orçamento de marketing para a sua empresa. Fale com a Nery Assessoria pelo formulário, por e-mail ou pelo WhatsApp.",
    lastModified: "2026-12-02",
  },
  privacidade: {
    path: "/politica-de-privacidade",
    title: "Política de Privacidade",
    description:
      "Entenda como coletamos, usamos e protegemos seus dados ao utilizar o site da Nery Assessoria.",
    lastModified: "2026-01-06",
  },
  termos: {
    path: "/termos-de-servico",
    title: "Termos de Serviço",
    description:
      "Conheça os termos e condições para utilização dos serviços e do site da Nery Assessoria.",
    lastModified: "2026-01-06",
  },
} satisfies Record<string, PageSeo>;

/**
 * PENDENTE (aguardando o cliente confirmar a cidade-base): quando confirmado,
 * copie este valor para pages.home.absoluteTitle. Ainda NÃO está em uso.
 */
export const HOME_TITLE_AFTER_CITY_CONFIRMED =
  "Assessoria de Marketing em BH | Nery Assessoria";
