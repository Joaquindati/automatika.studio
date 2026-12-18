"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, FileText, MessageCircle, Package, Plug, Receipt } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import Photo from "@/components/media/Photo";
import { SERVICE_PHOTOS, langOf } from "@/data/media";
import { waLink } from "@/lib/whatsapp";

const ICONS = [MessageCircle, Package, Receipt, BarChart3, Plug, FileText];

/** Qué automatizamos: seis tareas concretas, cada una con la foto de alguien haciéndola hoy. */
export default function ServiciosSection() {
  const t = useTranslations("servicios");
  const lang = langOf(useLocale());
  const items = t.raw("items") as { title: string; text: string }[];

  return (
    <section id="servicios" className="scroll-mt-20 bg-neutral-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} heading={t("heading")} subheading={t("subheading")} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
              >
                <div className="relative">
                  <div className="overflow-hidden">
                    <Photo
                      photo={SERVICE_PHOTOS[i]}
                      lang={lang}
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-5 left-6 flex h-12 w-12 items-center justify-center rounded-xl border-4 border-white bg-primary-light text-primary-700 transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-6 pt-9">
                  <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">{item.text}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={waLink(t("whatsappMessage"))}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-medium text-primary-700 hover:text-primary-800"
          >
            {t("cta")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
