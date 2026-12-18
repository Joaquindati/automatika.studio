import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ContactoClient from "./ContactoClient";
import { localizedAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contacto" });
  return {
    ...localizedAlternates(locale, "/contacto"),
    title: t("pageTitle"),
    description: t("pageDescription"),
  };
}

export default function Page() {
  return <ContactoClient />;
}
