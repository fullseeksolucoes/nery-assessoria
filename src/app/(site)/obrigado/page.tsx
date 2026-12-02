import { CheckCircle2 } from "lucide-react";
import Button from "@/components/button";
import Container from "@/components/container";
import { RESPONSE_TIME, whatsappUrl } from "@/content/site";
import { SHOW_PLACEHOLDERS } from "@/lib/env";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mensagem enviada",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ObrigadoPage() {
  return (
    <Container className="flex min-h-[70vh] items-center py-16">
      <div className="max-w-xl">
        <div className="mb-6 flex size-14 items-center justify-center rounded-full bg-wash text-brand">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </div>
        <h1 className="font-manrope text-title font-extrabold text-ink">
          Mensagem enviada com sucesso
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          Recebemos seu contato e nossa equipe vai falar com você{" "}
          {RESPONSE_TIME ?? (SHOW_PLACEHOLDERS ? "em [PLACEHOLDER: prazo real]" : "em breve")}
          .
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/">Voltar para o site</Button>
          <Button
            href={whatsappUrl(
              "Oi, acabei de enviar uma mensagem pelo site e gostaria de falar com vocês.",
            )}
            variant="secondary"
            origin="obrigado"
          >
            Falar pelo WhatsApp
          </Button>
        </div>
      </div>
    </Container>
  );
}
