"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";
import ImageLayer from "./image-layer";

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

interface VideoLayerProps {
  src: string;
  poster: string;
  /** Descrição da cena (aria-label do vídeo). */
  label: string;
  sizes: string;
  priority: boolean;
}

/**
 * Único trecho de mídia que precisa de JavaScript no cliente.
 * preload="none", muted, playsInline; só recebe o src quando fica visível,
 * pausa ao sair da tela e, com prefers-reduced-motion, só toca por clique.
 */
export default function VideoLayer({
  src,
  poster,
  label,
  sizes,
  priority,
}: VideoLayerProps) {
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
      <ImageLayer src={poster} alt="" sizes={sizes} priority={priority} />
      <video
        controlsList="nodownload" disablePictureInPicture
        ref={ref}
        src={armed ? src : undefined}
        preload="none"
        muted
        loop
        playsInline
        aria-label={label}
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
