/**
 * Dólar oficial (venta, BNA) para pasar los precios a pesos. Sólo servidor.
 * Fuente: dolarapi.com, sin key. Se guarda una hora en memoria. Si la fuente falla, se usa USD_ARS_RATE del .env
 * (opcional, cotización manual); si tampoco hay, devuelve null y los precios se muestran en dólares:
 * nunca se muestra ni se cobra un monto en pesos con una cotización vieja sin saberlo.
 */

export interface FxRate {
  rate: number;
  date: string;
  source: 'dolarapi' | 'env';
}

const URL_OFICIAL = 'https://dolarapi.com/v1/dolares/oficial';
const TTL_MS = 60 * 60 * 1000;

let cached: { value: FxRate; at: number } | null = null;
let inflight: Promise<FxRate | null> | null = null;

async function fetchOficial(): Promise<FxRate | null> {
  try {
    const res = await fetch(URL_OFICIAL, { cache: 'no-store', signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const data = (await res.json()) as { venta?: unknown; fechaActualizacion?: unknown };
    const venta = Number(data.venta);
    if (!Number.isFinite(venta) || venta <= 0) return null;
    const date = typeof data.fechaActualizacion === 'string' ? data.fechaActualizacion : new Date().toISOString();
    return { rate: venta, date, source: 'dolarapi' };
  } catch {
    return null;
  }
}

export async function getUsdArsRate(): Promise<FxRate | null> {
  if (cached && Date.now() - cached.at < TTL_MS) return cached.value;
  inflight ??= fetchOficial().finally(() => {
    inflight = null;
  });
  const fresh = await inflight;
  if (fresh) {
    cached = { value: fresh, at: Date.now() };
    return fresh;
  }
  // La fuente falló: la última buena sirve hasta 24 h; después, la manual del .env.
  if (cached && Date.now() - cached.at < 24 * TTL_MS) return cached.value;
  const manual = Number(process.env.USD_ARS_RATE);
  return Number.isFinite(manual) && manual > 0 ? { rate: manual, date: new Date().toISOString(), source: 'env' } : null;
}
