/**
 * ¿La visita viene de una IP argentina? Sólo servidor.
 * automatika.studio no pasa por Cloudflare, así que no llega un header de país: se compara la IP con los bloques que LACNIC
 * asignó a Argentina (src/data/ar-ip-ranges.json, se regenera con `node scripts/ar-ip-ranges.mjs`).
 * La IP no sale del servidor.
 */
import ranges from '@/data/ar-ip-ranges.json';

const V4 = ranges.v4 as [number, number][];
const V6 = ranges.v6 as [string, string][];

/** IP del cliente: Caddy pone la real primera en X-Forwarded-For. */
export function clientIp(headers: Headers): string | null {
  const forwarded = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || headers.get('x-real-ip')?.trim() || null;
}

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  let n = 0;
  for (const p of parts) {
    const o = Number(p);
    if (!/^\d{1,3}$/.test(p) || o > 255) return null;
    n = n * 256 + o;
  }
  return n;
}

/** Primeros 64 bits de una IPv6 en hex de 16 caracteres (mismo formato que el JSON). */
function ipv6High(ip: string): string | null {
  if (!/^[0-9a-f:]+$/i.test(ip)) return null;
  const [head, tail = '', extra] = ip.split('::');
  if (extra !== undefined) return null;
  const h = head ? head.split(':') : [];
  const t = tail ? tail.split(':') : [];
  if (h.length + t.length > 8) return null;
  const groups = [...h, ...Array(8 - h.length - t.length).fill('0'), ...t];
  return groups
    .slice(0, 4)
    .map((g) => g.padStart(4, '0').toLowerCase())
    .join('');
}

function inRanges<T>(value: T, list: [T, T][]): boolean {
  let lo = 0;
  let hi = list.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (value < list[mid][0]) hi = mid - 1;
    else if (value > list[mid][1]) lo = mid + 1;
    else return true;
  }
  return false;
}

function isPrivateV4(n: number): boolean {
  const a = Math.floor(n / 16777216);
  const b = Math.floor(n / 65536) % 256;
  return a === 10 || a === 127 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a === 0;
}

/** true / false según la IP; null si no se puede saber (IP privada, local o rara): ahí decide otra señal. */
export function isArgentineIp(raw: string): boolean | null {
  let ip = raw.trim();
  if (ip.startsWith('[')) ip = ip.slice(1, ip.indexOf(']'));
  const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  if (mapped) ip = mapped[1];

  if (ip.includes('.')) {
    const n = ipv4ToInt(ip.replace(/:\d+$/, ''));
    if (n === null || isPrivateV4(n)) return null;
    return inRanges(n, V4);
  }
  const high = ipv6High(ip);
  if (!high || ip === '::1' || /^f[cd]/i.test(high) || /^fe[89ab]/i.test(high)) return null;
  return inRanges(high, V6);
}
