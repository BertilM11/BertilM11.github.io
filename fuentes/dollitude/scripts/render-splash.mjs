#!/usr/bin/env node
/**
 * Prerenderiza las cuatro muñecas de la portada con su look inicial (recurso DERIVADO).
 *
 * Compila el juego sin las imágenes de portada, lo abre en Chromium con el perfil de
 * escritorio (capas originales), aísla cada muñeca SVG a 800 × 2060 px (viewBox 400 × 1030)
 * y la guarda con fondo transparente en `assets-derived/splash/<id>.webp`.
 * La sombra y la animación de reposo las sigue aplicando el CSS sobre la imagen.
 *
 * Requisitos: `npx playwright install chromium` (una vez). Uso: npm run assets:splash
 * Ejecutar después de `npm run assets:derive` (que vacía assets-derived/).
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, preview } from 'vite';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets-derived', 'splash');
const TMP = join(ROOT, 'node_modules', '.cache', 'render-splash');
const IDS = ['nina', 'lia', 'vera', 'sofi'];
const SIZE = { width: 800, height: 2060 };

rmSync(OUT, { recursive: true, force: true });
await build({ root: ROOT, base: '/', logLevel: 'warn', build: { outDir: TMP, emptyOutDir: true } });
const server = await preview({ root: ROOT, base: '/', logLevel: 'warn', preview: { port: 4391, strictPort: true }, build: { outDir: TMP } });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
  await page.goto('http://localhost:4391/?perfil=escritorio');
  await page.waitForFunction(() => document.querySelectorAll('.splash-doll svg').length === 4);
  // todas las capas descargadas y decodificadas
  await page.evaluate(async () => {
    const hrefs = [...new Set([...document.querySelectorAll('.splash-doll image')].map((i) => i.getAttribute('href')))];
    await Promise.all(hrefs.map((h) => new Promise((r) => { const im = new Image(); im.onload = () => im.decode().then(r, r); im.onerror = r; im.src = h; })));
  });
  await page.addStyleTag({
    content: `html, body, #root { background: transparent !important; }
      body * { visibility: hidden !important; animation: none !important; transition: none !important; }
      .splash-doll { position: fixed !important; inset: 0 auto auto 0 !important; margin: 0 !important; transform: none !important; }
      .splash-doll svg { visibility: visible !important; filter: none !important; position: fixed !important; left: 0 !important; top: 0 !important; width: ${SIZE.width}px !important; height: ${SIZE.height}px !important; }
      .splash-doll svg * { visibility: visible !important; }
      .doll-body { transform: none !important; }`,
  });
  await page.setViewportSize(SIZE);
  mkdirSync(OUT, { recursive: true });
  const manifestPath = join(ROOT, 'assets-derived', 'MANIFEST.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  manifest.derivados = manifest.derivados.filter((d) => !d.archivo.includes('/splash/'));
  for (let i = 0; i < IDS.length; i++) {
    await page.evaluate((i) => document.querySelectorAll('.splash-doll').forEach((d, j) => ((d).style.display = j === i ? 'block' : 'none')), i);
    await page.waitForTimeout(400);
    const png = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, ...SIZE }, animations: 'disabled', timeout: 180000 });
    const buf = await sharp(png).webp({ quality: 90, alphaQuality: 100, effort: 6, smartSubsample: true }).toBuffer();
    const file = join(OUT, `${IDS[i]}.webp`);
    writeFileSync(file, buf);
    const meta = await sharp(buf).metadata();
    manifest.derivados.push({ archivo: `assets-derived/splash/${IDS[i]}.webp`, origen: `render del look inicial de ${IDS[i]} (capas originales de assets-premium)`, sha256: createHash('sha256').update(buf).digest('hex'), ancho: meta.width, alto: meta.height, bytes: buf.length });
    console.log(`splash/${IDS[i]}.webp ${meta.width}×${meta.height} ${(buf.length / 1024).toFixed(0)} KB`);
  }
  manifest.derivados.sort((a, b) => a.archivo.localeCompare(b.archivo));
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
} finally {
  await browser.close();
  server.httpServer.close();
  rmSync(TMP, { recursive: true, force: true });
}
