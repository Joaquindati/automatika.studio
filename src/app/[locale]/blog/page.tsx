import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { BLOG_POSTS, readingMinutes } from "@/lib/blog";
import { COUNTRY_INFO, type BlogCountry } from "@/lib/blog/types";
import { SITE_URL } from "@/lib/seo";

const TITLE = "Blog de automatización de procesos para empresas";
const DESCRIPTION =
  "Guías prácticas para automatizar procesos, integrar sistemas y armar reportes automáticos en empresas de Buenos Aires, Córdoba, Rosario, Montevideo, CDMX, Monterrey y Guadalajara.";

export const metadata: Metadata = {
  title: `${TITLE} | Automatika`,
  description: DESCRIPTION,
  alternates: { canonical: "/es/blog" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/es/blog`, type: "website", locale: "es_AR", siteName: "Automatika" },
};

const ORDER: BlogCountry[] = ["LATAM", "AR", "UY", "MX"];

export default function BlogIndexPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog de Automatika",
    url: `${SITE_URL}/es/blog`,
    inLanguage: "es",
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: BLOG_POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.h1,
      url: `${SITE_URL}/es/blog/${p.slug}`,
      datePublished: p.published,
      inLanguage: COUNTRY_INFO[p.country].locale,
    })),
  };

  return (
    <div className="max-w-5xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1 className="text-4xl font-bold font-heading text-neutral-900 mb-4">Blog</h1>
      <p className="text-lg text-neutral-500 mb-12 max-w-2xl">
        Cómo automatizar procesos, conectar sistemas y tener reportes que se arman solos, con ejemplos de empresas de Argentina, Uruguay y México.
      </p>
      {ORDER.map((country) => {
        const posts = BLOG_POSTS.filter((p) => p.country === country);
        if (!posts.length) return null;
        const info = COUNTRY_INFO[country];
        return (
          <section key={country} className="mb-14" aria-labelledby={`pais-${country}`}>
            <h2 id={`pais-${country}`} className="text-2xl font-bold font-heading text-neutral-900 mb-6">
              {info.flag} {info.name}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/es/blog/${post.slug}`}
                  className="group flex flex-col rounded-2xl border border-neutral-200 p-6 bg-white hover:border-primary hover:shadow-lg transition-all"
                >
                  <div className="flex flex-wrap gap-2 text-xs font-semibold mb-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 text-primary-dark px-3 py-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {post.city ? `${post.city}, ${info.name}` : info.name}
                    </span>
                    <span className="rounded-full bg-neutral-100 text-neutral-500 px-3 py-1">{post.category}</span>
                  </div>
                  <h3 className="text-xl font-bold font-heading text-neutral-900 group-hover:text-primary-dark transition-colors mb-3">{post.h1}</h3>
                  <p className="text-neutral-500 mb-6 flex-1">{post.description}</p>
                  <span className="inline-flex items-center gap-2 text-primary-dark font-semibold text-sm">
                    Leer artículo · {readingMinutes(post)} min
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
