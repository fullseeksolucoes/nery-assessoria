"use client";

import { useEffect } from "react";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GA_ID, trackEvent } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";

/** Apaga os cookies do GA4 (_ga e _ga_<ID>) no host e no domínio pai. */
function clearGaCookies(id: string) {
  const names = ["_ga", `_ga_${id.replace("G-", "")}`];
  const parts = window.location.hostname.split(".");
  const domains = [window.location.hostname];
  if (parts.length > 2) domains.push(`.${parts.slice(-2).join(".")}`, `.${parts.slice(-3).join(".")}`);
  for (const name of names) {
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${d}`;
    }
    document.cookie = `${name}=; Max-Age=0; path=/`;
  }
}

/**
 * Carrega scripts de terceiros SOMENTE depois do consentimento:
 * GA4 (via next/script) e Vercel Speed Insights. Também escuta cliques em
 * links do WhatsApp e envia o evento whatsapp_click com a origem do botão.
 */
export default function Analytics() {
  const consent = useConsent();
  const granted = consent === "granted";

  useEffect(() => {
    if (!GA_ID) return;
    // Se o consentimento for retirado depois de carregado, para de coletar.
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] =
      !granted;
    if (consent === "denied" || consent === "unset") clearGaCookies(GA_ID);
  }, [granted, consent]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="https://wa.me/"]',
      );
      if (!link) return;
      const origin =
        link.dataset.origin ?? link.closest("[id]")?.id ?? "desconhecido";
      trackEvent("whatsapp_click", { origin, page: window.location.pathname });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!granted) return null;

  return (
    <>
      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      <SpeedInsights />
    </>
  );
}
