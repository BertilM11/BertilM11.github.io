#!/usr/bin/env node
/**
 * Genera los recursos DERIVADOS para móviles a partir de los originales de
 * `assets-premium/` (que nunca se modifican). Resultado en `assets-derived/`:
 *
 *   m/<clave>.webp      capa completa recortada a su contenido y escalada al 40 %
 *                       (vista de cuerpo entero, retratos y miniaturas de peinados)
 *   face/<clave>.webp   región de la cabeza a resolución ORIGINAL (primer plano del rostro)
 *   hands/<clave>.webp  región de la mano a resolución ORIGINAL (primer plano de las uñas)
 *   thumbs/items/<id>.webp  miniatura de cada prenda con el mismo encuadre que antes
 *
 * Cada imagen lleva un .json con su caja normalizada (`box`) dentro del lienzo de
 * 400 × 1000 unidades, así que el motor la coloca exactamente donde estaba la capa
 * original (mismas coordenadas y anclajes). `assets-derived/MANIFEST.json` registra
 * la huella SHA-256 del original del que sale cada derivado.
 *
 * Uso: npm run assets:derive
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'assets-premium');
const OUT = join(ROOT, 'assets-derived');
const W = 1600;
const H = 4000; // lienzo de las capas: 4 px por unidad (400 × 1000)
const PX = W / 400;

/** Regiones a resolución original, en píxeles del lienzo. Cubren lo visible de cada
 *  primer plano aunque el contenedor sea más ancho o más alto que su viewBox. */
const REGIONS = {
  face: { x: 0, y: 0, w: 1600, h: 1800 }, // viewBox rostro 78 70 244 280 (+ márgenes)
  hands: { x: 0, y: 2160, w: 1200, h: 880 }, // viewBox manos 60 584 116 116 (+ márgenes)
};
const SCALE_M = 0.4; // 1,6 px por unidad: de sobra para el cuerpo entero en celulares y tabletas
const ALIGN = 5; // 5 px × 0,4 = 2 px enteros: sin desplazamientos de subpíxel al escalar
const PAD = 8;
const THUMB_MAX = 320;

const sha = (buf) => createHash('sha256').update(buf).digest('hex');
const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
const isMask = (key) => key.startsWith('masks/') || key.endsWith('/nails-mask');

