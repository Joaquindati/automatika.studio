"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Photo from "@/components/media/Photo";
import ContactForm from "@/components/contact/ContactForm";
import { CONTACT_PHOTO, langOf } from "@/data/media";

/** Cierre de la home: foto de fondo con velo oscuro y el formulario que abre WhatsApp. */
export default function ContactoSection({ id = "contacto", asPage = false }: { id?: string; asPage?: boolean }) {
  const t = useTranslations("contacto");
  const lang = langOf(useLocale());
  const points = t.raw("points") as string[];
  const Heading = asPage ? "h1" : "h2";

  return (
    <section id={id} className={`relative scroll-mt-20 overflow-hidden bg-neutral-900 ${asPage ? "pt-32 pb-20 lg:pt-40 lg:pb-28" : "py-20 lg:py-28"}`}>
      <Photo
        photo={CONTACT_PHOTO}
        lang={lang}
        decorative
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-neutral-900/60" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{t("eyebrow")}</p>
          <Heading className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            {t("heading")}
            <span className="text-primary">.</span>
          </Heading>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-neutral-300">{t("text")}</p>
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-neutral-200">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary" aria-hidden="true">
                  <Check className="h-3.5 w-3.5 text-neutral-900" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
        >
          <ContactForm idPrefix={id} />
        </motion.div>
      </div>
    </section>
  );
}
