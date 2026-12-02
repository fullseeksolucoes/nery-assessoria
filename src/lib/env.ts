/**
 * Ambiente de publicação.
 * - Na Vercel, VERCEL_ENV vale "production" | "preview" | "development"
 *   (previews também rodam com NODE_ENV=production, por isso VERCEL_ENV manda).
 * - Fora da Vercel, vale NODE_ENV.
 */
const isProduction = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

/**
 * Placeholders (mídia sem material publicável, blocos "[PLACEHOLDER: ...]")
 * aparecem em dev e preview e são OMITIDOS em produção.
 * SHOW_PLACEHOLDERS=1 força a exibição, por exemplo para revisar localmente
 * um build de produção. Só use em Server Components (variável de servidor).
 */
export const SHOW_PLACEHOLDERS =
  process.env.SHOW_PLACEHOLDERS === "1" || !isProduction;
