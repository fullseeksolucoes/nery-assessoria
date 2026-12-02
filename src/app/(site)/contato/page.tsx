import ContactForm from "@/components/contact-form";
import ContactInfo from "@/components/contact-info";
import ContactMap from "@/components/contact-map";
import PageHero from "@/components/page-hero";
import PartnerCompanies from "@/components/partner-companies";
import Section from "@/components/section";
import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  path: "/contato",
  title: "Solicite um orçamento de marketing",
  description:
    "Peça um orçamento de marketing para a sua empresa. Fale com a Nery Assessoria pelo formulário, por e-mail ou pelo WhatsApp.",
});

export default function ContactPage() {
  return (
    <div>
      <PageHero
        title="Fale com a Nery Assessoria"
        lead="Pronto para elevar seu marketing? Preencha o formulário ou chame no WhatsApp."
      />
      <Section id="formulario" labelledBy="contact-heading">
        <h2 id="contact-heading" className="sr-only">
          Formulário e canais de contato
        </h2>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Section>
      <ContactMap />
      <PartnerCompanies />
    </div>
  );
}
