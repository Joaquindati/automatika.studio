import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import HomeClient from "./HomeClient";
import { localizedAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const { alternates, openGraph } = localizedAlternates(locale);
  return { alternates, openGraph: { ...openGraph, title: t("title"), description: t("description") } };
}

export default function Page() {
  return <HomeClient />;
}
