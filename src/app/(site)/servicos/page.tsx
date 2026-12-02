import Button from "@/components/button";
import ConversionSection from "@/components/conversion-section";
import MethodSteps from "@/components/home/method-steps";
import PageHero from "@/components/page-hero";
import ServicesList from "@/components/home/services-list";
import WorkSection from "@/components/work-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Serviços de Marketing no Instagram",
  description:
    "Gestão de Instagram, criação de conteúdo, gravações no local e tráfego pago focados em crescimento e posicionamento profissional.",
  alternates: { canonical: "/servicos" },
  openGraph: {
    type: "website",
    url: "/servicos",
    title: "Serviços de Marketing no Instagram | Nery Assessoria Marketing",
    description: "Gestão de Instagram, criação de conteúdo, gravações no local e tráfego pago focados em crescimento e posicionamento profissional.",
  },
};

export default function ServicesPage() {
  return (
    <div>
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
        showLink={false}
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
