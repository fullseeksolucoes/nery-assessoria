/**
 * Ponto único de medição. Nada é enviado sem consentimento: o GA4 só é
 * carregado depois que o visitante aceita (ver components/analytics.tsx), e
 * antes disso window.gtag não existe, então trackEvent não faz nada.
 */

/** ID de medição (G-XXXXXXXXXX) vindo do ambiente. Nunca fica no repositório. */
const rawId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
export const GA_ID =
  rawId && /^G-[A-Z0-9]{4,20}$/.test(rawId) ? rawId : undefined;

export type AnalyticsEvent =
  /** Clique em link do WhatsApp. params: origin (de qual botão), page. */
  | "whatsapp_click"
  /** Envio do formulário de contato concluído. params: form. */
  | "form_submit";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  name: AnalyticsEvent,
  params: Record<string, string | number | boolean> = {},
) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params);
}
