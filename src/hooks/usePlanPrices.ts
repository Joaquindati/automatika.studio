'use client';

import { useEffect, useState } from 'react';
import { USD_PRICES, type PlanPrices } from '@/lib/pricing';

let pending: Promise<PlanPrices> | null = null;

/** Un solo pedido por carga de página, compartido por todos los que muestran precios. */
function loadPrices(): Promise<PlanPrices> {
  if (!pending) {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
    pending = fetch(`/api/precios?tz=${encodeURIComponent(tz)}`)
      .then((res) => (res.ok ? (res.json() as Promise<PlanPrices>) : Promise.reject(new Error(String(res.status)))))
      .catch(() => {
        pending = null;
        return USD_PRICES;
      });
  }
  return pending;
}

/**
 * Precios en la moneda de la visita (ARS desde Argentina, USD el resto). Mientras carga devuelve los de dólares con
 * `ready: false`, para que quien los muestre pueda esperar y no cambiar el número delante de la persona.
 */
export function usePlanPrices(): PlanPrices & { ready: boolean } {
  const [prices, setPrices] = useState<PlanPrices | null>(null);

  useEffect(() => {
    let alive = true;
    loadPrices().then((p) => {
      if (alive) setPrices(p);
    });
    return () => {
      alive = false;
    };
  }, []);

  return prices ? { ...prices, ready: true } : { ...USD_PRICES, ready: false };
}
