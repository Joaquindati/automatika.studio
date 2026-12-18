/**
 * Precios de los planes. La lista está en dólares; a quien se conecta desde Argentina se le muestran (y se le
 * cobra) en pesos al dólar oficial del día. Fuera de Argentina, en dólares.
 * Lo usan el cliente y el servidor: sin dependencias de Node.
 */

export const PLAN_PRICES_USD = { STARTER: 200, PRO: 600 } as const;

export type PaidPlan = keyof typeof PLAN_PRICES_USD;
export const PAID_PLANS = Object.keys(PLAN_PRICES_USD) as PaidPlan[];

export const isPaidPlan = (plan: unknown): plan is PaidPlan => typeof plan === 'string' && plan in PLAN_PRICES_USD;

/** Pesos redondeados a miles: se lee mejor y no cambia por centavos de la cotización. */
export function usdToArs(usd: number, rate: number): number {
  return Math.round((usd * rate) / 1000) * 1000;
}

export type Currency = 'ARS' | 'USD';

export interface PlanPrices {
  /** Moneda que corresponde mostrarle a esta visita. */
  currency: Currency;
  usd: Record<PaidPlan, number>;
  /** null si no hay cotización: entonces todo se muestra en dólares. */
  ars: Record<PaidPlan, number> | null;
  /** Dólar oficial (venta) usado para los pesos. */
  rate: number | null;
  rateDate: string | null;
}

export const USD_PRICES: PlanPrices = { currency: 'USD', usd: { ...PLAN_PRICES_USD }, ars: null, rate: null, rateDate: null };

export function buildPlanPrices(isArgentina: boolean, fx: { rate: number; date: string } | null): PlanPrices {
  const ars = fx
    ? (Object.fromEntries(PAID_PLANS.map((p) => [p, usdToArs(PLAN_PRICES_USD[p], fx.rate)])) as Record<PaidPlan, number>)
    : null;
  return {
    currency: isArgentina && ars ? 'ARS' : 'USD',
    usd: { ...PLAN_PRICES_USD },
    ars,
    rate: fx?.rate ?? null,
    rateDate: fx?.date ?? null,
  };
}

const NUMBER_LOCALE: Record<string, string> = { es: 'es-AR', en: 'en-US', pt: 'pt-BR' };

/** "$329.000" / "$200": la moneda va aparte, junto al período ("ARS/mes"). */
export function formatAmount(amount: number, locale: string): string {
  return `$${new Intl.NumberFormat(NUMBER_LOCALE[locale] ?? 'es-AR', { maximumFractionDigits: 0 }).format(amount)}`;
}

/** Precio del plan en la moneda de la visita. */
export function priceFor(prices: PlanPrices, plan: PaidPlan): { amount: number; currency: Currency } {
  if (prices.currency === 'ARS' && prices.ars) return { amount: prices.ars[plan], currency: 'ARS' };
  return { amount: prices.usd[plan], currency: 'USD' };
}

/** Zonas horarias de Argentina: sólo se usan si la IP no dice nada (desarrollo local, IP privada). */
export function isArgentineTimezone(tz: string): boolean {
  return tz.startsWith('America/Argentina/') || ['America/Buenos_Aires', 'America/Cordoba', 'America/Catamarca', 'America/Jujuy', 'America/Mendoza', 'America/Rosario'].includes(tz);
}
