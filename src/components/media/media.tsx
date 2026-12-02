import {
  isPublishable,
  resolveMedia,
  type MediaAspect,
  type MediaItem,
} from "@/content/media";
import { SHOW_PLACEHOLDERS } from "@/lib/env";
import ImageLayer from "./image-layer";
import MediaPlaceholder from "./placeholder";
import VideoLayer from "./video-layer";

const aspectClass: Record<MediaAspect, string> = {
  "9/16": "aspect-[9/16]",
  "4/5": "aspect-[4/5]",
  "4/3": "aspect-[4/3]",
  "16/9": "aspect-[16/9]",
  "1/1": "aspect-square",
};

interface MediaProps {
  item: MediaItem;
  /** Carrega a imagem/capa já (primeira dobra). */
  priority?: boolean;
  sizes?: string;
  onDark?: boolean;
  className?: string;
}

/**
 * Camada única de mídia (Server Component): resolve a URL uma vez, aplica o
 * gate de publicação (alt, crédito, autorização) e delega. Só o vídeo é
 * enviado ao cliente (video-layer.tsx).
 */
export default function Media({
  item,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  onDark = false,
  className = "",
}: MediaProps) {
  const box = `relative w-full overflow-hidden ${aspectClass[item.aspect]} ${className}`;
  const resolved = resolveMedia(item);

  if (!isPublishable(item, resolved)) {
    if (!SHOW_PLACEHOLDERS) return null;
    return (
      <div className={box}>
        <MediaPlaceholder item={item} onDark={onDark} />
      </div>
    );
  }

  return (
    <div className={box}>
      {item.kind === "video" ? (
        <VideoLayer
          src={resolved.src!}
          poster={resolved.poster!}
          label={item.alt}
          sizes={sizes}
          priority={priority}
        />
      ) : (
        <ImageLayer
          src={resolved.src!}
          srcSet={resolved.srcSet}
          alt={item.alt}
          sizes={sizes}
          priority={priority}
        />
      )}
    </div>
  );
}
