"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { heightFor, langOf, srcSet, type Photo } from "@/data/media";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Duración del fundido (ms). Va en el estilo para que coincida con la transición. */
const FADE_MS = 1800;

interface HeroPhotoRotatorProps {
  photos: { key: string; photo: Photo }[];
  /** Atributo sizes del srcset. */
  sizes: string;
  /** Milisegundos que queda cada foto. */
  interval?: number;
}

/**
 * Fotos del hero que cambian solas con un fundido lento, sin controles.
 * La foto nueva aparece encima de la anterior, que queda entera debajo hasta que termina el fundido: nunca se ve el
 * fondo a medio camino. La primera llega en el HTML con prioridad alta; cada siguiente se agrega al DOM una vuelta
 * antes de mostrarse, así ya está descargada. Se detiene con el mouse encima y, con movimiento reducido, no cambia.
 */
export default function HeroPhotoRotator({ photos, sizes, interval = 6000 }: HeroPhotoRotatorProps) {
  const t = useTranslations("hero.stickers");
  const lang = langOf(useLocale());

  const reducedMotion = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);
  const playing = !reducedMotion && !hovered;

  /** active: la foto visible. previous: la que queda debajo durante el fundido. reached: la más lejana mostrada. */
  const [{ active, previous, reached }, setState] = useState({ active: 0, previous: -1, reached: 0 });
  const total = photos.length;

  useEffect(() => {
    if (!playing || total < 2) return;
    const id = window.setInterval(() => {
      setState((s) => {
        const next = (s.active + 1) % total;
        return { active: next, previous: s.active, reached: Math.max(s.reached, next) };
      });
    }, interval);
    return () => window.clearInterval(id);
  }, [playing, total, interval]);

  const current = photos[active];

  return (
    <figure className="relative m-0" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div
        className="relative isolate overflow-hidden rounded-3xl bg-primary-50 shadow-xl shadow-neutral-900/10"
        style={{ aspectRatio: `${current.photo.aspect[0]} / ${current.photo.aspect[1]}` }}
      >
        {photos.map(({ photo }, i) => {
          if (i > reached + 1) return null;
          const isActive = i === active;
          const isPrevious = i === previous;
          const w = photo.widths[1];
          return (
            // eslint-disable-next-line @next/next/no-img-element -- webp ya generadas en dos anchos por scripts/pexels-fetch.mjs
            <img
              key={photo.name}
              src={`/media/img/${photo.name}-${w}.webp`}
              srcSet={srcSet(photo)}
              sizes={sizes}
              width={w}
              height={heightFor(photo, w)}
              alt={isActive ? photo.alt[lang] : ""}
              aria-hidden={isActive ? undefined : true}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
              className="photo-tone absolute inset-0 h-full w-full object-cover motion-reduce:transition-none"
              style={{
                opacity: isActive || isPrevious ? 1 : 0,
                zIndex: isActive ? 2 : isPrevious ? 1 : 0,
                // Sólo la que entra se funde; la de abajo cambia sin transición (queda tapada).
                transition: isActive ? `opacity ${FADE_MS}ms ease-in-out` : "none",
              }}
            />
          );
        })}
        {/* Velo inferior para que la etiqueta se lea sobre cualquier foto. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-1/3 bg-gradient-to-t from-neutral-900/55 to-transparent" />
        <figcaption
          key={current.key}
          className="hero-sticker absolute bottom-5 left-5 z-[4] inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-medium text-neutral-900 shadow-lg"
        >
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          {t(current.key)}
        </figcaption>
      </div>
    </figure>
  );
}
