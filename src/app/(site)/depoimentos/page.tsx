import ConversionSection from "@/components/conversion-section";
import PageHero from "@/components/page-hero";
import ResultsSection from "@/components/results-section";
import TestimonialList from "@/components/testimonial-list";
import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  path: "/depoimentos",
  title: "Depoimentos de clientes",
  description:
    "Veja o que clientes dizem sobre o trabalho da Nery Assessoria em gestão de Instagram e marketing.",
});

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
