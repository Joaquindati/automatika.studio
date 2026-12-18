"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import VideoRotator from "@/components/media/VideoRotator";
import { ACOMPANAMIENTO_VIDEOS, VIDEO_SIZE } from "@/data/media";

/** Banda oscura con cinco escenas de 4 s; cada una trae su frase, que cuenta el acompañamiento de punta a punta. */
export default function VideoBandSection() {
  const t = useTranslations("videoBand");
  const captions = t.raw("captions") as string[];
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-neutral-900 py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{t("eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl">{t("title")}</h2>
          <p className="mt-5 text-lg leading-relaxed text-neutral-300">{t("text")}</p>

          {/* Las cinco frases, como un recorrido: la del clip en pantalla se enciende. */}
          <ol className="mt-8 space-y-3" aria-label={t("eyebrow")}>
            {captions.map((caption, i) => (
              <li key={caption} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-500 ${
                    i === active ? "scale-125 bg-primary" : i < active ? "bg-primary/50" : "bg-neutral-700"
                  }`}
                />
                <span className={`text-base transition-colors duration-500 ${i === active ? "font-semibold text-white" : "text-neutral-400"}`}>
                  {caption}
                </span>
              </li>
            ))}
          </ol>

          <a
            href="#como-trabajamos"
            className="group mt-8 inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-white"
          >
            {t("cta")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div
          className="relative lg:col-span-7"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <VideoRotator
            clips={ACOMPANAMIENTO_VIDEOS}
            width={VIDEO_SIZE.width}
            height={VIDEO_SIZE.height}
            onActiveChange={setActive}
            className="rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/10"
          />
          {/* La frase del clip, sobre el video. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] rounded-b-3xl bg-gradient-to-t from-neutral-900/80 to-transparent p-5 pt-16 sm:p-7 sm:pt-20">
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                aria-hidden="true"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className="font-heading text-xl font-semibold text-white sm:text-2xl"
              >
                {captions[active]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
