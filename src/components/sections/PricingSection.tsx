"use client";

import { Gift } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/ui/PricingCard";
import { usePlanPrices } from "@/hooks/usePlanPrices";
import { formatAmount, priceFor, type PaidPlan } from "@/lib/pricing";
import { waLink } from "@/lib/whatsapp";

/** Los mismos planes que DealDex: Starter US$200, Pro US$600 y Empresa según proyecto. En pesos desde Argentina. */
export default function PricingSection() {
  const t = useTranslations("pricing");
  const locale = useLocale();
  const prices = usePlanPrices();

  const paid = (plan: PaidPlan) => {
    const { amount, currency } = priceFor(prices, plan);
    return { price: formatAmount(amount, locale), period: `${currency}${t("month")}` };
  };
  const message = (planName: string) => waLink(t("whatsappMessage", { plan: planName }));

  const plans = [
    { key: "starter", ...paid("STARTER") },
    { key: "pro", ...paid("PRO"), highlighted: true },
    { key: "enterprise", price: t("enterprise.price"), period: "" },
  ] as const;

  const rate = prices.rate ? new Intl.NumberFormat("es-AR", { maximumFractionDigits: 2 }).format(prices.rate) : "";
  const note = prices.currency === "ARS" ? t("arsNote", { rate: `$${rate}` }) : t("usdNote");

  return (
    <section id="planes" className="scroll-mt-20 bg-neutral-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} heading={t("heading")} subheading={t("subheading")} />

        <div className="mx-auto mb-14 flex max-w-xl items-center justify-center gap-3 rounded-full border border-primary/25 bg-white px-5 py-3 text-center text-sm font-medium text-neutral-700 shadow-sm">
          <Gift className="h-4 w-4 shrink-0 text-primary-700" aria-hidden="true" />
          {t("free")}
        </div>

        <div className="mx-auto grid max-w-6xl items-stretch gap-8 lg:grid-cols-3 lg:gap-6">
          {plans.map((plan, i) => {
            const name = t(`${plan.key}.name`);
            return (
              <PricingCard
                key={plan.key}
                name={name}
                tagline={t(`${plan.key}.tagline`)}
                price={plan.price}
                period={plan.period}
                ready={plan.key === "enterprise" || prices.ready}
                features={t.raw(`${plan.key}.features`) as string[]}
                ctaText={t(`${plan.key}.cta`)}
                ctaHref={message(name)}
                highlighted={"highlighted" in plan && plan.highlighted}
                badge={"highlighted" in plan && plan.highlighted ? t("recommended") : undefined}
                index={i}
              />
            );
          })}
        </div>

        <p className={`mx-auto mt-12 max-w-2xl text-center text-xs text-neutral-500 transition-opacity ${prices.ready ? "opacity-100" : "opacity-0"}`}>
          {note}
        </p>
      </div>
    </section>
  );
}
