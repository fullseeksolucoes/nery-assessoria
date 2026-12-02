import Beliefs from "@/components/about/beliefs";
import Button from "@/components/button";
import ConversionSection from "@/components/conversion-section";
import PageHero from "@/components/page-hero";
import SpaceSection from "@/components/about/space-section";
import Story from "@/components/about/story";
import { pages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = pageMetadata(pages.sobre);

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
      <SpaceSection />
      <ConversionSection />
    </div>
  );
}
