import Button from "../button";
import Section from "../section";
import SpaceGallery from "../media/space-gallery";
import TeamPhoto from "../media/team-photo";

export default function TeamSpace() {
  return (
    <Section tone="white" id="equipe" labelledBy="team-heading">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <TeamPhoto />
        </div>
        <div className="lg:col-span-7">
          <h2
            id="team-heading"
            className="font-manrope text-title font-extrabold text-ink"
          >
            Quem grava e cuida do seu perfil
          </h2>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Nossa equipe vai até o seu espaço, grava, edita e acompanha cada
            publicação. Você participa das decisões sem ter de executar nada.
          </p>
          <div className="mt-6">
            <Button href="/sobre" variant="ghost">
              Conheça a Nery Assessoria
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-12">
        <SpaceGallery />
      </div>
    </Section>
  );
}
