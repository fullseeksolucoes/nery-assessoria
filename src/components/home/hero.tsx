import Button from "../button";
import Section from "../section";
import WorkStrip from "../media/work-strip";
import { visibleMedia, workStrip } from "@/content/media";
import { WHATSAPP_DEFAULT } from "@/content/site";

const delay = (i: number) => ({ "--enter-i": i }) as React.CSSProperties;

export default function Hero() {
  const hasStrip = visibleMedia(workStrip).length > 0;

  return (
    <Section tone="deep" size="md" id="inicio" labelledBy="hero-heading" reveal={false}>
      <div
        className={
          hasStrip ? "grid items-center gap-12 lg:grid-cols-12 lg:gap-10" : ""
        }
      >
        <div className={hasStrip ? "lg:col-span-6" : "max-w-3xl"}>
          <h1
            id="hero-heading"
            className="font-manrope text-display font-extrabold"
          >
            Marketing completo, da gravação ao tráfego pago.
          </h1>
          <p
            className="enter mt-6 max-w-xl text-lg text-paper/85 md:text-xl"
            style={delay(1)}
          >
            Gravamos, editamos, postamos e cuidamos dos anúncios no Google,
            Instagram e Facebook. Atendemos empresas de Belo Horizonte e região.
          </p>
          <div
            className="enter mt-8 flex flex-col gap-3 sm:flex-row"
            style={delay(2)}
          >
            <Button href="/contato" onDark>
              Solicitar orçamento
            </Button>
            <Button
              href={WHATSAPP_DEFAULT}
              variant="secondary"
              onDark
              origin="hero"
            >
              Falar no WhatsApp
            </Button>
          </div>
        </div>

        {hasStrip && (
          <div className="enter min-w-0 lg:col-span-6" style={delay(3)}>
            <WorkStrip onDark />
          </div>
        )}
      </div>
    </Section>
  );
}
