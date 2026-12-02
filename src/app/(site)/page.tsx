import ConversionSection from "@/components/conversion-section";
import Hero from "@/components/home/hero";
import MethodSteps from "@/components/home/method-steps";
import PartnerCompanies from "@/components/partner-companies";
import Proof from "@/components/home/proof";
import ServicesList from "@/components/home/services-list";
import TeamSpace from "@/components/home/team-space";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assessoria de Marketing para Instagram",
  description:
    "Gestão completa do Instagram com estratégia, conteúdo profissional e tráfego pago para empresas que buscam resultado real.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Assessoria de Marketing para Instagram | Nery Assessoria Marketing",
    description: "Gestão completa do Instagram com estratégia, conteúdo profissional e tráfego pago para empresas que buscam resultado real.",
  },
};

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
