import type { Result } from "@/content/results";

/** Número de resultado: só aparece com fonte e autorização registradas. */
export default function ResultStat({ result }: { result: Result }) {
  const ok = result.value && result.source && result.authorizedBy;

  if (!ok) {
    return (
      <div className="rounded-(--radius-card) border-2 border-dashed border-line-strong bg-white p-5">
        <p className="text-sm font-bold text-ink">
          [PLACEHOLDER: dado real aqui]
        </p>
        <p className="mt-1 text-sm text-ink-soft">{result.label}</p>
        <p className="mt-2 text-sm text-ink-soft">
          Falta: valor, fonte e autorização do cliente
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-(--radius-card) border border-line bg-white p-5">
      <p className="font-manrope text-4xl font-extrabold text-brand">
        {result.value}
      </p>
      <p className="mt-1 text-base text-ink">{result.label}</p>
      <p className="mt-2 text-sm text-ink-soft">Fonte: {result.source}</p>
    </div>
  );
}
