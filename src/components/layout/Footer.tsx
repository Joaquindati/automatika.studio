"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { waLink } from "@/lib/whatsapp";

const companyHrefs = ["#como-trabajamos", "#planes", "#preguntas", "#contacto"];
const legalHrefs = ["/legal/privacy", "/legal/terms", "/legal/cookies"];

/** El mismo footer en todas las páginas públicas. */
export default function Footer() {
  const t = useTranslations("footer");
  const tServicios = useTranslations("servicios");
  const locale = useLocale();

  const services = (tServicios.raw("items") as { title: string }[]).map((s) => s.title);
  const company = t.raw("company") as string[];
  const legal = t.raw("legal") as string[];
  const link = "text-sm text-neutral-400 transition-colors hover:text-primary";

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href={`/${locale}`} className="font-heading text-xl font-bold">
              Automatika<span className="text-primary">.</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">{t("tagline")}</p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-800 px-4 py-2 text-sm text-neutral-200 transition-colors hover:bg-primary-700 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t("whatsapp")}
            </a>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{t("servicesTitle")}</h2>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a href={`/${locale}#servicios`} className={link}>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{t("companyTitle")}</h2>
            <ul className="space-y-3">
              {company.map((label, i) => (
                <li key={label}>
                  <a href={`/${locale}${companyHrefs[i]}`} className={link}>
                    {label}
                  </a>
                </li>
              ))}
              {/* El blog sólo existe en español. */}
              {locale === "es" && (
                <li>
                  <Link href="/es/blog" className={link}>
                    Blog
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{t("legalTitle")}</h2>
            <ul className="space-y-3">
              {legal.map((label, i) => (
                <li key={label}>
                  <a href={`/${locale}${legalHrefs[i]}`} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-8 md:flex-row">
          <p className="text-sm text-neutral-400">
            &copy; {new Date().getFullYear()} Automatika. {t("copyright")}
          </p>
          <p className="text-sm text-neutral-400">{t("madeIn")}</p>
        </div>
      </div>
    </footer>
  );
}
