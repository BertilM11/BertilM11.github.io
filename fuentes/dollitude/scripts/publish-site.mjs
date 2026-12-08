#!/usr/bin/env node
/**
 * Compila con base /dollitude/ y publica en ../../dollitude/ (GitHub Pages).
 *
 * 1.0.2: conserva los archivos que necesita la versión INMEDIATAMENTE anterior (sus scripts,
 * estilos e imágenes, buscados a partir de su index.html). GitHub Pages permite guardar en
 * caché el index.html hasta 10 minutos; un navegador sin service worker o una página abierta
 * durante el cambio podría pedir archivos de la versión anterior y quedarse en blanco si ya
 * no existieran. Los nombres llevan huella, así que no se mezclan con los nuevos, y solo se
 * guarda una versión hacia atrás para que el repositorio no crezca sin límite.
 */
import { execSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = join(ROOT, '..', '..', 'dollitude');

execSync('vite build', { cwd: ROOT, stdio: 'inherit', env: { ...process.env, BASE_PATH: '/dollitude/' } });

let kept = 0;
if (existsSync(join(SITE, 'index.html'))) {
  const prevAssets = new Set(readdirSync(join(SITE, 'assets')));
  const needed = new Set();
  const queue = [readFileSync(join(SITE, 'index.html'), 'utf8')];
  while (queue.length) {
    for (const m of queue.pop().matchAll(/assets\/([\w.-]+\.(?:js|css|webp|png|svg|woff2))/g)) {
      const f = m[1];
      if (!prevAssets.has(f) || needed.has(f)) continue;
      needed.add(f);
      if (/\.(js|css)$/.test(f)) queue.push(readFileSync(join(SITE, 'assets', f), 'utf8'));
    }
  }
  for (const f of needed) {
    if (!existsSync(join(DIST, 'assets', f))) {
      copyFileSync(join(SITE, 'assets', f), join(DIST, 'assets', f));
      kept++;
    }
  }
}
rmSync(SITE, { recursive: true, force: true });
cpSync(DIST, SITE, { recursive: true });
console.log(`Publicado en ${SITE} (${kept} archivos de la versión anterior conservados).`);
