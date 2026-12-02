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
