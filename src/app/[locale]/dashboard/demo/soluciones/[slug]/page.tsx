"use client";

import { useState, type ComponentType } from "react";
import { notFound, useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Btn, Page } from "@/components/demo/ui";
import { SOLUTIONS, type Slug } from "@/components/demo/solutions/meta";
import Whatsapp from "@/components/demo/solutions/Whatsapp";
import Pedidos from "@/components/demo/solutions/Pedidos";
import Cobranzas from "@/components/demo/solutions/Cobranzas";
import Reportes from "@/components/demo/solutions/Reportes";
import Integraciones from "@/components/demo/solutions/Integraciones";
import Administracion from "@/components/demo/solutions/Administracion";
import { waLink } from "@/lib/whatsapp";

const VIEWS: Record<Slug, ComponentType<{ auto: boolean }>> = {
  whatsapp: Whatsapp,
  pedidos: Pedidos,
  cobranzas: Cobranzas,
  reportes: Reportes,
  integraciones: Integraciones,
  administracion: Administracion,
};

export default function SolutionPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = SOLUTIONS.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  return <Solution key={slug} index={index} />;
}

function Solution({ index }: { index: number }) {
  const t = useTranslations("demo");
  const services = useTranslations("servicios").raw("items") as { title: string }[];
  const { slug, icon } = SOLUTIONS[index];
  const [auto, setAuto] = useState(false);
  const View = VIEWS[slug];
  const name = services[index].title;

  return (
    <Page icon={icon} title={name} lead={t(`${slug}.problem`)}>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("compare")}>
        <Btn pressed={!auto} onClick={() => setAuto(false)}>{t("today")}</Btn>
        <Btn pressed={auto} onClick={() => setAuto(true)}>{t("withUs")}</Btn>
      </div>
      {/* Las dos vistas quedan montadas para que lo probado no se pierda al comparar. */}
      <div hidden={auto}><View auto={false} /></div>
      <div hidden={!auto}><View auto /></div>
      <aside className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
        <div>
          <p className="font-heading font-semibold text-neutral-900">{t(`${slug}.saving`)}</p>
          <p className="text-sm text-neutral-500">{t("example")}</p>
        </div>
        <a href={waLink(t("waMessage", { service: name }))} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-primary-700 px-6 text-sm font-medium text-white hover:bg-primary-800">
          {t("cta")}
        </a>
      </aside>
    </Page>
  );
}
