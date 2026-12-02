import ConversionSection from "@/components/conversion-section";
import PageHero from "@/components/page-hero";
import ResultsSection from "@/components/results-section";
import TestimonialList from "@/components/testimonial-list";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Depoimentos de Clientes",
  description:
    "Veja o que nossos clientes dizem sobre a Nery Assessoria. Resultados reais de empresas que cresceram no Instagram com nossa gestão estratégica.",
  alternates: { canonical: "/depoimentos" },
  openGraph: {
    type: "website",
    url: "/depoimentos",
    title: "Depoimentos de Clientes | Nery Assessoria Marketing",
    description:
      "Resultados reais de empresas que cresceram no Instagram com nossa gestão estratégica.",
  },
};

export default function DepoimentosPage() {
  return (
    <div>
      <PageHero
        title="O que nossos clientes dizem"
        lead="Depoimentos de quem já trabalha com a Nery Assessoria."
      />
      <TestimonialList />
      <ResultsSection />
      <ConversionSection />
    </div>
  );
}
