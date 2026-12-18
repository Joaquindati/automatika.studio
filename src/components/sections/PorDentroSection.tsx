"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import { Player } from "@remotion/player";
import { useInView } from "framer-motion";
import { ArrowRight, BarChart3, LayoutDashboard, Plug, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/* Las animaciones de Remotion pesan: se bajan sólo cuando se muestra su pestaña. */
const StudyAnimation = dynamic(() => import("@/components/remotion/StudyAnimation"), { ssr: false });
const IntegrateAnimation = dynamic(() => import("@/components/remotion/IntegrateAnimation"), { ssr: false });
const AnalyzeAnimation = dynamic(() => import("@/components/remotion/AnalyzeAnimation"), { ssr: false });
const PanelTourAnimation = dynamic(() => import("@/components/remotion/PanelTourAnimation"), { ssr: false });

interface Scene {
  component: ComponentType<Record<string, unknown>>;
  /** Clave de sus textos en messages: animations.<clave> o panel.scenes. */
  props: "study" | "integrate" | "analyze" | "panel";
  frames: number;
  width: number;
  height: number;
  icon: typeof Search;
}

const SCENES: Scene[] = [
  { component: StudyAnimation, props: "study", frames: 240, width: 960, height: 600, icon: Search },
  { component: IntegrateAnimation, props: "integrate", frames: 240, width: 960, height: 600, icon: Plug },
  { component: AnalyzeAnimation, props: "analyze", frames: 240, width: 960, height: 600, icon: BarChart3 },
  { component: PanelTourAnimation, props: "panel", frames: 690, width: 1200, height: 700, icon: LayoutDashboard },
];

/** Cada animación queda en pantalla una vuelta completa (30 fps) y después pasa sola a la siguiente. */
const sceneMs = (s: Scene) => (s.frames / 30) * 1000;

export default function PorDentroSection() {
  const t = useTranslations("porDentro");
  const tAnim = useTranslations("animations");
  const tPanel = useTranslations("panel");
  const locale = useLocale();
  const tabs = t.raw("tabs") as { label: string; text: string }[];

  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { amount: 0.3 });
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  /** Si la persona eligió una pestaña, deja de avanzar sola. */
  const [manual, setManual] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scene = SCENES[active];
  const inputProps = useMemo(
    () =>
      scene.props === "panel"
        ? { scenes: tPanel.raw("scenes") as { title: string; subtitle: string }[] }
        : (tAnim.raw(scene.props) as Record<string, unknown>),
    [scene.props, tAnim, tPanel],
  );

  useEffect(() => {
    if (manual || reduced || !inView) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % SCENES.length), sceneMs(scene));
    return () => clearTimeout(id);
  }, [active, manual, reduced, inView, scene]);

  const choose = (i: number) => {
    setManual(true);
    setActive(i);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : SCENES.length - 1)) % SCENES.length;
    choose(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section ref={rootRef} className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} heading={t("heading")} subheading={t("subheading")} />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div role="tablist" aria-label={t("eyebrow")} onKeyDown={onKeyDown} className="flex gap-3 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {tabs.map((tab, i) => {
              const Icon = SCENES[i].icon;
              const selected = i === active;
              return (
                <button
                  key={tab.label}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`por-dentro-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="por-dentro-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(i)}
                  className={`relative min-w-[220px] cursor-pointer overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:min-w-0 ${
                    selected ? "border-primary/40 bg-white shadow-lg shadow-primary/10" : "border-neutral-200 bg-neutral-50 hover:border-primary/30 hover:bg-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${selected ? "bg-primary text-white" : "bg-primary-light text-primary-700"}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-heading font-semibold text-neutral-900">{tab.label}</span>
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-neutral-500">{tab.text}</span>
                  {/* Barra de progreso de la pestaña activa mientras avanza sola. */}
                  {selected && !manual && !reduced && (
                    <span
                      key={`${active}-${inView}`}
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-0.5 bg-primary"
                      style={{ animation: inView ? `por-dentro-progress ${sceneMs(SCENES[i])}ms linear forwards` : "none", width: inView ? undefined : 0 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <div
              id="por-dentro-panel"
              role="tabpanel"
              aria-labelledby={`por-dentro-tab-${active}`}
              className="rounded-3xl border border-neutral-200/60 bg-gradient-to-br from-primary-50 to-primary-light p-4 shadow-sm sm:p-6 lg:p-8"
            >
              <p className="sr-only">{tabs[active].text}</p>
              <div className="aspect-[8/5] overflow-hidden rounded-2xl bg-white" aria-hidden="true">
                {inView || active !== 0 ? (
                  <Player
                    key={active}
                    component={scene.component}
                    durationInFrames={scene.frames}
                    fps={30}
                    compositionWidth={scene.width}
                    compositionHeight={scene.height}
                    autoPlay={!reduced}
                    loop
                    controls={false}
                    inputProps={inputProps}
                    style={{ width: "100%", height: "100%" }}
                  />
                ) : null}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-xs text-neutral-500">{t("note")}</p>
              <a
                href={`/${locale}/panel`}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary-700 hover:text-primary-800"
              >
                {t("demoCta")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
