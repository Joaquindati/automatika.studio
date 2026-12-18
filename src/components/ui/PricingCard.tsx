"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button";

interface PricingCardProps {
  name: string;
  tagline: string;
  /** Monto ya formateado ("$200", "$329.000") o un texto ("Según proyecto"). */
  price: string;
  /** "USD/mes", "ARS/mes"; vacío si el precio es un texto. */
  period: string;
  /** false mientras se averigua la moneda de la visita: el número no se muestra para no cambiarlo delante de la persona. */
  ready: boolean;
  features: string[];
  ctaText: string;
  ctaHref: string;
  highlighted?: boolean;
  badge?: string;
  index?: number;
}

export default function PricingCard({
  name,
  tagline,
  price,
  period,
  ready,
  features,
  ctaText,
  ctaHref,
  highlighted = false,
  badge,
  index = 0,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col rounded-3xl p-8 transition-shadow duration-300 ${
        highlighted
          ? "z-10 bg-neutral-900 text-white shadow-2xl shadow-neutral-900/25 lg:-my-4 lg:py-12"
          : "border border-neutral-200 bg-white shadow-sm hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-8 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-neutral-900">
          {badge}
        </span>
      )}
      <h3 className={`text-xl font-bold ${highlighted ? "text-white" : "text-neutral-900"}`}>{name}</h3>
      <p className={`mt-1 text-sm ${highlighted ? "text-neutral-300" : "text-neutral-500"}`}>{tagline}</p>

      <div className="mb-6 mt-6 flex min-h-12 items-baseline gap-1.5">
        <span
          className={`font-heading font-bold tracking-tight transition-opacity duration-300 ${period ? "text-4xl" : "text-3xl"} ${highlighted ? "text-white" : "text-neutral-900"} ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          {price}
        </span>
        {period && <span className={`text-sm ${highlighted ? "text-neutral-300" : "text-neutral-500"}`}>{period}</span>}
      </div>

      <ul className="mb-8 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${highlighted ? "bg-primary" : "bg-primary-light"}`}
              aria-hidden="true"
            >
              <Check className={`h-3 w-3 ${highlighted ? "text-neutral-900" : "text-primary-700"}`} strokeWidth={3} />
            </span>
            <span className={`text-sm ${highlighted ? "text-neutral-200" : "text-neutral-700"}`}>{feature}</span>
          </li>
        ))}
      </ul>

      <Button variant={highlighted ? "primary" : "outline"} href={ctaHref} external className="w-full">
        {ctaText}
      </Button>
    </motion.div>
  );
}
