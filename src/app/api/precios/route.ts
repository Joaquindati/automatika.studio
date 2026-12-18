import { NextResponse, type NextRequest } from 'next/server';
import { buildPlanPrices, isArgentineTimezone } from '@/lib/pricing';
import { getUsdArsRate } from '@/lib/exchange-rate';
import { clientIp, isArgentineIp } from '@/lib/geo-ar';

export const dynamic = 'force-dynamic';

/**
 * Precios de los planes para esta visita: en pesos (dólar oficial del día) si se conecta desde Argentina, en dólares
 * el resto. El país sale de la IP; la zona horaria del navegador (?tz=) sólo decide cuando la IP no dice nada
 * (desarrollo local o IP privada). Siempre trae también los montos en pesos, para la página de configuración.
 */
export async function GET(request: NextRequest) {
  const ip = clientIp(request.headers);
  let argentina = ip ? isArgentineIp(ip) : null;
  if (argentina === null) argentina = isArgentineTimezone(request.nextUrl.searchParams.get('tz') ?? '');

  const prices = buildPlanPrices(argentina, await getUsdArsRate());
  return NextResponse.json(prices, { headers: { 'Cache-Control': 'private, max-age=600' } });
}
