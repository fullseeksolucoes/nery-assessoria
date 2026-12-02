/**
 * Material visual do cliente (fotos, vídeos e posts verticais).
 *
 * REGRAS
 * - Vídeos NÃO entram no repositório: `src` é uma URL externa. Posters em WebP/AVIF.
 * - Um item só é publicado se tiver `src`, `alt` real, `credit` e `authorization`.
 *   Faltando qualquer um, o componente <Media> mostra um placeholder marcado.
 * - Rosto ou logo visível exige `authorization` preenchida (quem autorizou e quando).
 */

export type MediaAspect = "9/16" | "4/5" | "4/3" | "16/9" | "1/1";

export type MediaAuthorization = {
  /** Quem autorizou (pessoa ou empresa). */
  by: string;
  /** Data da autorização, AAAA-MM-DD. */
  date: string;
  /** O que foi autorizado. */
  scope: "rosto" | "logo" | "rosto-e-logo" | "geral";
};

export type MediaItem = {
  id: string;
  kind: "image" | "video";
  aspect: MediaAspect;
  /** Imagem: caminho em /public ou URL externa. Vídeo: URL externa (nunca no repositório). */
  src?: string;
  /** Capa leve (WebP/AVIF). Obrigatória para vídeo. */
  poster?: string;
  /** Descrição real do que aparece. Vídeo: descreva a cena. */
  alt: string;
  /** Quem produziu / de quem é a imagem. */
  credit?: string;
  authorization?: MediaAuthorization;
  showsFaces?: boolean;
  showsLogos?: boolean;
  /** Texto do placeholder enquanto não há material. */
  placeholder: string;
  caption?: string;
};

/** Faixa vertical do hero e da seção de trabalhos. */
export const workStrip: MediaItem[] = [
  { id: "work-1", kind: "video", aspect: "9/16", alt: "", placeholder: "Reel vertical de um cliente" },
  { id: "work-2", kind: "image", aspect: "9/16", alt: "", placeholder: "Post vertical de resultado" },
  { id: "work-3", kind: "video", aspect: "9/16", alt: "", placeholder: "Bastidor de gravação no local" },
  { id: "work-4", kind: "image", aspect: "9/16", alt: "", placeholder: "Story ou arte de campanha" },
  { id: "work-5", kind: "video", aspect: "9/16", alt: "", placeholder: "Reel vertical de um cliente" },
  { id: "work-6", kind: "image", aspect: "9/16", alt: "", placeholder: "Post vertical de resultado" },
];

export const teamPhoto: MediaItem = {
  id: "team-1",
  kind: "image",
  aspect: "4/5",
  alt: "",
  placeholder: "Foto da equipe",
};

export const spaceGallery: MediaItem[] = [
  { id: "space-1", kind: "image", aspect: "4/3", alt: "", placeholder: "Foto do espaço" },
  { id: "space-2", kind: "image", aspect: "4/3", alt: "", placeholder: "Foto de gravação no local" },
  { id: "space-3", kind: "image", aspect: "4/3", alt: "", placeholder: "Foto do espaço" },
];

/** Um item só vai ao ar se tiver tudo o que a regra exige. */
export function isPublishable(item: MediaItem): boolean {
  if (!item.src || !item.alt.trim() || !item.credit || !item.authorization) return false;
  if (item.kind === "video" && !item.poster) return false;
  if (item.showsFaces && !/rosto/.test(item.authorization.scope) && item.authorization.scope !== "geral") return false;
  if (item.showsLogos && !/logo/.test(item.authorization.scope) && item.authorization.scope !== "geral") return false;
  return true;
}
