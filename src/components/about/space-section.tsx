import Section from "../section";
import SpaceGallery from "../media/space-gallery";
import { spaceGallery, visibleMedia } from "@/content/media";

export default function SpaceSection() {
  if (visibleMedia(spaceGallery).length === 0) return null;

  return (
    <Section id="espaco" labelledBy="space-heading">
      <h2
        id="space-heading"
        className="max-w-2xl font-manrope text-title font-extrabold text-ink"
      >
        Onde o trabalho acontece
      </h2>
      <p className="mt-5 max-w-xl text-lg text-ink-soft">
        Gravamos no espaço de cada cliente, com preparação antes e edição
        depois.
      </p>
      <div className="mt-10">
        <SpaceGallery />
      </div>
    </Section>
  );
}
