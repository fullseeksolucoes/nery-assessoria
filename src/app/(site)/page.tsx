import ConversionSection from "@/components/conversion-section";
import Hero from "@/components/home/hero";
import MethodSteps from "@/components/home/method-steps";
import PartnerCompanies from "@/components/partner-companies";
import Proof from "@/components/home/proof";
import ServicesList from "@/components/home/services-list";
import TeamSpace from "@/components/home/team-space";
import { pages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = pageMetadata(pages.home);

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
