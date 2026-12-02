import Image from "next/image";
import Reveal from "../reveal";
import Button from "../button";
import Section from "../section";
import ResultStat from "../media/result-stat";
import { visibleResults } from "@/content/results";
import { testimonials } from "@/content/testimonials";

export default function Proof() {
  const results = visibleResults();

  return (
    <Section id="prova" labelledBy="proof-heading">
      <h2
        id="proof-heading"
        className="max-w-2xl font-manrope text-title font-extrabold text-ink"
      >
        O que dizem os clientes
      </h2>

      <Reveal as="ul" stagger className="mt-10 grid gap-6 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.name}>
            <figure className="flex h-full flex-col rounded-(--radius-card) border border-line bg-white p-6">
              <blockquote className="flex-1 text-lg leading-relaxed text-ink">
                <p>“{t.testimonial}”</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                {t.photoAuthorized && (
                  <Image
                    draggable={false}
                    src={t.photo}
                    alt={`${t.name}, ${t.job} na ${t.entreprise}`}
                    width={40}
                    height={40}
                    className="size-10 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="font-bold text-ink">{t.name}</p>
                  <p className="text-sm text-ink-soft">
                    {t.job}, {t.entreprise}
                  </p>
                </div>
              </figcaption>
            </figure>
          </li>
        ))}
      </Reveal>

      {results.length > 0 && (
        <>
          <h3 className="mt-14 font-manrope text-xl font-bold text-ink">
            Resultados
          </h3>
          <Reveal as="ul" stagger className="mt-5 grid gap-4 sm:grid-cols-3">
            {results.map((r) => (
              <li key={r.id}>
                <ResultStat result={r} />
              </li>
            ))}
          </Reveal>
        </>
      )}

      <div className="mt-8">
        <Button href="/depoimentos" variant="ghost">
          Ver todos os depoimentos
        </Button>
      </div>
    </Section>
  );
}
