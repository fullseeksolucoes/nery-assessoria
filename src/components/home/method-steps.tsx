import Section from "../section";
import Reveal from "../reveal";
import { methodSteps } from "@/content/method";

/** O método é uma sequência real, por isso os passos são numerados. */
export default function MethodSteps() {
  return (
    <Section tone="wash" id="metodo" labelledBy="method-heading">
      <h2
        id="method-heading"
        className="max-w-2xl font-manrope text-title font-extrabold text-ink"
      >
        Como o trabalho acontece
      </h2>
      <Reveal as="ol" stagger className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {methodSteps.map((step, i) => (
          <li key={step.title} className="border-t-2 border-brand pt-5">
            <p
              className="font-manrope text-4xl font-extrabold text-brand"
              aria-hidden="true"
            >
              {i + 1}
            </p>
            <h3 className="mt-3 font-manrope text-xl font-bold text-ink">
              <span className="sr-only">Passo {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-ink-soft">{step.description}</p>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
