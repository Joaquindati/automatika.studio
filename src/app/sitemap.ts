import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { BLOG_POSTS } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";

const localized = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly"): MetadataRoute.Sitemap =>
  routing.locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
        "x-default": `${SITE_URL}/${routing.defaultLocale}${path}`,
      },
    },
  }));

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = BLOG_POSTS.map((p) => p.updated).sort().at(-1);
  return [
    ...localized("", 1, "weekly"),
    ...localized("/panel", 0.7, "monthly"),
    ...localized("/contacto", 0.5, "yearly"),
    // El blog solo existe en español
    { url: `${SITE_URL}/es/blog`, lastModified: latest, changeFrequency: "weekly", priority: 0.8 },
    ...BLOG_POSTS.map((p) => ({
      url: `${SITE_URL}/es/blog/${p.slug}`,
      lastModified: p.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...["/legal/privacy", "/legal/terms", "/legal/cookies"].flatMap((p) => localized(p, 0.2, "yearly")),
  ];
}
