import { redirect } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

/** El blog solo está en español: /en/blog y /pt/blog vuelven a la home de su idioma. */
export default async function BlogLayout({ children, params }: Props) {
  const { locale } = await params;
  if (locale !== "es") redirect(`/${locale}`);
  return (
    <>
      <Navbar />
      <main className="px-4 sm:px-6 lg:px-8 pt-28 lg:pt-36 pb-20">{children}</main>
      <Footer />
    </>
  );
}
