import {
  Layers,
  Lightbulb,
  Video,
  CalendarDays,
  TrendingUp,
  Paintbrush,
} from "lucide-react";

import ServiceCard from "./service-card";
import { services } from "@/content/services";

const icons = [Layers, Lightbulb, Video, CalendarDays, TrendingUp, Paintbrush];

export default function ServicesSection() {
  return (
    <section
      className="py-12"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-3xl mx-auto mb-16">
          <h2
            id="services-heading"
            className="font-manrope font-bold text-3xl md:text-4xl text-primary mb-4"
          >
            Tudo o que sua empresa precisa para crescer no Instagram
          </h2>

          <p className="text-ink-soft">
            Não entregamos serviços soltos. Cuidamos de todo o processo, do
            conteúdo ao tráfego pago, com estratégia e foco em resultado real.
          </p>
        </header>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          role="list"
          aria-label="Lista de serviços"
        >
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <ServiceCard
                key={service.title}
                index={index}
                icon={<Icon className="h-8 w-8" aria-hidden="true" />}
                title={service.title}
                description={service.description}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
