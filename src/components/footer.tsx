import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import Container from "./container";
import CookiePreferences from "./cookie-preferences";
import Logo from "./logo";
import { WHATSAPP_DEFAULT } from "@/content/site";

const link =
  "inline-flex items-center gap-2 rounded-sm text-paper/85 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Footer() {
  return (
    <footer
      className="bg-brand-deep pb-8 pt-16 text-paper"
      aria-label="Rodapé do site"
    >
      <Container>
        <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo size="lg" variant="white" />
            <p className="max-w-xs text-sm leading-relaxed text-paper/85">
              Assessoria de marketing focada na gestão completa do Instagram.
            </p>
            <ul className="flex gap-2 pt-1" aria-label="Redes sociais">
              <li>
                <a
                  className="flex size-11 items-center justify-center rounded-full text-paper/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href="https://www.instagram.com/nery.assessoria/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Nery Assessoria"
                >
                  <Instagram className="size-5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  className="flex size-11 items-center justify-center rounded-full text-paper/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href="https://www.facebook.com/share/16cuNUoQcV/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook da Nery Assessoria"
                >
                  <Facebook className="size-5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <nav aria-label="Links da empresa">
            <p className="mb-5 text-lg font-bold">Empresa</p>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/sobre" className={link}>
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link href="/servicos" className={link}>
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/depoimentos" className={link}>
                  Depoimentos
                </Link>
              </li>
              <li>
                <Link href="/contato" className={link}>
                  Contato
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="mb-5 text-lg font-bold">Nossos serviços</p>
            <ul className="space-y-3 text-sm text-paper/85">
              <li>Gestão completa do Instagram</li>
              <li>Criação de conteúdo</li>
              <li>Postagens diárias</li>
              <li>Tráfego pago</li>
            </ul>
          </div>

          <address className="not-italic">
            <p className="mb-5 text-lg font-bold">Contato</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a className={link} href="mailto:contato@neryassessoria.com.br">
                  <Mail className="size-4" aria-hidden="true" />
                  contato@neryassessoria.com.br
                </a>
              </li>
              <li>
                <a
                  className={link}
                  href={WHATSAPP_DEFAULT}
                  data-origin="rodape"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp (31) 99656-9568
                </a>
              </li>
              <li>
                <a
                  className={link}
                  href="https://maps.app.goo.gl/gxzx7pBsJGkiKbvG8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="size-4" aria-hidden="true" />
                  Belo Horizonte, MG
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-sm text-paper/85 md:flex-row md:items-center">
          <p>
            &copy; {new Date().getFullYear()} Nery Assessoria Marketing.
            Desenvolvido por{" "}
            <a
              href="https://www.fullseek.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              FullSeek Soluções Tecnológicas
            </a>
          </p>
          <nav aria-label="Links legais" className="flex gap-6">
            <Link href="/politica-de-privacidade" className={link}>
              Política de privacidade
            </Link>
            <Link href="/termos-de-servico" className={link}>
              Termos de serviço
            </Link>
            <CookiePreferences className={`${link} cursor-pointer`} />
          </nav>
        </div>
      </Container>
    </footer>
  );
}
