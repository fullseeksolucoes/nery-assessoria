import Button from "../button";
import Section from "../section";
import { services } from "@/content/services";

export default function ServicesList() {
  return (
    <Section id="servicos-lista" labelledBy="services-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2
            id="services-heading"
            className="font-manrope text-title font-extrabold text-ink"
          >
            Tudo o que sua empresa precisa para crescer no Instagram
          </h2>
          <p className="mt-5 text-lg text-ink-soft">
            Não entregamos serviços soltos. Cuidamos de todo o processo, do
            conteúdo ao tráfego pago.
          </p>
          <div className="mt-6">
            <Button href="/servicos" variant="ghost">
              Ver todos os serviços
            </Button>
          </div>
        </div>

        <ul className="lg:col-span-8">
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
        </ul>
      </div>
    </Section>
  );
}
