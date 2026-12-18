import { heightFor, srcSet, src, type Lang, type Photo as PhotoData } from "@/data/media";

interface PhotoProps {
  photo: PhotoData;
  lang: Lang;
  /** Atributo sizes del srcset. */
  sizes: string;
  className?: string;
  /** Sólo para la foto que se ve apenas carga la página. */
  priority?: boolean;
  /** Decorativa: alt vacío (el texto de al lado ya dice lo mismo). */
  decorative?: boolean;
}

/** Foto de public/media/img en dos anchos webp, con el tratamiento de marca (clase `photo-tone`). */
export default function Photo({ photo, lang, sizes, className = "", priority = false, decorative = false }: PhotoProps) {
  const w = photo.widths[1];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- webp ya generadas en dos anchos por scripts/pexels-fetch.mjs
    <img
      src={src(photo)}
      srcSet={srcSet(photo)}
      sizes={sizes}
      width={w}
      height={heightFor(photo, w)}
      alt={decorative ? "" : photo.alt[lang]}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`photo-tone ${className}`}
    />
  );
}
