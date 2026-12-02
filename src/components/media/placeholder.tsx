import { ImageIcon } from "lucide-react";
import { resolveMedia, type MediaItem } from "@/content/media";

function missing(item: MediaItem): string[] {
  const out: string[] = [];
  const resolved = resolveMedia(item);
  if (!resolved.src) out.push("arquivo");
  if (!item.alt.trim()) out.push("descrição (alt)");
  if (!item.credit) out.push("crédito");
  if (!item.authorization) out.push("autorização");
  if (item.kind === "video" && !resolved.poster) out.push("capa (poster)");
  return out;
}

/** Espaço reservado, visível e marcado, enquanto o material real não chega. */
export default function MediaPlaceholder({
  item,
  onDark = false,
}: {
  item: MediaItem;
  onDark?: boolean;
}) {
  const tone = onDark
    ? "border-white/40 bg-white/5 text-paper"
    : "border-line-strong bg-white text-ink-soft";
  const aspect = item.aspect.replace("/", ":");
  const what = item.kind === "video" ? "vídeo" : "foto";

  return (
    <div
      role="img"
      aria-label={`Espaço reservado para ${what}: ${item.placeholder}`}
      className={`flex h-full w-full flex-col items-center justify-center gap-2 border-2 border-dashed p-4 text-center ${tone}`}
    >
      <ImageIcon className="size-6" aria-hidden="true" />
      <p className="text-sm font-bold">Placeholder · {aspect}</p>
      <p className="text-sm">{item.placeholder}</p>
      <p className="text-sm">Falta: {missing(item).join(", ")}</p>
    </div>
  );
}
