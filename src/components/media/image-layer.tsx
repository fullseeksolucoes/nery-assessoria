import Image from "next/image";

interface ImageLayerProps {
  src: string;
  srcSet?: string;
  alt: string;
  sizes: string;
  priority: boolean;
}

/** Imagem de /public passa pelo next/image; URL externa (Cloudinary) usa <img> com srcset. */
export default function ImageLayer({
  src,
  srcSet,
  alt,
  sizes,
  priority,
}: ImageLayerProps) {
  if (src.startsWith("/") && !srcSet) {
    return (
      <Image
        draggable={false}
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
      draggable={false}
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
