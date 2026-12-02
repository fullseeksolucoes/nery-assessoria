import { spaceGallery } from "@/content/media";
import Reveal from "../reveal";
import Media from "./media";

export default function SpaceGallery() {
  return (
    <Reveal as="ul" stagger className="grid gap-4 sm:grid-cols-3">
      {spaceGallery.map((item) => (
        <li key={item.id}>
          <figure>
            <Media
              item={item}
              sizes="(min-width: 640px) 33vw, 100vw"
              className="rounded-(--radius-card)"
            />
            {item.caption && (
              <figcaption className="mt-2 text-sm text-ink-soft">
                {item.caption}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </Reveal>
  );
}
