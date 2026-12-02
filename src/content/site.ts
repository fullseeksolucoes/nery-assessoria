/** Dados de contato e redes: fonte única (rodapé, contato, JSON-LD). */
export const WHATSAPP_NUMBER = "5531996569568";
export const PHONE_DISPLAY = "(31) 99656-9568";
export const PHONE_E164 = "+55-31-99656-9568";
export const EMAIL = "contato@neryassessoria.com.br";
export const INSTAGRAM_URL = "https://www.instagram.com/nery.assessoria/";
export const FACEBOOK_URL = "https://www.facebook.com/share/16cuNUoQcV/";
export const MAPS_URL = "https://maps.app.goo.gl/gxzx7pBsJGkiKbvG8";

export const whatsappUrl = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const WHATSAPP_DEFAULT = whatsappUrl(
  "Oi, vim pelo site e quero entender como funciona a assessoria de marketing.",
);

/** Navegação principal (header, menu mobile e rodapé). */
export const navItems = [
  { href: "/servicos", label: "Serviços" },
  { href: "/sobre", label: "Sobre" },
  { href: "/depoimentos", label: "Depoimentos" },
  { href: "/contato", label: "Contato" },
] as const;

/**
 * Prazo de resposta confirmado pelo cliente, escrito para entrar numa frase,
 * ex.: "em até 1 dia útil". Enquanto for null, o bloco "O que acontece depois
 * de enviar" fica oculto em produção e mostra [PLACEHOLDER: prazo real] em
 * dev/preview. NÃO preencher sem confirmação do cliente.
 */
export const RESPONSE_TIME: string | null = null;
