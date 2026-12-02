export const WHATSAPP_NUMBER = "5531996569568";

export const whatsappUrl = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const WHATSAPP_DEFAULT = whatsappUrl(
  "Oi, vim pelo site e quero entender como funciona a assessoria de marketing.",
);
