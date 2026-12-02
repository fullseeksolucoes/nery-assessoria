import Reveal from "./reveal";
import Section from "./section";
import ResultStat from "./media/result-stat";
import { visibleResults } from "@/content/results";

export default function ResultsSection() {
  const items = visibleResults();
  if (items.length === 0) return null;

  return (
    <Section tone="wash" id="resultados" labelledBy="results-heading">
      <h2
        id="results-heading"
        className="max-w-2xl font-manrope text-title font-extrabold text-ink"
      >
        Resultados dos clientes
      </h2>
      <Reveal as="ul" stagger className="mt-10 grid gap-4 sm:grid-cols-3">
        {items.map((r) => (
          <li key={r.id}>
            <ResultStat result={r} />
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
