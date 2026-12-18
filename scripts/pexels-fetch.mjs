#!/usr/bin/env node
/**
 * Baja de Pexels las fotos y videos de scripts/pexels-seleccion.json y los deja listos en public/media/.
 *
 *   node scripts/pexels-fetch.mjs            # baja lo que falta
 *   node scripts/pexels-fetch.mjs --force    # vuelve a bajar todo
 *
 * - Fotos: images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg (CDN público, no pide API key).
 *   Se recortan al aspecto del slot y se guardan en webp, en los anchos pedidos: public/media/img/<name>-<w>.webp
 * - Videos: la URL del archivo va en la selección; se guardan tal cual en public/media/video/<name>.mp4
 * - Escribe public/media/CREDITOS.md con el id y la página de Pexels de cada pieza.
 *
 * Las descargas crudas van a un directorio temporal: sólo sharp las lee, nunca se ejecutan.
 */
import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG_DIR = path.join(ROOT, 'public/media/img');
const VIDEO_DIR = path.join(ROOT, 'public/media/video');
const RAW_DIR = path.join(tmpdir(), 'automatika-pexels-raw');
const FORCE = process.argv.includes('--force');

const exists = (p) => access(p).then(() => true, () => false);

async function download(url, dest) {
  const res = await fetch(url, { headers: { 'User-Agent': 'automatika-media-fetch' } });
  if (!res.ok) throw new Error(`${res.status} al bajar ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

/**
 * Recorte con punto de foco: `focus: [x, y]` (0-1) centra el recorte ahí, en vez de usar
 * las posiciones fijas de sharp (`position`: centre, top, left...).
 */
async function focusBox(raw, [aw, ah], [fx, fy]) {
  const { width: W, height: H } = await sharp(raw).rotate().metadata();
  let cw = W;
  let ch = Math.round((W * ah) / aw);
  if (ch > H) { ch = H; cw = Math.round((H * aw) / ah); }
  const clamp = (v, max) => Math.max(0, Math.min(max, v));
  return {
    left: clamp(Math.round(fx * W - cw / 2), W - cw),
    top: clamp(Math.round(fy * H - ch / 2), H - ch),
    width: cw,
    height: ch,
  };
}

async function photo({ name, id, aspect, widths, position = 'centre', focus }) {
  const outs = widths.map((w) => path.join(IMG_DIR, `${name}-${w}.webp`));
  if (!FORCE && (await Promise.all(outs.map(exists))).every(Boolean)) return `= ${name} (ya estaba)`;

  const raw = path.join(RAW_DIR, `${id}.jpg`);
  if (FORCE || !(await exists(raw))) {
    await download(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2000`, raw);
  }
  const [aw, ah] = aspect;
  const box = focus ? await focusBox(raw, aspect, focus) : null;
  const sizes = [];
  for (const [i, w] of widths.entries()) {
    const h = Math.round((w * ah) / aw);
    let img = sharp(raw).rotate();
    if (box) img = img.extract(box);
    const info = await img
      .resize(w, h, { fit: 'cover', position })
      .webp({ quality: 78, effort: 5 })
      .toFile(outs[i]);
    sizes.push(`${w}x${h} ${(info.size / 1024).toFixed(0)}KB`);
  }
  return `✓ ${name} (#${id}) ${sizes.join(' · ')}`;
}

async function video({ name, url }) {
  const out = path.join(VIDEO_DIR, `${name}.mp4`);
  if (!FORCE && (await exists(out))) return `= ${name}.mp4 (ya estaba)`;
  const bytes = await download(url, out);
  return `✓ ${name}.mp4 ${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

const sel = JSON.parse(await readFile(path.join(ROOT, 'scripts/pexels-seleccion.json'), 'utf8'));
await Promise.all([IMG_DIR, VIDEO_DIR, RAW_DIR].map((d) => mkdir(d, { recursive: true })));

for (const p of sel.photos) console.log(await photo(p));
for (const v of sel.videos) console.log(await video(v));

const rows = [
  ...sel.photos.map((p) => `| ${p.name} | foto | ${p.id} | https://www.pexels.com/photo/${p.id}/ |`),
  ...sel.videos.map((v) => `| ${v.name} | video | ${v.id} | https://www.pexels.com/video/${v.id}/ |`),
];
await writeFile(
  path.join(ROOT, 'public/media/CREDITOS.md'),
  `# Créditos de medios\n\nFotos y videos de [Pexels](https://www.pexels.com), con su [licencia](https://www.pexels.com/license/):\nuso comercial libre, sin atribución obligatoria. Igual dejamos el origen de cada pieza.\nSe regeneran con \`node scripts/pexels-fetch.mjs\` a partir de \`scripts/pexels-seleccion.json\`.\n\n| Archivo | Tipo | ID Pexels | Página |\n|---|---|---|---|\n${rows.join('\n')}\n`,
);
console.log('CREDITOS.md escrito');
