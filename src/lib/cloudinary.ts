/**
 * URLs de entrega do Cloudinary. Só usa a variável pública
 * NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME (o nome da conta, que aparece em toda URL
 * pública). Nenhuma chave de API é necessária para entregar mídia: o upload é
 * feito pelo cliente no painel do Cloudinary.
 *
 * Orçamento de peso (ver docs/redesign/CLOUDINARY.md):
 * - capa de vídeo: até ~100 KB (largura 480, q_auto:eco)
 * - foto: até ~200 KB (f_auto = AVIF/WebP, q_auto)
 * - vídeo: sem áudio (ac_none), largura máx. 720
 */
import type { MediaAspect } from "@/content/media";

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const BASE = CLOUD ? `https://res.cloudinary.com/${CLOUD}` : null;

export const cloudinaryEnabled = () => BASE !== null;

const ratio = (a: MediaAspect) => a.replace("/", ":");

export function cloudinaryImage(
  publicId: string,
  aspect: MediaAspect,
  widths: number[] = [320, 480, 720, 960],
) {
  const url = (w: number) =>
    `${BASE}/image/upload/f_auto,q_auto,c_fill,g_auto,ar_${ratio(aspect)},w_${w}/${publicId}`;
  return {
    src: url(widths[1] ?? widths[0]),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", "),
  };
}

export function cloudinaryVideo(publicId: string) {
  return `${BASE}/video/upload/f_auto,q_auto:eco,vc_auto,ac_none,c_limit,w_720/${publicId}`;
}

export function cloudinaryPoster(publicId: string, aspect: MediaAspect) {
  return `${BASE}/video/upload/so_0,f_auto,q_auto:eco,c_fill,g_auto,ar_${ratio(aspect)},w_480/${publicId}.jpg`;
}
