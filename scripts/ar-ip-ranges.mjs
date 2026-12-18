#!/usr/bin/env node
/**
 * Genera src/data/ar-ip-ranges.json: los bloques de IP que LACNIC tiene asignados a Argentina.
 * Sirve para mostrar los precios en pesos a quien se conecta desde Argentina sin mandar la IP de nadie
 * a un servicio externo (automatika.studio no pasa por Cloudflare, así que no llega un header de país).
 *
 *   node scripts/ar-ip-ranges.mjs        # baja el archivo de LACNIC y reescribe el JSON
 *
 * Fuente: archivo de delegaciones de LACNIC (público, se actualiza a diario). Incluye los bloques viejos
 * de la región que pasaron de ARIN a LACNIC. Conviene correrlo cada algunos meses.
 * Formato de salida (ordenado, para búsqueda binaria):
 *   v4: [[inicio, fin], ...] como enteros
 *   v6: [[inicio, fin], ...] como los primeros 64 bits en hex de 16 caracteres (alcanza: LACNIC asigna /48 o más grande)
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src/data/ar-ip-ranges.json');
const URL_LACNIC = 'https://ftp.lacnic.net/pub/stats/lacnic/delegated-lacnic-extended-latest';

const ipv4ToInt = (ip) => ip.split('.').reduce((n, o) => n * 256 + Number(o), 0);

/** Primeros 64 bits de una IPv6, como BigInt. */
function ipv6High(ip) {
  const [head, tail = ''] = ip.split('::');
  const h = head ? head.split(':') : [];
  const t = tail ? tail.split(':') : [];
  const groups = [...h, ...Array(8 - h.length - t.length).fill('0'), ...t];
  return groups.slice(0, 4).reduce((n, g) => (n << 16n) + BigInt(parseInt(g || '0', 16)), 0n);
}
const hex64 = (n) => n.toString(16).padStart(16, '0');

function merge(ranges, cmp) {
  ranges.sort((a, b) => cmp(a[0], b[0]));
  const out = [];
  for (const r of ranges) {
    const last = out[out.length - 1];
    if (last && cmp(r[0], last[1]) <= 1 && cmp(r[1], last[1]) > 0) last[1] = r[1];
    else if (!last || cmp(r[0], last[1]) > 1) out.push([...r]);
  }
  return out;
}

const res = await fetch(URL_LACNIC, { headers: { 'User-Agent': 'automatika-ar-ranges' } });
if (!res.ok) throw new Error(`LACNIC respondió ${res.status}`);
const text = await res.text();

const v4 = [];
const v6 = [];
for (const line of text.split('\n')) {
  const f = line.split('|');
  if (f[1] !== 'AR' || !['allocated', 'assigned'].includes(f[6])) continue;
  if (f[2] === 'ipv4') {
    const start = ipv4ToInt(f[3]);
    v4.push([start, start + Number(f[4]) - 1]);
  } else if (f[2] === 'ipv6') {
    const prefix = Number(f[4]);
    if (prefix > 64) continue;
    const start = ipv6High(f[3]);
    const size = 1n << BigInt(64 - prefix);
    v6.push([start, start + size - 1n]);
  }
}

// Unir rangos contiguos o superpuestos (cmp devuelve la distancia, así 1 = contiguo).
const v4m = merge(v4, (a, b) => a - b);
const v6m = merge(v6, (a, b) => (a === b ? 0 : a > b ? Number(a - b > 1n ? 2 : 1) : -1));

const data = {
  fuente: URL_LACNIC,
  generado: new Date().toISOString().slice(0, 10),
  v4: v4m,
  v6: v6m.map(([a, b]) => [hex64(a), hex64(b)]),
};
await writeFile(OUT, JSON.stringify(data));
console.log(`AR: ${v4.length} bloques IPv4 → ${v4m.length} rangos · ${v6.length} bloques IPv6 → ${v6m.length} rangos · ${(JSON.stringify(data).length / 1024).toFixed(0)} KB`);
