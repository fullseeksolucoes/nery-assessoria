"use client";

import { GA_ID } from "@/lib/analytics";
import { setConsent } from "@/lib/consent";

/** Botão do rodapé para rever a escolha de cookies. Some se não há medição. */
export default function CookiePreferences({
  className,
}: {
  className?: string;
}) {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => setConsent("unset")}
    >
      Preferências de cookies
    </button>
  );
}
