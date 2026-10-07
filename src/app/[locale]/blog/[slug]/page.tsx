import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, MessageCircle } from "lucide-react";
import { Markdown, markdownToText } from "@/components/blog/markdown";
import { BLOG_POSTS, getPost, readingMinutes, wordCount } from "@/lib/blog";
import { COUNTRY_INFO } from "@/lib/blog/types";
import { SITE_URL, WHATSAPP_URL } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ locale: "es", slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const info = COUNTRY_INFO[post.country];
  return {
    title: `${post.title} | Automatika`,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/es/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${SITE_URL}/es/blog/${post.slug}`,
      type: "article",
      locale: info.ogLocale,
      siteName: "Automatika",
      publishedTime: post.published,
      modifiedTime: post.updated,
      section: post.category,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const info = COUNTRY_INFO[post.country];
  const url = `${SITE_URL}/es/blog/${post.slug}`;
  const place = post.city
    ? {
        "@type": "City",
        name: post.city,
        ...(post.region ? { containedInPlace: { "@type": "AdministrativeArea", name: post.region } } : {}),
        address: { "@type": "PostalAddress", addressLocality: post.city, addressCountry: post.country },
      }
    : { "@type": post.country === "LATAM" ? "Place" : "Country", name: info.name };
  const related = post.related
    .map((path) => BLOG_POSTS.find((p) => `/es/blog/${p.slug}` === path))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  // México: "tú"; Argentina y Uruguay: voseo; Latinoamérica: neutro
  const cta =
    post.country === "MX"
      ? { text: "¿Quieres ver qué procesos de tu empresa se pueden automatizar? La primera consulta es gratis.", button: "Escríbenos por WhatsApp" }
      : post.country === "LATAM"
        ? { text: "¿Qué procesos de su empresa se pueden automatizar? La primera consulta es gratis.", button: "Consulta por WhatsApp" }
        : { text: "¿Querés ver qué procesos de tu empresa se pueden automatizar? La primera consulta es gratis.", button: "Escribinos por WhatsApp" };

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.h1,
        description: post.description,
        abstract: post.tldr,
        url,
        mainEntityOfPage: url,
        inLanguage: info.locale,
        datePublished: post.published,
        dateModified: post.updated,
        wordCount: wordCount(markdownToText(post.body)),
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        spatialCoverage: place,
        about: place,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/es` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/es/blog` },
          { "@type": "ListItem", position: 3, name: post.h1, item: url },
        ],
      },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Ruta" className="text-sm text-neutral-500 mb-6">
        <Link href="/es" className="hover:text-primary-dark">Inicio</Link>
        {" / "}
        <Link href="/es/blog" className="hover:text-primary-dark">Blog</Link>
      </nav>
      <div className="flex flex-wrap gap-2 text-xs font-semibold">
        <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 text-primary-dark px-3 py-1">
          <MapPin className="w-3.5 h-3.5" />
          {post.city ? `${post.city}, ${info.name}` : info.name}
        </span>
        <span className="rounded-full bg-neutral-100 text-neutral-500 px-3 py-1">{post.category}</span>
      </div>
      <h1 className="text-3xl md:text-5xl font-bold font-heading text-neutral-900 mt-4 mb-5 leading-tight">{post.h1}</h1>
      <p className="text-sm text-neutral-500 mb-8">
        Equipo de Automatika · Actualizado <time dateTime={post.updated}>{formatDate(post.updated)}</time> · {readingMinutes(post)} min de lectura
      </p>

      {/* Respuesta directa: es lo que citan los buscadores con IA */}
      <div className="rounded-2xl border-l-4 border-primary bg-primary-50 px-6 py-5 text-lg text-neutral-900 leading-relaxed">{post.tldr}</div>

      <Markdown source={post.body} />

      <section className="mt-14" aria-labelledby="faq">
        <h2 id="faq" className="text-2xl font-bold font-heading text-neutral-900 mb-6">Preguntas frecuentes</h2>
        <div className="space-y-3">
          {post.faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-neutral-200 px-5 py-4">
              <summary className="cursor-pointer font-semibold text-neutral-900 list-none flex justify-between gap-4">
                {f.q}
                <span className="text-neutral-400 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-neutral-700 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-14 rounded-2xl bg-neutral-900 text-white px-7 py-8 flex flex-col md:flex-row md:items-center gap-5 justify-between">
        <p className="text-lg font-semibold">{cta.text}</p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          {cta.button}
        </a>
      </div>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="relacionados">
          <h2 id="relacionados" className="text-2xl font-bold font-heading text-neutral-900 mb-6">Más artículos</h2>
          <ul className="space-y-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/es/blog/${p.slug}`} className="text-primary-dark font-semibold hover:underline">{p.h1}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
