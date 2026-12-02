import Image from "next/image";
import Reveal from "./reveal";
import Section from "./section";
import { testimonials } from "@/content/testimonials";

/** Lista editorial: uma citação por linha, sem cartões. Cresce com o conteúdo. */
export default function TestimonialList() {
  return (
    <Section id="depoimentos-lista" labelledBy="testimonials-heading">
      <h2 id="testimonials-heading" className="sr-only">
        Depoimentos
      </h2>
      <Reveal as="ul" stagger>
        {testimonials.map((t) => (
          <li
            key={t.name}
            className="grid gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-10"
          >
            <figure className="contents">
              <blockquote className="font-manrope text-xl font-semibold leading-snug text-ink md:col-span-8 md:text-2xl">
                <p>“{t.testimonial}”</p>
              </blockquote>
              <figcaption className="flex items-start gap-3 md:col-span-4">
                {t.photoAuthorized && (
                  <Image
                    draggable={false}
                    src={t.photo}
                    alt={`${t.name}, ${t.job} na ${t.entreprise}`}
                    width={48}
                    height={48}
                    className="size-12 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="font-bold text-ink">{t.name}</p>
                  <p className="text-ink-soft">
                    {t.job}, {t.entreprise}
                  </p>
                </div>
              </figcaption>
            </figure>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
