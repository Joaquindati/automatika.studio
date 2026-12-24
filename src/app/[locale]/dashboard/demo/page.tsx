"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ChevronRight, Home } from "lucide-react";
import { Block, Page, Stats } from "@/components/demo/ui";
import { SOLUTIONS } from "@/components/demo/solutions/meta";

export default function DemoHome() {
  const t = useTranslations("demo");
  const locale = useLocale();
  const services = useTranslations("servicios").raw("items") as { title: string }[];
  const kpis = t.raw("home.kpis") as string[];

  return (
    <Page icon={Home} title={t("home.title")} lead={t("home.lead")}>
      <Block title={t("nav.solutions")}>
        <ul>
          {SOLUTIONS.map(({ slug, icon: Icon }, i) => (
            <li key={slug}>
              <Link href={`/${locale}/dashboard/demo/soluciones/${slug}`} className="group flex items-center gap-3 border-b border-neutral-100 px-1 py-3 hover:bg-neutral-50">
                <Icon className="h-5 w-5 flex-none text-primary-700" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-neutral-900">{services[i].title}</span>
                  <span className="block text-sm text-neutral-500">{t(`${slug}.problem`)}</span>
                </span>
                <ChevronRight className="h-4 w-4 flex-none text-neutral-300 group-hover:text-primary-700" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Block>
      <Block title={t("home.month")}>
        <Stats items={[["42 h", kpis[0]], [9, kpis[1]], [1284, kpis[2]], [1, kpis[3]]]} />
        <p className="mt-2 text-sm text-neutral-500">{t("example")}</p>
      </Block>
    </Page>
  );
}
