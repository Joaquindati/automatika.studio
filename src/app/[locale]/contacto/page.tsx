import type { Metadata } from "next";
import ContactoClient from "./ContactoClient";
import { localizedAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    ...localizedAlternates(locale, "/contacto"),
    title: "Contacto | Automatika",
    description: "Contanos qué proceso querés automatizar y te respondemos con una propuesta. Trabajamos con empresas de Argentina, Uruguay y México.",
  };
}

export default function Page() {
  return <ContactoClient />;
}
