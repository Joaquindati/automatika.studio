"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import Photo from "@/components/media/Photo";
import { STEP_PHOTOS, langOf, srcSet, heightFor } from "@/data/media";

interface Step {
  tag: string;
  title: string;
  text: string;
  gets: string;
}

/**
 * Cómo te acompañamos: cuatro etapas unidas por el hilo verde, que se dibuja a medida que se baja.
 * En escritorio la foto de la izquierda queda fija y cambia con la etapa que se está leyendo;
 * en el celular cada etapa trae su foto.
 */
export default function RecorridoSection() {
  const t = useTranslations("recorrido");
  const lang = langOf(useLocale());
  const steps = t.raw("steps") as Step[];

  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 65%"] });
  const thread = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });

  return (
    <section id="como-trabajamos" className="scroll-mt-20 bg-neutral-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} heading={t("heading")} subheading={t("subheading")} />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Foto fija (sólo escritorio): cambia con la etapa activa. */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] max-h-[calc(100vh-9rem)] overflow-hidden rounded-3xl bg-primary-50 shadow-xl shadow-neutral-900/10">
                {STEP_PHOTOS.map((photo, i) => {
                  const w = photo.widths[1];
                  return (
                    // eslint-disable-next-line @next/next/no-img-element -- webp ya generadas en dos anchos por scripts/pexels-fetch.mjs
                    <img
                      key={photo.name}
                      src={`/media/img/${photo.name}-${w}.webp`}
                      srcSet={srcSet(photo)}
                      sizes="(min-width: 1280px) 600px, 45vw"
                      width={w}
                      height={heightFor(photo, w)}
                      alt={i === active ? photo.alt[lang] : ""}
                      aria-hidden={i === active ? undefined : true}
                      loading="lazy"
                      decoding="async"
                      className="photo-tone absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none"
                      style={{ opacity: i === active ? 1 : 0 }}
                    />
                  );
                })}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-neutral-900/70 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <motion.p
                    key={active}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="font-heading text-2xl font-semibold text-white"
                  >
                    {steps[active].title}
                  </motion.p>
                  <span className="font-heading text-5xl font-bold text-white/25" aria-hidden="true">
                    0{active + 1}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Etapas con el hilo verde. */}
          <ol ref={listRef} className="relative">
            <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-0.5 bg-neutral-200" />
            <motion.span
              aria-hidden="true"
              className="absolute bottom-6 left-5 top-6 w-0.5 origin-top bg-primary"
              style={{ scaleY: thread }}
            />
            {steps.map((step, i) => {
              const on = i <= active;
              return (
                <li key={step.title} className="relative pb-12 pl-16 last:pb-0 lg:min-h-[19rem]">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 font-heading text-sm font-bold transition-colors duration-500 ${
                      on ? "border-primary bg-primary text-neutral-900" : "border-neutral-300 bg-white text-neutral-500"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-700 ring-1 ring-neutral-200">
                    {step.tag}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-neutral-900">{step.title}</h3>

                  <div className="mt-4 overflow-hidden rounded-2xl lg:hidden">
                    <Photo
                      photo={STEP_PHOTOS[i]}
                      lang={lang}
                      sizes="(min-width: 640px) 560px, 85vw"
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>

                  <p className="mt-4 leading-relaxed text-neutral-500">{step.text}</p>
                  <p className="mt-5 flex items-start gap-3 rounded-2xl border border-primary/20 bg-white p-4 text-sm text-neutral-700 shadow-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-light" aria-hidden="true">
                      <Check className="h-3 w-3 text-primary-700" strokeWidth={3} />
                    </span>
                    <span>
                      <strong className="font-semibold text-neutral-900">{t("getsLabel")}:</strong> {step.gets}
                    </span>
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
