import Beliefs from "@/components/about/beliefs";
import Button from "@/components/button";
import ConversionSection from "@/components/conversion-section";
import MethodSteps from "@/components/home/method-steps";
import PageHero from "@/components/page-hero";
import SpaceSection from "@/components/about/space-section";
import Story from "@/components/about/story";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre a Nery Assessoria",
  description:
    "Conheça a Nery Assessoria e nossa forma estratégica de ajudar empresas a crescerem no Instagram com consistência e responsabilidade.",
  alternates: { canonical: "/sobre" },
  openGraph: {
    type: "website",
    url: "/sobre",
    title: "Sobre a Nery Assessoria | Nery Assessoria Marketing",
    description: "Conheça a Nery Assessoria e nossa forma estratégica de ajudar empresas a crescerem no Instagram com consistência e responsabilidade.",
  },
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title="Sobre a Nery Assessoria"
        lead="Gestão completa do Instagram com estratégia, conteúdo profissional e foco em resultado real."
      >
        <Button href="/contato" onDark>
          Solicitar orçamento
        </Button>
      </PageHero>
      <Story />
      <Beliefs />
      <MethodSteps />
      <SpaceSection />
      <ConversionSection />
    </div>
  );
}
