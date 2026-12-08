/**
 * Regresión móvil (1.0.1): WebKit en iPhone cerraba la pestaña porque la portada pedía
 * 76 capas de 1600 × 4000 a la vez (≈1,87 GB decodificados). Estas pruebas fijan los
 * presupuestos de memoria y el uso de los recursos derivados.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CHARACTERS } from '../src/data/characters';
import { CATALOG } from '../src/data/catalog';
import { HAIR_STYLES } from '../src/data/beauty';
import { K } from '../src/engine/assets';
import { Doll } from '../src/engine/Doll';
import { original, registryFor } from '../src/engine/premium';
import { ItemThumb } from '../src/components/Thumbs';
import { Splash } from '../src/screens/Splash';

const ROOT = join(__dirname, '..');
interface Derived { archivo: string; origen: string; sha256_origen?: string; ancho: number; alto: number }
const MANIFEST: { derivados: Derived[] } = JSON.parse(readFileSync(join(ROOT, 'assets-derived/MANIFEST.json'), 'utf8'));
const DIMS = new Map(MANIFEST.derivados.map((d) => [d.archivo, d]));
const ORIGINAL_BYTES = 1600 * 4000 * 4; // 24,4 MiB por capa original decodificada
const MiB = 1024 * 1024;

/** Bytes RGBA que hay que decodificar para las imágenes de un contenedor. */
function decodedBytes(container: HTMLElement): number {
  const srcs = new Set([...container.querySelectorAll('image, img')].map((e) => e.getAttribute('href') ?? e.getAttribute('src') ?? ''));
  let total = 0;
  for (const s of srcs) {
    const d = DIMS.get(s.replace(/^\//, ''));
    // los escenarios miden 2560 × 1440; cualquier otro original cuenta como capa completa
    total += d ? d.ancho * d.alto * 4 : s.includes('/scenes/') ? 2560 * 1440 * 4 : ORIGINAL_BYTES;
  }
  return total;
}

describe('recursos derivados para móviles', () => {
  it('el perfil móvil usa capas ligeras para el cuerpo entero y el escritorio, los originales', () => {
    const m = registryFor('full', 'auto', 'movil').get(K.body('nina'))!;
    expect(m.src).toContain('assets-derived/m/');
    expect(m.box.h).toBeLessThan(1); // recortada a su contenido, con su caja
    expect(registryFor('full', 'auto', 'escritorio').get(K.body('nina'))!.src).toContain('assets-premium/');
  });

  it('los primeros planos del rostro y las manos usan recortes a resolución original', () => {
    expect(registryFor('face', 'close', 'movil').get(K.head('vera'))!.src).toContain('assets-derived/face/');
    expect(registryFor('hands', 'close', 'movil').get(K.hands('sofi'))!.src).toContain('assets-derived/hands/');
    const face = MANIFEST.derivados.find((d) => d.archivo === 'assets-derived/face/characters/vera/head.webp')!;
    const light = MANIFEST.derivados.find((d) => d.archivo === 'assets-derived/m/characters/vera/head.webp')!;
    expect(face.ancho).toBeGreaterThan(light.ancho * 2); // 4 px por unidad frente a 1,6
  });

  it('cada capa original de la muñeca tiene su variante ligera', () => {
    const layers = original.keys().filter((k) => !k.startsWith('scenes/'));
    expect(layers.length).toBe(149);
    for (const k of layers) expect(DIMS.has(`assets-derived/m/${k}.webp`), k).toBe(true);
  });

  it('los derivados salen de los originales actuales, que siguen intactos', () => {
    const checked = new Set<string>();
    for (const d of MANIFEST.derivados) {
      if (!d.sha256_origen || checked.has(d.origen)) continue;
      checked.add(d.origen);
      expect(createHash('sha256').update(readFileSync(join(ROOT, d.origen))).digest('hex'), d.origen).toBe(d.sha256_origen);
    }
    expect(checked.size).toBe(149);
  });
});

describe('presupuestos de memoria en móviles', () => {
  it('la portada usa cuatro imágenes prerenderizadas y ninguna capa SVG', () => {
    const { container } = render(<Splash ready onStart={() => {}} />);
    expect(container.querySelectorAll('.splash-doll image').length).toBe(0);
    const imgs = [...container.querySelectorAll('.splash-img')].map((i) => i.getAttribute('src'));
    expect(imgs).toHaveLength(4);
    imgs.forEach((s) => expect(s).toContain('assets-derived/splash/'));
    expect(decodedBytes(container)).toBeLessThan(48 * MiB); // con el fondo; antes ≈1 870 MiB
  });

  it('una muñeca de cuerpo entero con cualquier look inicial cabe en menos de 40 MiB', () => {
    for (const c of CHARACTERS) {
      const { container, unmount } = render(<Doll character={c} look={c.defaultLook} registry={registryFor('full', 'auto', 'movil')} />);
      expect(container.querySelectorAll('image').length).toBeGreaterThan(5);
      expect(decodedBytes(container), c.id).toBeLessThan(40 * MiB);
      unmount();
    }
  });

  it('el primer plano del rostro cabe en menos de 80 MiB', () => {
    for (const c of CHARACTERS) {
      const { container, unmount } = render(<Doll character={c} look={c.defaultLook} view="face" registry={registryFor('face', 'close', 'movil')} />);
      expect(decodedBytes(container), c.id).toBeLessThan(80 * MiB);
      unmount();
    }
  });

  it('las 58 miniaturas de prendas son imágenes derivadas ligeras', () => {
    const { container } = render(
      <div>
        {CATALOG.map((it) => (
          <ItemThumb key={it.id} item={it} />
        ))}
      </div>,
    );
    const imgs = [...container.querySelectorAll('img')];
    expect(imgs).toHaveLength(58);
    imgs.forEach((i) => expect(i.getAttribute('src')).toContain('assets-derived/thumbs/items/'));
    expect(decodedBytes(container)).toBeLessThan(30 * MiB); // antes 58 × 24,4 MiB
  });

  it('las miniaturas de peinados usan capas ligeras en todos los perfiles', () => {
    const reg = registryFor('portrait', 'thumb', 'escritorio');
    for (const s of HAIR_STYLES) expect(reg.get(K.hairFront(s.id))!.src).toContain('assets-derived/m/');
  });
});
