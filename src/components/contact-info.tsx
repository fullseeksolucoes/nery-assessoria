import { Mail, MapPin, MessageCircle } from "lucide-react";
import { WHATSAPP_DEFAULT } from "@/content/site";

const rows = [
  {
    icon: Mail,
    label: "E-mail",
    value: "contato@neryassessoria.com.br",
    href: "mailto:contato@neryassessoria.com.br",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "(31) 99656-9568",
    href: WHATSAPP_DEFAULT,
  },
  {
    icon: MapPin,
    label: "Atendimento",
    value: "Belo Horizonte e região",
    href: "https://maps.app.goo.gl/gxzx7pBsJGkiKbvG8",
  },
];

export default function ContactInfo() {
  return (
    <div>
      <ul>
        {rows.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="border-t border-line first:border-t-0">
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              data-origin={label === "WhatsApp" ? "contato-canais" : undefined}
              className="group flex items-center gap-4 rounded-(--radius-control) py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-wash text-brand">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-ink-soft">{label}</span>
                <span className="block break-words font-bold text-ink underline-offset-4 group-hover:underline">
                  {value}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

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
            Nossa equipe retorna em{" "}
            <strong className="font-bold text-ink">
              [PLACEHOLDER: prazo real]
            </strong>{" "}
            pelo e-mail ou WhatsApp informado.
          </li>
          <li>Conversamos sobre o seu negócio e os seus objetivos.</li>
        </ol>
      </section>
    </div>
  );
}
