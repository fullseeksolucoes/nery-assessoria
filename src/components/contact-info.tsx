import { Mail, MapPin, MessageCircle } from "lucide-react";
import {
  EMAIL,
  PHONE_DISPLAY,
  RESPONSE_TIME,
  WHATSAPP_DEFAULT,
} from "@/content/site";
import { SHOW_PLACEHOLDERS } from "@/lib/env";

const rows = [
  {
    icon: Mail,
    label: "E-mail",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: PHONE_DISPLAY,
    href: WHATSAPP_DEFAULT,
    origin: "contato-canais",
  },
  {
    icon: MapPin,
    label: "Atendimento",
    value: "Atendemos Belo Horizonte e região",
  },
];

export default function ContactInfo() {
  // O bloco só existe com prazo confirmado (ou como placeholder em dev/preview).
  const showAfter = RESPONSE_TIME !== null || SHOW_PLACEHOLDERS;

  return (
    <div>
      <ul>
        {rows.map(({ icon: Icon, label, value, href, origin }) => {
          const content = (
            <>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-wash text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-ink-soft">{label}</span>
                <span
                  className={`block break-words font-bold text-ink ${href ? "underline-offset-4 group-hover:underline" : ""}`}
                >
                  {value}
                </span>
              </span>
            </>
          );
          return (
            <li key={label} className="border-t border-line first:border-t-0">
              {href ? (
                <a
                  draggable={false}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  data-origin={origin}
                  className="group flex items-center gap-4 rounded-(--radius-control) py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {content}
                </a>
              ) : (
                <div className="flex items-center gap-4 py-4">{content}</div>
              )}
            </li>
          );
        })}
      </ul>

      {showAfter && (
        <section
          className="mt-8 border-t border-line pt-8"
          aria-labelledby="after-heading"
        >
          <h3
            id="after-heading"
            className="font-manrope text-xl font-bold text-ink"
          >
            O que acontece depois de enviar
          </h3>
          <ol className="mt-4 space-y-3 text-ink-soft">
            <li>Você envia o formulário com os dados da sua empresa.</li>
            <li>
              Nossa equipe retorna{" "}
              <strong className="font-bold text-ink">
                {RESPONSE_TIME ?? "[PLACEHOLDER: prazo real]"}
              </strong>{" "}
              pelo e-mail ou WhatsApp informado.
            </li>
            <li>Conversamos sobre o seu negócio e os seus objetivos.</li>
          </ol>
        </section>
      )}
    </div>
  );
}
