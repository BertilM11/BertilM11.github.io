#!/usr/bin/env node
/**
 * Prueba de humo en WebKit (Playwright) con emulación de iPhone, iPad y Safari de escritorio.
 * Recorre todas las pantallas, comprueba que la página no se cierra ni lanza errores y que en
 * los perfiles móviles no se decodifica ninguna capa original de 1600 × 4000.
 *
 * NO sustituye a una prueba en un iPhone físico: WebKit en Linux no aplica el límite de
 * memoria de iOS. Uso: npm run build && node scripts/webkit-smoke.mjs  (lo ejecuta la CI).
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';
import { devices, webkit } from 'playwright';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.BASE_PATH || '/dollitude/';
const server = await preview({ root: ROOT, base: BASE, logLevel: 'warn', preview: { port: 4392, strictPort: true } });
const URL = `http://localhost:4392${BASE}`;
const PROFILES = [
  ['iPhone 13', devices['iPhone 13'], 'movil'],
  ['iPad Pro 11', devices['iPad Pro 11'], 'movil'],
  ['Safari escritorio', devices['Desktop Safari'], 'escritorio'],
];
const notice = (t, m) => console.log(`::notice title=${t}::${m}`);
const fail = (t, m) => {
  console.log(`::error title=${t}::${m}`);
  process.exitCode = 1;
};

const browser = await webkit.launch();
try {
  for (const [name, device, expected] of PROFILES) {
    const ctx = await browser.newContext({ ...device });
    const p = await ctx.newPage();
    const errors = [];
    let crashed = false;
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('crash', () => (crashed = true));
    const click = (l) => l.evaluate((e) => e.click());
    const back = () => click(p.getByRole('button', { name: 'Volver al inicio' }));
    const huge = () => p.evaluate(async () => {
      const srcs = [...new Set([...document.querySelectorAll('image, img')].map((e) => e.getAttribute('href') || e.getAttribute('src')).filter(Boolean))];
      const dims = await Promise.all(srcs.map((s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i.naturalWidth * i.naturalHeight); i.onerror = () => r(0); i.src = s; })));
      return { capas: srcs.length, originales: dims.filter((d) => d >= 1600 * 4000).length, MiB: Math.round(dims.reduce((a, d) => a + d * 4, 0) / 1048576) };
    });
    const visit = async (label, fn) => {
      await fn();
      await p.waitForTimeout(1200);
      const h = await huge();
      if (expected === 'movil' && h.originales > 0) fail(`${name} · ${label}`, `${h.originales} capas originales de 1600×4000 decodificadas en móvil`);
      return `${label} ${h.MiB} MiB`;
    };
    const log = [];
    await p.goto(URL);
    await p.waitForFunction(() => !document.querySelector('.btn-play')?.disabled, null, { timeout: 60000 });
    const perfil = await p.evaluate(() => (document.querySelector('.splash-img') ? 'prerender' : 'svg'));
    // 1.1.1: la portada muestra siempre las cuatro muñecas (en iPhone a veces faltaban)
    let portadas = 0;
    if (perfil === 'prerender') {
      for (let i = 0; i < 5; i++) {
        if (i) await p.reload();
        const cond = () => {
          const ds = [...document.querySelectorAll('.splash-doll')];
          return ds.length === 4 && ds.every((d) => !d.hidden && d.getBoundingClientRect().height > 50 && d.querySelector('img')?.complete && d.querySelector('img').naturalWidth > 0);
        };
        let why = '';
        let ok = false;
        // la recarga única del service worker (1.0.1) puede cortar la espera: se reintenta
        for (let t = 0; t < 3 && !ok; t++) {
          ok = await p.waitForFunction(cond, null, { timeout: 15000 }).then(() => true, (e) => ((why = e.message.split('\n')[0]), false));
        }
        const estado = await p
          .evaluate(() => [...document.querySelectorAll('.splash-doll')].map((d) => `${d.hidden ? 'oculta' : 'visible'} ${Math.round(d.getBoundingClientRect().height)}px ${d.querySelector('img')?.complete ? 'completa' : 'cargando'} ${d.querySelector('img')?.naturalWidth}`).join(', '))
          .catch(() => '?');
        if (!ok) {
          const pagina = await p
            .evaluate(() => `${location.pathname}${location.search} ${document.readyState} raíz=${document.getElementById('root')?.childElementCount ?? '-'} splash=${document.querySelectorAll('.splash').length} sw=${!!navigator.serviceWorker?.controller} texto="${document.body.innerText.replace(/\s+/g, ' ').slice(0, 120)}"`)
            .catch((e) => e.message.slice(0, 100));
          why += ` · ${pagina}`;
          const shot = await p.screenshot({ type: 'jpeg', quality: 50, scale: 'css' }).catch(() => null);
          if (shot) console.log(`PORTADAIMG ${name.replace(/ /g, '_')}_${i + 1} ${shot.toString('base64')}`);
        }
        if (ok) portadas++;
        else fail(`${name} · portada`, `carga ${i + 1}: no se ven las cuatro muñecas (${why}) [${estado}]`);
      }
      await p.waitForFunction(() => !document.querySelector('.btn-play')?.disabled, null, { timeout: 60000 });
    }
    log.push(await visit('portada', async () => {}));
    log.push(await visit('menú', () => p.getByRole('button', { name: /JUGAR/ }).click()));
    log.push(await visit('personajes', () => click(p.getByRole('button', { name: /Personajes/ }))));
    await back();
    log.push(await visit('vestidor', () => click(p.getByRole('button', { name: 'Vestidor', exact: true }))));
    log.push(await visit('peinados', () => click(p.getByRole('button', { name: 'Peinados', exact: true }))));
    await back();
    log.push(await visit('maquillaje', () => click(p.getByRole('button', { name: 'Maquillaje', exact: true }))));
    log.push(await visit('uñas', () => click(p.getByRole('button', { name: 'Uñas', exact: true }))));
    await back();
    log.push(await visit('centro comercial', () => click(p.getByRole('button', { name: 'Compras', exact: true }))));
    for (const s of ['Fashion Boutique', 'Shoe Store', 'Beauty Studio', 'Accessories Store']) {
      log.push(await visit(s, () => click(p.locator('.storefront', { hasText: s }))));
      await back();
    }
    await back();
    log.push(await visit('favoritos', () => click(p.getByRole('button', { name: /Favoritos/ }))));
    await back();
    // varias vueltas seguidas (sesión prolongada)
    for (let i = 0; i < 5; i++) {
      for (const b of ['Vestidor', 'Maquillaje', 'Compras']) {
        await click(p.getByRole('button', { name: b, exact: true }));
        await p.waitForTimeout(600);
        await back();
      }
    }
    if (crashed) fail(name, 'la página se cerró (crash)');
    if (errors.length) fail(name, `errores de JavaScript: ${errors.join(' | ')}`);
    if (!crashed && !errors.length) notice(`WebKit ${name}`, `portada=${perfil} (4 muñecas en ${portadas}/5 cargas); ${log.join('; ')}; 15 vueltas sin errores`);
    await ctx.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
