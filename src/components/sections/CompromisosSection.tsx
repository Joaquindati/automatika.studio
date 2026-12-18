"use client";

import { motion } from "framer-motion";
import { Activity, LineChart, MessagesSquare, UserRound } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Photo from "@/components/media/Photo";
import { COMMITMENT_PHOTOS, langOf } from "@/data/media";

const ICONS = [UserRound, MessagesSquare, LineChart, Activity];

/** Lo que te prometemos: compromisos que se pueden cumplir, en lugar de testimonios o cifras sin respaldo. */
export default function CompromisosSection() {
  const t = useTranslations("compromisos");
  const lang = langOf(useLocale());
  const items = t.raw("items") as { title: string; text: string }[];

  return (
    <section id="nosotros" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Collage de tres fotos. */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative order-2 lg:order-1"
        >
          <div className="grid grid-cols-5 grid-rows-5 gap-4" style={{ aspectRatio: "1 / 1" }}>
            <div className="col-span-3 row-span-3 overflow-hidden rounded-3xl">
              <Photo photo={COMMITMENT_PHOTOS[0]} lang={lang} sizes="(min-width: 1024px) 340px, 60vw" className="h-full w-full object-cover" />
            </div>
            <div className="col-span-2 row-span-2 col-start-4 row-start-2 overflow-hidden rounded-3xl">
              <Photo photo={COMMITMENT_PHOTOS[1]} lang={lang} sizes="(min-width: 1024px) 230px, 40vw" className="h-full w-full object-cover" />
            </div>
            <div className="col-span-3 row-span-2 col-start-2 row-start-4 overflow-hidden rounded-3xl">
              <Photo photo={COMMITMENT_PHOTOS[2]} lang={lang} sizes="(min-width: 1024px) 340px, 60vw" className="h-full w-full object-cover object-[50%_35%]" />
            </div>
          </div>
          <figure className="absolute -bottom-6 right-0 max-w-[280px] rounded-2xl bg-neutral-900 p-5 shadow-xl sm:right-4">
            <blockquote className="font-heading text-base font-semibold leading-snug text-white">
              {t("quote").replace(/\.$/, "")}
              <span className="text-primary">.</span>
            </blockquote>
          </figure>
        </motion.div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-700">{t("eyebrow")}</p>
          <span aria-hidden="true" className="mt-2 block h-0.5 w-12 bg-primary" />
          <h2 className="mt-4 text-3xl font-bold text-neutral-900 md:text-4xl">{t("heading")}</h2>
          <p className="mt-4 text-lg leading-relaxed text-neutral-500">{t("subheading")}</p>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {items.map((item, i) => {
              const Icon = ICONS[i];
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="group"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary-700 transition-colors duration-300 group-hover:bg-primary group-hover:text-white" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-neutral-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">{item.text}</p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
