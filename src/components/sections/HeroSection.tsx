"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import HeroPhotoRotator from "@/components/media/HeroPhotoRotator";
import { HERO_PHOTOS } from "@/data/media";
import { waLink } from "@/lib/whatsapp";


/**
 * La entrada del hero va en CSS (clase hero-in) y no con framer-motion: el texto y la foto se ven apenas llega el HTML,
 * sin esperar a que cargue el JavaScript (mejor LCP).
 */
export default function HeroSection() {
  const t = useTranslations("hero");
  const trust = t.raw("trust") as string[];
  const highlight = t("highlight");
  // El punto final del título es el punto verde del logo.
  const endsWithDot = highlight.endsWith(".");

  return (
    <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
      {/* Fondo: un tinte verde muy suave detrás de la foto y la grilla de puntos de la marca. */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[620px] w-[620px] rounded-full bg-primary-50" />
      <motion.div
        className="pointer-events-none absolute left-6 top-24 hidden opacity-25 lg:block"
        aria-hidden="true"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="110" height="110" viewBox="0 0 110 110">
          {Array.from({ length: 25 }).map((_, i) => (
            <circle key={i} cx={(i % 5) * 22 + 11} cy={Math.floor(i / 5) * 22 + 11} r="2.5" fill="#22c55e" />
          ))}
        </svg>
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="hero-in inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-700" style={{ animationDelay: "0s" }}>
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {t("eyebrow")}
            </p>

            {/* El título y la bajada no se animan: son el LCP y tienen que pintarse con el primer cuadro. */}
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-balance text-neutral-900 md:text-5xl xl:text-[3.6rem]">
              {t("title")}
              <br />
              <span className="text-neutral-900">
                {endsWithDot ? highlight.slice(0, -1) : highlight}
                {endsWithDot && <span className="text-primary">.</span>}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-500">
              {t("description")}
            </p>

            <div className="hero-in mt-8 flex flex-wrap gap-4" style={{ animationDelay: "0.3s" }}>
              <Button href={waLink(t("whatsappMessage"))} size="lg" external>
                {t("cta")} <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Button>
              <Button href="#como-trabajamos" variant="outline" size="lg">
                {t("ctaSecondary")}
              </Button>
            </div>

            <ul className="hero-in mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6" style={{ animationDelay: "0.4s" }}>
              {trust.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-neutral-700">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-light" aria-hidden="true">
                    <Check className="h-3 w-3 text-primary-700" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-in relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none" style={{ animationDelay: "0.15s" }}>
            <HeroPhotoRotator photos={HERO_PHOTOS} sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, (min-width: 640px) 448px, 90vw" />

            {/* Tarjeta de la persona referente: el centro de la propuesta. */}
            <div
              style={{ animationDelay: "0.6s" }}
              className="hero-in absolute -left-4 top-8 z-10 flex max-w-[260px] items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xl shadow-neutral-900/10 sm:-left-10"
            >
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light" aria-hidden="true">
                <MessageCircle className="h-5 w-5 text-primary-700" />
                <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-primary" />
              </span>
              <span>
                <span className="block font-heading text-sm font-semibold text-neutral-900">{t("cardTitle")}</span>
                <span className="mt-0.5 block text-xs leading-snug text-neutral-500">{t("cardText")}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
