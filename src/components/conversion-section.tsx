import Button from "./button";
import Section from "./section";
import { whatsappUrl } from "@/content/site";

export default function ConversionSection() {
  return (
    <Section tone="deep" size="lg" id="conversion" labelledBy="conversion-heading">
      <div className="max-w-2xl">
        <h2
          id="conversion-heading"
          className="font-manrope text-title font-extrabold"
        >
          Vamos organizar o marketing da sua empresa
        </h2>
        <p className="mt-5 max-w-xl text-lg text-paper/85">
          Conte o que você vende e onde quer chegar. Respondemos com um plano
          de gravação, postagem e anúncios para o seu caso.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/contato" onDark>
            Solicitar orçamento
          </Button>
          <Button
            href={whatsappUrl(
              "Olá, vim pelo site da Nery Assessoria e gostaria de conversar sobre o crescimento do meu negócio no Instagram.",
            )}
            variant="secondary"
            onDark
            origin="cta-final"
          >
            Falar no WhatsApp
          </Button>
        </div>
      </div>
    </Section>
  );
}
