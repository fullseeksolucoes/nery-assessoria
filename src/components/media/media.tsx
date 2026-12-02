"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import {
  isPublishable,
  resolveMedia,
  type MediaAspect,
  type MediaItem,
} from "@/content/media";
import MediaPlaceholder from "./placeholder";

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
 * Camada única de mídia. Recebe URL externa; vídeo só carrega quando visível
 * (preload="none", muted, playsInline), pausa ao sair da tela e respeita
 * prefers-reduced-motion (nesse caso só toca por clique).
 */
export default function Media({
  item,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  onDark = false,
  className = "",
}: MediaProps) {
  const box = `relative w-full overflow-hidden ${aspectClass[item.aspect]} ${className}`;

  if (!isPublishable(item)) {
    return (
      <div className={box}>
        <MediaPlaceholder item={item} onDark={onDark} />
      </div>
    );
  }

  return (
    <div className={box}>
      {item.kind === "video" ? (
        <VideoLayer item={item} sizes={sizes} priority={priority} />
      ) : (
        <ImageLayer
          src={resolveMedia(item).src!}
          srcSet={resolveMedia(item).srcSet}
          alt={item.alt}
          sizes={sizes}
          priority={priority}
        />
      )}
    </div>
  );
}

function ImageLayer({
  src,
  srcSet,
  alt,
  sizes,
  priority,
}: {
  src: string;
  srcSet?: string;
  alt: string;
  sizes: string;
  priority: boolean;
}) {
  if (src.startsWith("/") && !srcSet) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }
  return (
    // URL externa: sem otimização do Next até o host ser definido (ver pendências)
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className="absolute inset-0 size-full object-cover"
    />
  );
}

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function VideoLayer({
  item,
  sizes,
  priority,
}: {
  item: MediaItem;
  sizes: string;
  priority: boolean;
}) {
  const resolved = resolveMedia(item);
  const ref = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reduced = usePrefersReducedMotion();

  // Carrega e toca só quando visível; pausa ao sair.
  useEffect(() => {
    const el = wrap.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setArmed(true);
          ref.current?.play().catch(() => {});
        } else {
          ref.current?.pause();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  // Na primeira vez, o <video> só recebe o src depois de armed: toca então.
  useEffect(() => {
    if (armed && visible.current && !reduced) {
      ref.current?.play().catch(() => {});
    }
  }, [armed, reduced]);

  function toggle() {
    const v = ref.current;
    if (!armed) {
      setArmed(true);
      // o <video> ganha src na próxima renderização; toca em seguida
      requestAnimationFrame(() => ref.current?.play().catch(() => {}));
      return;
    }
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div ref={wrap} className="absolute inset-0">
      <ImageLayer src={resolved.poster!} alt="" sizes={sizes} priority={priority} />
      <video
        ref={ref}
        src={armed ? resolved.src : undefined}
        preload="none"
        muted
        loop
        playsInline
        aria-label={item.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar vídeo" : "Tocar vídeo"}
        className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-brand-deep/80 text-paper transition hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {playing ? (
          <Pause className="size-4" aria-hidden="true" />
        ) : (
          <Play className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