/** Caja (en px) del contenido visible: alfa > 0, o luminancia > 0 en las máscaras RGB. */
async function contentBox(file, mask) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width,
    y0 = info.height,
    x1 = -1,
    y1 = -1;
  for (let y = 0; y < info.height; y++) {
    const row = y * info.width * 4;
    for (let x = 0; x < info.width; x++) {
      const i = row + x * 4;
      const on = mask ? data[i] + data[i + 1] + data[i + 2] > 0 : data[i + 3] > 0;
      if (on) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return null;
  return { x0, y0, x1: x1 + 1, y1: y1 + 1 };
}

const alignOut = (b) => {
  const x0 = Math.max(0, Math.floor((b.x0 - PAD) / ALIGN) * ALIGN);
  const y0 = Math.max(0, Math.floor((b.y0 - PAD) / ALIGN) * ALIGN);
  const x1 = Math.min(W, Math.ceil((b.x1 + PAD) / ALIGN) * ALIGN);
  const y1 = Math.min(H, Math.ceil((b.y1 + PAD) / ALIGN) * ALIGN);
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
};
const intersect = (a, r) => {
  const x = Math.max(a.x, r.x),
    y = Math.max(a.y, r.y);
  const x1 = Math.min(a.x + a.w, r.x + r.w),
    y1 = Math.min(a.y + a.h, r.y + r.h);
  return x1 > x && y1 > y ? { x, y, w: x1 - x, h: y1 - y } : null;
};
const norm = (r) => ({ x: r.x / W, y: r.y / H, w: r.w / W, h: r.h / H });

const manifest = { generado: new Date().toISOString().slice(0, 10), escala_m: SCALE_M, regiones: REGIONS, derivados: [] };

async function write(variant, key, img, box, srcKey, srcHash, mask) {
  const out = join(OUT, variant, key + '.webp');
  mkdirSync(dirname(out), { recursive: true });
  const buf = await img.webp(mask ? { quality: 92, effort: 6 } : { quality: 90, alphaQuality: 100, effort: 6, smartSubsample: true }).toBuffer();
  writeFileSync(out, buf);
  if (box) writeFileSync(join(OUT, variant, key + '.json'), JSON.stringify({ box }) + '\n');
  const meta = await sharp(buf).metadata();
  manifest.derivados.push({ archivo: relative(ROOT, out).replace(/\\/g, '/'), origen: `assets-premium/${srcKey}.webp`, sha256_origen: srcHash, sha256: sha(buf), ancho: meta.width, alto: meta.height, bytes: buf.length });
}

/* miniaturas de prendas: mismo encuadre que el SVG anterior (viewBox por tipo, ajustado a un cuadrado) */
const thumbsSrc = readFileSync(join(ROOT, 'src/components/Thumbs.tsx'), 'utf8');
const THUMB_BOX = Object.fromEntries([...thumbsSrc.matchAll(/^\s+(\w+): '([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)',$/gm)].map((m) => [m[1], m.slice(2, 6).map(Number)]));
const catalogSrc = readFileSync(join(ROOT, 'src/data/catalog.ts'), 'utf8');
const SLOT_OF = Object.fromEntries([...catalogSrc.matchAll(/\['([a-z0-9-]+)', '[^']+', '([a-zA-Z]+)'/g)].map((m) => [m[1], m[2]]));

rmSync(OUT, { recursive: true, force: true });
const files = walk(SRC).filter((f) => f.endsWith('.webp') && !relative(SRC, f).startsWith('scenes'));
let n = 0;
for (const file of files.sort()) {
  const key = relative(SRC, file).replace(/\\/g, '/').replace(/\.webp$/, '');
  const raw = readFileSync(file);
  const h = sha(raw);
  const mask = isMask(key);
  const cb = await contentBox(file, mask);
  if (!cb) continue;
  const box = alignOut(cb);
  // m: recorte + escala
  await write('m', key, sharp(raw).extract({ left: box.x, top: box.y, width: box.w, height: box.h }).resize(Math.round(box.w * SCALE_M), Math.round(box.h * SCALE_M), { kernel: 'lanczos3' }), norm(box), key, h, mask);
  // primeros planos a resolución original
  for (const [variant, region] of Object.entries(REGIONS)) {
    const r = intersect(box, region);
    if (r) await write(variant, key, sharp(raw).extract({ left: r.x, top: r.y, width: r.w, height: r.h }), norm(r), key, h, mask);
  }
  // miniatura de prenda
  if (key.startsWith('items/') && !key.includes('/variants/') && SLOT_OF[key.slice(6)]) {
    const [bx, by, bw, bh] = THUMB_BOX[SLOT_OF[key.slice(6)]];
    const side = Math.max(bw, bh);
    const sq = { x: Math.round((bx + bw / 2 - side / 2) * PX), y: Math.round((by + bh / 2 - side / 2) * PX), w: Math.round(side * PX), h: Math.round(side * PX) };
    // el cuadrado puede salir del lienzo: se rellena con transparencia
    const ext = { left: Math.max(0, -sq.x), top: Math.max(0, -sq.y), right: Math.max(0, sq.x + sq.w - W), bottom: Math.max(0, sq.y + sq.h - H) };
    const inner = intersect(sq, { x: 0, y: 0, w: W, h: H });
    const piece = await sharp(raw).extract({ left: inner.x, top: inner.y, width: inner.w, height: inner.h }).extend({ ...ext, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    await write('thumbs', key.replace(/^items\//, 'items/'), sharp(piece).resize(THUMB_MAX, THUMB_MAX, { kernel: 'lanczos3' }), null, key, h, false);
  }
  n++;
}
manifest.derivados.sort((a, b) => a.archivo.localeCompare(b.archivo));
writeFileSync(join(OUT, 'MANIFEST.json'), JSON.stringify(manifest, null, 2) + '\n');
const total = manifest.derivados.reduce((a, d) => a + d.bytes, 0);
console.log(`${n} originales → ${manifest.derivados.length} derivados (${(total / 1048576).toFixed(1)} MiB)`);
