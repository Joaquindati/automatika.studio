"use client";

import { useLocale } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import partners from "@/data/partners.json";

/**
 * Partners: las otras webs del ecosistema (fuente: ~/hermes-ecosistema/herramientas/partners, copiada con sync.sh).
 * Va solo en la home para no generar links recíprocos en todo el sitio.
 */
const SELF = "automatika";

type Lang = "es" | "en" | "pt";

const COPY: Record<Lang, { eyebrow: string; heading: string; subheading: string; visit: string }> = {
  es: { eyebrow: "Partners", heading: "Nuestro ecosistema", subheading: "Otras herramientas hechas por el mismo equipo", visit: "Visitar" },
  en: { eyebrow: "Partners", heading: "Our ecosystem", subheading: "Other tools built by the same team", visit: "Visit" },
  pt: { eyebrow: "Parceiros", heading: "Nosso ecossistema", subheading: "Outras ferramentas feitas pela mesma equipe", visit: "Visitar" },
};

export default function PartnersSection() {
  const locale = useLocale();
  const lang: Lang = locale === "en" || locale === "pt" ? locale : "es";
  const copy = COPY[lang];

  return (
    <section id="partners" className="py-20 lg:py-28 bg-neutral-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={copy.eyebrow} heading={copy.heading} subheading={copy.subheading} />
        <div className="grid md:grid-cols-3 gap-6">
          {partners
            .filter((p) => p.id !== SELF)
            .map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener"
                className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-7 hover:border-primary hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-5 h-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={p.name} className="h-10 w-auto object-contain" loading="lazy" />
                  {!p.wordmark && <span className="text-xl font-bold font-heading text-neutral-900">{p.name}</span>}
                </div>
                <p className="text-neutral-500 flex-1 mb-6">{p.description[lang]}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-dark">
                  {copy.visit} {new URL(p.url).hostname}
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
