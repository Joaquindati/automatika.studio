"use client";

import { useLocale, useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import Photo from "@/components/media/Photo";
import { RUBRO_PHOTOS, langOf } from "@/data/media";

/**
 * Rubros: una cinta de fotos que avanza sola (CSS) y se detiene con el mouse o el foco.
 * La lista va dos veces seguidas para que el loop no tenga salto; la copia queda oculta para lectores de pantalla.
 * Con movimiento reducido no se mueve y se recorre deslizando de costado.
 */
export default function RubrosSection() {
  const t = useTranslations("rubros");
  const lang = langOf(useLocale());
  const items = t.raw("items") as { name: string; example: string }[];

  const card = (item: { name: string; example: string }, i: number, copy: boolean) => (
    <li
      key={`${copy ? "b" : "a"}-${item.name}`}
      aria-hidden={copy || undefined}
      className="relative mr-5 w-[240px] shrink-0 overflow-hidden rounded-3xl bg-neutral-900 sm:w-[270px]"
    >
      <Photo
        photo={RUBRO_PHOTOS[i]}
        lang={lang}
        decorative
        sizes="270px"
        className="aspect-[4/5] w-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          {item.name}
        </h3>
        <p className="mt-1.5 text-sm leading-snug text-neutral-200">{item.example}</p>
      </div>
    </li>
  );

  return (
    <section className="overflow-hidden pt-20 pb-6 lg:pt-28 lg:pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} heading={t("heading")} subheading={t("subheading")} />
      </div>

      <div className="marquee relative overflow-x-auto [scrollbar-width:none] motion-safe:overflow-x-hidden" tabIndex={0} aria-label={t("heading")}>
        <ul className="marquee-track flex w-max">
          {items.map((item, i) => card(item, i, false))}
          {items.map((item, i) => card(item, i, true))}
        </ul>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />
      </div>
    </section>
  );
}
