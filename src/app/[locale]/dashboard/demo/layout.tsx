"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Activity, ArrowLeft, BarChart3, FileText, Home, Map, Menu, MessageCircle, X, type LucideIcon } from "lucide-react";
import { SOLUTIONS } from "@/components/demo/solutions/meta";
import { waLink } from "@/lib/whatsapp";

const ITEM = "flex min-h-11 w-full items-center gap-2.5 rounded-md px-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary-700 md:min-h-9";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("demo");
  const services = useTranslations("servicios").raw("items") as { title: string }[];
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const base = `/${locale}/dashboard/demo`;

  const link = (href: string, label: string, Icon: LucideIcon) => {
    const active = pathname === href;
    return (
      <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`${ITEM} ${active ? "bg-neutral-200/70 font-medium text-neutral-900" : "text-neutral-700 hover:bg-neutral-100"}`}>
        <Icon className={`h-4 w-4 flex-none ${active ? "text-primary-700" : "text-neutral-500"}`} aria-hidden="true" />
        <span className="py-1 leading-snug">{label}</span>
      </Link>
    );
  };
  const group = (label: string) => <p className="mb-1 mt-5 px-2.5 text-xs font-medium text-neutral-500">{label}</p>;

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-neutral-200 bg-white px-4 py-2 md:hidden">
        <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-label={t("nav.open")} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-md hover:bg-neutral-100">
          <Menu className="h-5 w-5" />
        </button>
        <span className="font-heading font-bold text-neutral-900">Automatika<span className="text-primary">.</span></span>
      </header>
      {open && <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto border-r border-neutral-200 bg-neutral-50 p-3 md:visible md:translate-x-0 ${open ? "visible translate-x-0" : "invisible -translate-x-full"}`}>
        <div className="mb-3 flex items-center justify-between px-2.5">
          <span className="font-heading text-lg font-bold text-neutral-900">Automatika<span className="text-primary">.</span></span>
          <button type="button" onClick={() => setOpen(false)} aria-label={t("nav.close")} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-md hover:bg-neutral-100 md:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label={t("nav.label")}>
          {link(base, t("nav.home"), Home)}
          {group(t("nav.solutions"))}
          {SOLUTIONS.map((s, i) => link(`${base}/soluciones/${s.slug}`, services[i].title, s.icon))}
          {group(t("nav.panel"))}
          {link(`${base}/monitor`, t("nav.monitor"), Activity)}
          {link(`${base}/progress`, t("nav.progress"), Map)}
          {link(`${base}/analytics`, t("nav.analytics"), BarChart3)}
          {link(`${base}/reports`, t("nav.reports"), FileText)}
        </nav>
        <div className="mt-5 border-t border-neutral-200 pt-3">
          <a href={waLink(t("waDemo"))} target="_blank" rel="noopener noreferrer" className={`${ITEM} text-neutral-700 hover:bg-neutral-100`}>
            <MessageCircle className="h-4 w-4 text-primary-700" aria-hidden="true" /> {t("nav.talk")}
          </a>
          <Link href={`/${locale}`} className={`${ITEM} text-neutral-700 hover:bg-neutral-100`}>
            <ArrowLeft className="h-4 w-4 text-neutral-500" aria-hidden="true" /> {t("nav.back")}
          </Link>
        </div>
      </aside>
      <main className="md:ml-64">
        <p className="border-b border-neutral-100 px-5 py-2 text-xs text-neutral-500 sm:px-10">{t("banner")}</p>
        <div className="mx-auto max-w-4xl px-5 py-8 sm:px-10 sm:py-12">{children}</div>
      </main>
    </div>
  );
}
