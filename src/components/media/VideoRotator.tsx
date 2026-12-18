"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { usePageVisible } from "@/hooks/usePageVisible";
import type { VideoClip } from "@/data/media";

/** Segundos de cada clip en pantalla. */
const CLIP_SECONDS = 4;
/** timeupdate llega cada ~250 ms: cortar un poco antes deja cada clip en 4 s reales. */
const EARLY_SECONDS = 0.2;
const FADE_MS = 700;

interface VideoRotatorProps {
  clips: readonly VideoClip[];
  width: number;
  height: number;
  className?: string;
  /** Avisa qué clip está en pantalla (para mostrar su texto al costado). */
  onActiveChange?: (index: number) => void;
}

/**
 * Varios clips mudos que se suceden solos, 4 s cada uno, con fundido. Decorativo: sin controles ni indicadores.
 * - El paso al siguiente lo marca el tiempo reproducido del propio video, así una carga lenta no corta el clip.
 * - Baja sólo el clip actual y el siguiente; nada antes de acercarse a la pantalla.
 * - Se pausa fuera de pantalla o con la pestaña oculta.
 * - Con movimiento reducido queda quieto en el póster del primero.
 * - Si el navegador no deja reproducir (ahorro de batería en iPhone), rota los pósters.
 */
export default function VideoRotator({ clips, width, height, className = "", onActiveChange }: VideoRotatorProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const near = useInView(rootRef, { once: true, margin: "300px 0px" });
  const inView = useInView(rootRef, { amount: 0.35 });
  const pageVisible = usePageVisible();
  const reduced = usePrefersReducedMotion();
  const playing = inView && pageVisible && !reduced;

  const [{ active, previous, reached }, setState] = useState({ active: 0, previous: null as number | null, reached: 0 });
  const [blocked, setBlocked] = useState(false);

  const count = clips.length;
  const advance = useCallback(
    (from: number) =>
      setState((s) => {
        if (s.active !== from) return s;
        const next = (from + 1) % count;
        return { active: next, previous: from, reached: Math.max(s.reached, next) };
      }),
    [count],
  );

  useEffect(() => {
    onActiveChange?.(active);
  }, [active, onActiveChange]);

  // Reproducir el clip activo desde su segundo de inicio, o pausarlo.
  useEffect(() => {
    const video = videoRefs.current[active];
    if (!video) return;
    if (!playing) {
      video.pause();
      return;
    }
    const { start } = clips[active];
    if (video.currentTime < start - 0.05 || video.currentTime >= start + CLIP_SECONDS) video.currentTime = start;
    video
      .play()
      .then(() => setBlocked(false))
      .catch((err: DOMException) => {
        // AbortError: una pausa interrumpió el play (salió de pantalla). Sólo NotAllowedError es un bloqueo real.
        if (err.name === "NotAllowedError") setBlocked(true);
      });
  }, [active, playing, clips]);

  // El clip que sale sigue corriendo debajo durante el fundido; después se pausa.
  useEffect(() => {
    if (previous === null) return;
    const video = videoRefs.current[previous];
    const id = setTimeout(() => video?.pause(), FADE_MS);
    return () => clearTimeout(id);
  }, [previous]);

  // Sin reproducción permitida: los pósters rotan con el mismo ritmo.
  useEffect(() => {
    if (!blocked || !playing) return;
    const id = setTimeout(() => advance(active), CLIP_SECONDS * 1000);
    return () => clearTimeout(id);
  }, [blocked, playing, active, advance]);

  const loads = (i: number) => near && !reduced && i <= reached + 1;

  return (
    <div ref={rootRef} aria-hidden="true" className={`relative aspect-video overflow-hidden bg-neutral-900 ${className}`}>
      {clips.map((clip, i) => {
        const isActive = i === active;
        const isPrevious = i === previous;
        return (
          <video
            key={clip.src}
            ref={(el) => {
              videoRefs.current[i] = el;
            }}
            src={loads(i) ? clip.src : undefined}
            poster={i === 0 || loads(i) ? clip.poster : undefined}
            width={width}
            height={height}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            className="photo-tone absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: isActive || isPrevious ? 1 : 0,
              zIndex: isActive ? 2 : isPrevious ? 1 : 0,
              transition: isActive ? `opacity ${FADE_MS}ms ease-in-out` : "none",
            }}
            // El que espera turno queda parado en su primer cuadro.
            onLoadedMetadata={(e) => {
              if (i !== active) e.currentTarget.currentTime = clip.start;
            }}
            onTimeUpdate={(e) => {
              if (isActive && e.currentTarget.currentTime >= clip.start + CLIP_SECONDS - EARLY_SECONDS) advance(i);
            }}
            onEnded={() => {
              if (isActive) advance(i);
            }}
          />
        );
      })}
    </div>
  );
}
