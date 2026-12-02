import Button from "@/components/button";
import ConversionSection from "@/components/conversion-section";
import MethodSteps from "@/components/home/method-steps";
import PageHero from "@/components/page-hero";
import ServicesList from "@/components/home/services-list";
import WorkSection from "@/components/work-section";
import { servicesJsonLd, toJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  path: "/servicos",
  title: "Serviços de marketing para Instagram",
  description:
    "Gestão de Instagram, conteúdo, gravação no local, postagens, stories e tráfego pago para empresas. Veja o que a Nery Assessoria faz.",
});

export default function ServicesPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(servicesJsonLd) }}
      />
      <PageHero
        title="Estratégia, conteúdo e tráfego trabalhando juntos"
        lead="Cuidamos de todo o seu Instagram, do conteúdo ao tráfego pago, com estratégia e foco em resultado."
      >
        <Button href="/contato" onDark>
          Solicitar orçamento
        </Button>
      </PageHero>
      <ServicesList
        title="O que fazemos"
        intro="Gravação, edição, postagem e anúncios, tudo no mesmo processo."
        link={{ href: "/sobre", label: "Conheça a história da Nery Assessoria" }}
      />
      <MethodSteps />
      <WorkSection
        title="Exemplos de trabalho"
        intro="Conteúdos produzidos para clientes, no formato em que são publicados."
      />
      <ConversionSection />
    </div>
  );
}
