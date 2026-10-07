export type BlogCountry = "AR" | "UY" | "MX" | "LATAM";

export interface FaqItem {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  /** <title> sin la marca (≤ 55 caracteres) */
  title: string;
  /** meta description (120–160 caracteres) */
  description: string;
  h1: string;
  /** Respuesta directa de 2–3 líneas: es lo que citan los buscadores con IA */
  tldr: string;
  published: string;
  updated: string;
  country: BlogCountry;
  city?: string;
  region?: string;
  category: string;
  keywords: string[];
  /** Markdown mínimo: ##, ###, listas, tablas, > destacado, **negrita**, [links](/ruta) */
  body: string;
  faqs: FaqItem[];
  related: string[];
}

export const COUNTRY_INFO: Record<BlogCountry, { name: string; locale: string; ogLocale: string; flag: string }> = {
  AR: { name: "Argentina", locale: "es-AR", ogLocale: "es_AR", flag: "🇦🇷" },
  UY: { name: "Uruguay", locale: "es-UY", ogLocale: "es_UY", flag: "🇺🇾" },
  MX: { name: "México", locale: "es-MX", ogLocale: "es_MX", flag: "🇲🇽" },
  LATAM: { name: "Latinoamérica", locale: "es", ogLocale: "es_LA", flag: "🌎" },
};
