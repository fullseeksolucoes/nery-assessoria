/**
 * Resultados de clientes. Um número só aparece se tiver fonte E autorização.
 * Sem isso, o componente <ResultStat> mostra um placeholder.
 */
export type Result = {
  id: string;
  /** O que o número mede, ex.: "Seguidores em 6 meses". */
  label: string;
  value?: string;
  /** De onde veio o dado, ex.: "Instagram Insights, jan–jun/2026". */
  source?: string;
  /** Quem autorizou a divulgação (cliente). */
  authorizedBy?: string;
};

export const results: Result[] = [
  { id: "result-1", label: "Resultado de um cliente" },
  { id: "result-2", label: "Resultado de um cliente" },
  { id: "result-3", label: "Resultado de um cliente" },
];
