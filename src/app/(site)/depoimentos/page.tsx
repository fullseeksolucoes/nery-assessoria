import ConversionSection from "@/components/conversion-section";
import PageHero from "@/components/page-hero";
import ResultsSection from "@/components/results-section";
import TestimonialList from "@/components/testimonial-list";
import { pages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = pageMetadata(pages.depoimentos);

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
