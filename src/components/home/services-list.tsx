import Button from "../button";
import Reveal from "../reveal";
import Section from "../section";
import { services } from "@/content/services";

interface ServicesListProps {
  title?: string;
  intro?: string;
  /** Link abaixo da introdução, com texto âncora descritivo. */
  link?: { href: string; label: string };
  /** Em páginas com h1 próprio, o título da lista é h2. */
  id?: string;
}

export default function ServicesList({
  title = "Tudo o que sua empresa precisa para crescer no Instagram",
  intro = "Não entregamos serviços soltos. Cuidamos de todo o processo, do conteúdo ao tráfego pago.",
  link = { href: "/servicos", label: "Ver todos os serviços" },
  id = "servicos-lista",
}: ServicesListProps) {
  return (
    <Section id={id} labelledBy="services-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2
            id="services-heading"
            className="font-manrope text-title font-extrabold text-ink"
          >
            {title}
          </h2>
          <p className="mt-5 text-lg text-ink-soft">{intro}</p>
          {link && (
            <div className="mt-6">
              <Button href={link.href} variant="ghost">
                {link.label}
              </Button>
            </div>
          )}
        </div>

        <Reveal as="ul" stagger className="lg:col-span-8">
          {services.map((service) => (
            <li
              key={service.title}
              className="grid gap-2 border-t border-line py-6 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-8"
            >
              <h3 className="font-manrope text-xl font-bold text-ink md:col-span-5">
                {service.title}
              </h3>
              <p className="text-ink-soft md:col-span-7">
                {service.description}
              </p>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
