import { visibleMedia, workStrip, type MediaItem } from "@/content/media";
import Media from "./media";

/**
 * Faixa de quadros 9:16 com scroll-snap. Sem autoplay com som: vídeos são
 * mudos, carregam só quando visíveis e têm botão de pausa.
 */
export default function WorkStrip({
  items = workStrip,
  onDark = false,
}: {
  items?: MediaItem[];
  onDark?: boolean;
}) {
  const visible = visibleMedia(items);
  if (visible.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Trabalhos em formato vertical. Role para o lado para ver mais."
      tabIndex={0}
      className={`scrollbar-none -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 sm:-mx-8 sm:scroll-pl-8 sm:px-8 lg:mx-0 lg:scroll-pl-0 lg:px-0 ${onDark ? "focus-visible:outline-white" : "focus-visible:outline-brand"}`}
    >
      {visible.map((item, i) => (
        <div
          key={item.id}
          className="w-[56vw] max-w-[240px] shrink-0 snap-start overflow-hidden rounded-(--radius-frame) sm:w-[220px]"
        >
          <Media item={item} priority={i < 2} sizes="240px" onDark={onDark} />
        </div>
      ))}
    </div>
  );
}
