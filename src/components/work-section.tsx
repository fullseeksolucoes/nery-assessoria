import Section from "./section";
import WorkStrip from "./media/work-strip";

export default function WorkSection({
  title = "Exemplos de trabalho",
  intro,
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <Section tone="white" id="trabalhos" labelledBy="work-heading">
      <h2
        id="work-heading"
        className="max-w-2xl font-manrope text-title font-extrabold text-ink"
      >
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-xl text-lg text-ink-soft">{intro}</p>}
      <div className="mt-10">
        <WorkStrip />
      </div>
    </Section>
  );
}
