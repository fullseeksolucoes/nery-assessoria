import { teamPhoto, type MediaItem } from "@/content/media";
import Media from "./media";

export default function TeamPhoto({ item = teamPhoto }: { item?: MediaItem }) {
  return (
    <figure>
      <Media
        item={item}
        sizes="(min-width: 1024px) 480px, 100vw"
        className="rounded-(--radius-frame)"
      />
      {item.caption && (
        <figcaption className="mt-3 text-sm text-ink-soft">
          {item.caption}
        </figcaption>
      )}
    </figure>
  );
}
