import ConversionSection from "@/components/conversion-section";
import Hero from "@/components/home/hero";
import MethodSteps from "@/components/home/method-steps";
import PartnerCompanies from "@/components/partner-companies";
import Proof from "@/components/home/proof";
import ServicesList from "@/components/home/services-list";
import TeamSpace from "@/components/home/team-space";
import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  path: "/",
  absoluteTitle: "Nery Assessoria Marketing | Gestão de Instagram em BH",
  title: "Início",
  description:
    "Gravação, edição, postagens e tráfego pago em um só lugar. Marketing completo para empresas de Belo Horizonte e região.",
});

export default function HomePage() {
  return (
    <div>
      <Hero />
      <PartnerCompanies />
      <ServicesList />
      <MethodSteps />
      <TeamSpace />
      <Proof />
      <ConversionSection />
    </div>
  );
}
