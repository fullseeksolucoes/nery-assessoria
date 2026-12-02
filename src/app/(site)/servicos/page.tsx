import ConversionSection from "@/components/conversion-section";
import HowWeWork from "@/components/how-we-work-section";
import ServiceHero from "@/components/service-hero";
import ServicesSection from "@/components/services-section";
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
      <ServiceHero />
      <ServicesSection />
      <HowWeWork />
      <ConversionSection />
    </div>
  );
}
