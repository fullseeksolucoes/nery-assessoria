import Button from "../button";
import Section from "../section";
import TeamPhoto from "../media/team-photo";
import { teamPhoto, visibleMedia } from "@/content/media";

export default function Story() {
  const hasPhoto = visibleMedia([teamPhoto]).length > 0;

  return (
    <Section id="historia" labelledBy="story-heading">
      <div
        className={
          hasPhoto ? "grid items-center gap-10 lg:grid-cols-12 lg:gap-16" : ""
        }
      >
        {hasPhoto && (
          <div className="lg:col-span-5">
            <TeamPhoto />
          </div>
        )}
        <div className={hasPhoto ? "lg:col-span-7" : "max-w-3xl"}>
          <h2
            id="story-heading"
            className="font-manrope text-title font-extrabold text-ink"
          >
            Entendemos o seu desafio
          </h2>
          <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              Na Nery Assessoria, sabemos que cuidar do Instagram dá trabalho e
              toma tempo de quem já tem muita coisa para resolver no dia a dia.
              Por isso, assumimos toda a gestão do perfil para que você possa
              focar no que realmente importa no seu negócio.
            </p>
            <p>
              Entendemos as dores de quem não vê resultado, não sabe o que
              postar ou já tentou de tudo sem sucesso. Criamos estratégias
              personalizadas, produzimos conteúdo profissional e cuidamos de
              cada detalhe com atenção.
            </p>
            <p>
              Nosso objetivo é simples: transformar o Instagram em um canal que
              gere resultado de verdade e valorize a imagem da sua empresa.
            </p>
          </div>
          <div className="mt-6">
            <Button href="/servicos" variant="ghost">
              Veja os serviços de marketing que oferecemos
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
