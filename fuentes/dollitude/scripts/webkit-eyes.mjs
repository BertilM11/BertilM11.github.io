#!/usr/bin/env node
/**
 * Diagnóstico y regresión del maquillaje de ojos en WebKit (iPhone y Safari de escritorio).
 *
 * Aplica sombra, después delineador y después pestañas, y mide el color del párpado en una
 * captura real. Si la sombra desaparece al añadir el delineador (fallo de 1.0.2 en iPhone),
 * el tono rosado del párpado cae y la prueba falla. Publica en el job las medidas y una
 * miniatura de los ojos (anotación ::notice con JPEG en base64).
 *
 * Uso: npm run build && node scripts/webkit-eyes.mjs   (lo ejecuta la CI).
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { devices, webkit } from 'playwright';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.BASE_PATH || '/dollitude/';
const ENGINE = process.env.EYES_ENGINE || 'webkit';
const server = await preview({ root: ROOT, base: BASE, logLevel: 'warn', preview: { port: 4393, strictPort: true } });
const URL = `http://localhost:4393${BASE}`;
const PROFILES = [
  ['iPhone 13', devices['iPhone 13'], '?perfil=movil'],
  ['Safari escritorio', devices['Desktop Safari'], ''],
];
const out = (level, title, msg) => console.log(`::${level} title=${title}::${msg}`);

const engine = ENGINE === 'chromium' ? (await import('playwright')).chromium : webkit;
const browser = await engine.launch();
try {
  for (const [name, device, query] of PROFILES) {
    const { defaultBrowserType: _ignored, ...opts } = device;
    const ctx = await browser.newContext(opts);
    const p = await ctx.newPage();
    const click = (l) => l.evaluate((e) => e.click());
    const W = (ms) => p.waitForTimeout(ms);
    await p.goto(URL + query);
    await p.getByRole('button', { name: /JUGAR/ }).click({ timeout: 60000 });
    await click(p.getByRole('button', { name: 'Compras', exact: true }));
    await W(600);
    await click(p.locator('.storefront', { hasText: 'Beauty Studio' }));
    await W(600);
    const cards = p.locator('.sheet .item-card');
    const n = await cards.count();
    for (let i = 0; i < n; i++) {
      await click(cards.nth(i));
      const a = p.getByRole('button', { name: /Añadir al carrito/ });
      if (await a.count()) await click(a);
    }
    await click(p.locator('.cart-btn'));
    await W(400);
    for (const b of ['Comprar', 'Confirmar', 'Seguir comprando']) {
      const bt = p.getByRole('button', { name: b, exact: true });
      if (await bt.count()) await click(bt);
      await W(400);
    }
    await click(p.getByRole('button', { name: 'Volver al inicio' }));
    await W(300);
    await click(p.getByRole('button', { name: 'Volver al inicio' }));
    await W(300);
    const results = {};
    for (const doll of ['Nina', 'Lia', 'Vera', 'Sofi', 'Sophie', 'Darlin']) {
      const card = p.locator('.char-card', { hasText: doll });
      await click(p.getByRole('button', { name: /Personajes/ }));
      await W(400);
      if (!(await card.count())) {
        await click(p.getByRole('button', { name: 'Volver al inicio' }));
        continue;
      }
      await card.getByRole('button').evaluate((e) => e.click());
      await W(300);
      await click(p.getByRole('button', { name: 'Volver al inicio' }));
      await W(300);
      await click(p.getByRole('button', { name: 'Maquillaje', exact: true }));
      await W(1500);
      await click(p.getByRole('button', { name: 'Limpiar todo' }));
      await W(400);
      const eye = async () => p.locator('.face-stage [data-zone="eyes"] ellipse').first().boundingBox();
      const tap = async (tool, prod) => {
        await click(p.getByRole('button', { name: tool, exact: true }));
        await W(300);
        await click(p.locator('.carousel.products .item-card').filter({ hasText: prod }).first());
        await W(200);
        const bb = await eye();
        await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
        await W(900);
      };
      const shot = async () => {
        const bb = await eye();
        const clip = { x: bb.x - bb.width * 0.2, y: bb.y - bb.height * 0.9, width: bb.width * 1.4, height: bb.height * 1.8 };
        const png = await p.screenshot({ clip });
        if (process.env.EYES_DEBUG) await sharp(png).toFile(`${process.env.EYES_DEBUG}/${name.replace(/ /g, '_')}_${Date.now()}.png`);
        // párpado móvil, por encima de la línea del delineado
        const meta = await sharp(png).metadata();
        const lid = await sharp(png).extract({ left: Math.round(meta.width * 0.4), top: Math.round(meta.height * 0.57), width: Math.round(meta.width * 0.25), height: Math.round(meta.height * 0.06) }).png().toBuffer().then((b) => sharp(b).stats());
        const [r, g, bl] = lid.channels.map((c) => c.mean);
        return { png, rgb: [r, g, bl] };
      };
      const base = await shot();
      await tap('Sombras', 'Sombra Rosa');
      const s1 = await shot();
      await tap('Delineador', 'Delineado Ala');
      const s2 = await shot();
      await tap('Pestañas', 'Pestañas Volumen');
      const s3 = await shot();
      const capas = await p.evaluate(() => document.querySelectorAll('[data-layer="makeup"] rect[mask], g[data-layer] rect[mask]').length);
      const d = (a, b) => Math.hypot(...a.rgb.map((v, i) => v - b.rgb[i]));
      const sombra = d(s1, base);
      const r1 = (x) => Math.round(x * 10) / 10;
      // la sombra debe seguir visible en el párpado tras delineador y pestañas
      const ok = sombra >= 2 && d(s2, base) >= sombra * 0.6 && d(s3, base) >= sombra * 0.6;
      results[doll] = { sombra: r1(sombra), con_delineador: r1(d(s2, base)), con_pestanas: r1(d(s3, base)), capas, ok };
      if (doll === 'Nina' || doll === 'Lia') {
        const tiles = await Promise.all([base, s1, s2, s3].map((s) => sharp(s.png).resize(150).toBuffer()));
        const h = (await sharp(tiles[0]).metadata()).height;
        const strip = await sharp({ create: { width: 150 * 4 + 6, height: h, channels: 3, background: '#ffffff' } })
          .composite(tiles.map((t, i) => ({ input: t, left: i * 152, top: 0 })))
          .jpeg({ quality: 70 })
          .toBuffer();
        out('notice', `IMG ${ENGINE} ${name} ${doll}`, strip.toString('base64'));
      }
      await click(p.getByRole('button', { name: 'Volver al inicio' }));
      await W(400);
    }
    const all = Object.values(results).every((r) => r.ok);
    out(all ? 'notice' : 'error', `Ojos ${ENGINE} ${name}`, JSON.stringify(results));
    if (!all) process.exitCode = 1;
    await ctx.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
