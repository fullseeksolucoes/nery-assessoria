import Section from "./section";
import WorkStrip from "./media/work-strip";
import { visibleMedia, workStrip } from "@/content/media";

export default function WorkSection({ intro }: { intro?: string }) {
  if (visibleMedia(workStrip).length === 0) return null;

  return (
    <Section tone="white" id="trabalhos" labelledBy="work-heading">
      <h2
        id="work-heading"
        className="max-w-2xl font-manrope text-title font-extrabold text-ink"
      >
        Exemplos de trabalho
      </h2>
      {intro && <p className="mt-5 max-w-xl text-lg text-ink-soft">{intro}</p>}
      <div className="mt-10">
        <WorkStrip />
      </div>
    </Section>
  );
}
