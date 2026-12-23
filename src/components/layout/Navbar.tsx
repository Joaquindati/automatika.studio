"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import Button from "@/components/ui/Button";
import { waLink } from "@/lib/whatsapp";

/** Secciones de la home a las que lleva el menú (id de la sección y clave del texto en nav). */
const SECTIONS = [
  { id: "como-trabajamos", key: "how" },
  { id: "servicios", key: "services" },
  { id: "planes", key: "pricing" },
  { id: "preguntas", key: "faq" },
  { id: "contacto", key: "contact" },
] as const;

const LOCALES = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
  { code: "pt", label: "PT" },
];

const mobileMenuVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, staggerChildren: 0.05 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

const mobileLinkVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

/** El mismo header en todas las páginas públicas: en la home lleva a cada sección; fuera de ella, a /{locale}#sección. */
export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const onHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const activeId = useScrollSpy(SECTIONS.map((s) => s.id));
  const headerRef = useRef<HTMLElement>(null);

  // Se oculta al bajar y vuelve al subir; cerca del tope o con un menú abierto queda visible.
  useEffect(() => {
    let last = window.scrollY;
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      // Acotado para ignorar el rebote elástico de iOS en los bordes.
      const y = Math.min(Math.max(0, window.scrollY), document.documentElement.scrollHeight - window.innerHeight);
      if (y <= 80) {
        setIsHidden(false);
        last = y;
        return;
      }
      if (Math.abs(y - last) < 8) return;
      setIsHidden(y > last && !headerRef.current?.querySelector('[aria-expanded="true"]'));
      last = y;
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/") + window.location.hash);
    setIsLangOpen(false);
  };

  const href = (id: string) => (onHome ? `#${id}` : `/${locale}#${id}`);
  const solid = isScrolled || !onHome || isMobileOpen;
  const demoActive = pathname.startsWith(`/${locale}/panel`);

  return (
    <header
      ref={headerRef}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 motion-reduce:transition-none ${
        solid ? "border-b border-neutral-200/70 bg-white/95 shadow-sm backdrop-blur-sm" : "border-b border-transparent bg-transparent"
      } ${isHidden ? "-translate-y-full has-[:focus-visible]:translate-y-0" : ""}`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <a href={`/${locale}`} className="font-heading text-xl font-bold text-neutral-900" aria-label={`Automatika · ${t("home")}`}>
          Automatika<span className="text-primary">.</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={href(s.id)}
              aria-current={onHome && activeId === s.id ? "true" : undefined}
              className={`text-sm font-medium transition-colors hover:text-primary-700 ${
                onHome && activeId === s.id ? "text-primary-700" : "text-neutral-700"
              }`}
            >
              {t(s.key)}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsLangOpen(!isLangOpen)}
              aria-expanded={isLangOpen}
              aria-label={t("language")}
              className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:text-primary-700"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              {locale.toUpperCase()}
            </button>
            {isLangOpen && (
              <div className="absolute right-0 top-full mt-1 min-w-[80px] rounded-xl border border-neutral-200 bg-white py-1 shadow-lg">
                {LOCALES.map((l) => (
                  <button
                    type="button"
                    key={l.code}
                    onClick={() => switchLocale(l.code)}
                    className={`block w-full cursor-pointer px-4 py-2 text-left text-sm hover:bg-neutral-50 ${
                      locale === l.code ? "font-semibold text-primary-700" : "text-neutral-700"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href={`/${locale}/panel`}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:text-primary-700 ${demoActive ? "text-primary-700" : "text-neutral-700"}`}
          >
            {t("demo")}
          </a>
          <Button href={waLink()} size="sm" external>
            {t("cta")}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="cursor-pointer p-2 text-neutral-900 lg:hidden"
          aria-label={isMobileOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={isMobileOpen}
        >
          {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 top-16 z-40 overflow-y-auto bg-white lg:hidden"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex flex-col gap-2 p-6">
              {SECTIONS.map((s) => (
                <motion.a
                  key={s.id}
                  href={href(s.id)}
                  onClick={() => setIsMobileOpen(false)}
                  className="py-2 text-lg font-medium text-neutral-700 hover:text-primary-700"
                  variants={mobileLinkVariants}
                >
                  {t(s.key)}
                </motion.a>
              ))}
              <motion.a
                href={`/${locale}/panel`}
                onClick={() => setIsMobileOpen(false)}
                className="py-2 text-lg font-medium text-neutral-700 hover:text-primary-700"
                variants={mobileLinkVariants}
              >
                {t("demo")}
              </motion.a>
              <motion.div className="mt-2 flex gap-2" variants={mobileLinkVariants}>
                {LOCALES.map((l) => (
                  <button
                    type="button"
                    key={l.code}
                    onClick={() => {
                      switchLocale(l.code);
                      setIsMobileOpen(false);
                    }}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium ${
                      locale === l.code ? "bg-primary-700 text-white" : "bg-neutral-100 text-neutral-700"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </motion.div>
              <motion.div className="mt-4" variants={mobileLinkVariants}>
                <Button href={waLink()} className="w-full" external>
                  {t("cta")}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
