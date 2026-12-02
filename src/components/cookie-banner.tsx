"use client";

import Link from "next/link";
import Button from "./button";
import { GA_ID } from "@/lib/analytics";
import { setConsent, useConsent } from "@/lib/consent";

/**
 * Aviso de cookies simples. Só aparece se houver medição configurada
 * (NEXT_PUBLIC_GA_MEASUREMENT_ID) e o visitante ainda não escolheu.
 * Aceitar e Recusar têm o mesmo peso visual.
 */
export default function CookieBanner({
  showReviewNote = false,
}: {
  /** Mostra o marcador [REVISAR COM JURÍDICO] (dev/preview). */
  showReviewNote?: boolean;
}) {
  const consent = useConsent();
  if (!GA_ID || consent !== "unset") return null;

  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white p-4 shadow-[0_-4px_16px_rgba(27,16,51,0.08)] sm:p-5"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
        <p className="max-w-3xl text-sm text-ink">
          Este site usa cookies de medição (Google Analytics) para entender como
          ele é usado. Eles só são ativados se você aceitar. Saiba mais na{" "}
          <Link
            draggable={false}
            href="/politica-de-privacidade"
            className="rounded-sm font-semibold text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Política de Privacidade
          </Link>
          .
          {showReviewNote && (
            <>
              {" "}
              <strong className="font-bold">[REVISAR COM JURÍDICO]</strong>
            </>
          )}
        </p>
        <div className="flex shrink-0 gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setConsent("denied")}
          >
            Recusar
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setConsent("granted")}
          >
            Aceitar
          </Button>
        </div>
      </div>
    </section>
  );
}
