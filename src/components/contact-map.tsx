import Image from "next/image";
import Section from "./section";

export default function ContactMap() {
  return (
    <Section tone="white" size="sm" id="mapa" labelledBy="map-heading">
      <h2
        id="map-heading"
        className="font-manrope text-xl font-bold text-ink"
      >
        Atendemos Belo Horizonte e região
      </h2>
      <figure className="relative mt-6 aspect-[16/9] overflow-hidden rounded-(--radius-frame) border border-line md:aspect-[21/9]">
        <Image
          src="/contact/map-contact.webp"
          alt="Mapa com a região de Belo Horizonte, MG"
          fill
          sizes="(min-width: 1200px) 1136px, 100vw"
          className="object-cover"
        />
      </figure>
    </Section>
  );
}
