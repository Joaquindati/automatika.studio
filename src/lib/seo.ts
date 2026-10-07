import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://automatika.studio";
export const WHATSAPP_URL = "https://wa.me/543416446621";

const OG_LOCALE: Record<string, string> = { es: "es_AR", en: "en_US", pt: "pt_BR" };

/** canonical + hreflang (es/en/pt + x-default) para una ruta que existe en los tres idiomas. */
export function localizedAlternates(locale: string, path = ""): Pick<Metadata, "alternates" | "openGraph"> {
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`]));
  return {
    alternates: { canonical: `/${locale}${path}`, languages: { ...languages, "x-default": `/${routing.defaultLocale}${path}` } },
    openGraph: {
      url: `${SITE_URL}/${locale}${path}`,
      locale: OG_LOCALE[locale] ?? "es_AR",
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: "Automatika",
      type: "website",
    },
  };
}

export const SERVICE_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Automatika",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      image: `${SITE_URL}/opengraph-image`,
      telephone: "+543416446621",
      description:
        "Automatización de procesos a medida: auditoría de workflows, integraciones entre CRM, ERP, email y planillas, y dashboards de resultados para empresas de Argentina, Uruguay y México.",
      address: { "@type": "PostalAddress", addressLocality: "Rosario", addressRegion: "Santa Fe", addressCountry: "AR" },
      areaServed: [
        { "@type": "Country", name: "Argentina" },
        { "@type": "Country", name: "Uruguay" },
        { "@type": "Country", name: "México" },
      ],
      knowsLanguage: ["es", "en", "pt"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de automatización",
        itemListElement: [
          "Auditoría de procesos",
          "Automatización de workflows",
          "Integraciones a medida (CRM, ERP, email, planillas)",
          "Dashboards y reportes automáticos",
          "Optimización y soporte continuo",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
  ],
};
