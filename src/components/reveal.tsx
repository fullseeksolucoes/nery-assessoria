"use client";

import { useEffect, useRef } from "react";

type Tag = "div" | "ul" | "ol";

interface RevealProps {
  as?: Tag;
  /** Anima os filhos diretos em sequência discreta (60 ms entre cada). */
  stagger?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Entrada ao rolar: fade + deslocamento curto, uma vez só.
 * - Conteúdo já visível ao carregar nunca é escondido (sem piscar).
 * - O CSS só esconde/anima quando prefers-reduced-motion não pede redução.
 * - Sem JavaScript, tudo permanece visível.
 */
export default function Reveal({
  as: Component = "div",
  stagger = false,
  className,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.dataset.reveal = "hidden";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "shown";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Component
      ref={ref as never}
      data-stagger={stagger ? "" : undefined}
      className={className}
    >
      {children}
    </Component>
  );
}
