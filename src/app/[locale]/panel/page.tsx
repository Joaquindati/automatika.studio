import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PanelClient from "./PanelClient";
import { localizedAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return { ...localizedAlternates(locale, "/panel"), title: `Panel | ${t("title").split("|")[0].trim()}` };
}

export default function Page() {
  return <PanelClient />;
}
