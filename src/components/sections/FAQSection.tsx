"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQItem from "@/components/ui/FAQItem";
import { waLink } from "@/lib/whatsapp";

/** Preguntas frecuentes en dos columnas; se abre una por vez. */
export default function FAQSection() {
  const t = useTranslations("faq");
  const items = t.raw("items") as { q: string; a: string }[];
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];

  return (
    <section id="preguntas" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} heading={t("heading")} subheading={t("description")} />

        <div className="grid gap-x-12 lg:grid-cols-2">
          {columns.map((column, c) => (
            <div key={c}>
              {column.map((item, j) => {
                const index = c * half + j;
                return (
                  <FAQItem
                    key={item.q}
                    question={item.q}
                    answer={item.a}
                    isOpen={openIndex === index}
                    onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                    index={j}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-medium text-primary-700 hover:text-primary-800"
          >
            {t("contactCta")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
