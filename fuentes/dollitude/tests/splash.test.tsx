/**
 * Regresión 1.1.1 — portada en iPhone: las muñecas a veces no aparecían (todas, algunas o
 * ninguna). Fija que las cuatro se decodifican antes de mostrarse, que aparecen juntas, que
 * un fallo de carga se reintenta y que nunca se quedan ocultas, y que la sombra va en la
 * imagen y el balanceo en la caja (sin filtro animado).
 */
import { act, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Splash, SPLASH_DECODE_TIMEOUT_MS } from '../src/screens/Splash';

type Decoder = (src: string) => Promise<void>;
function mockImages(decode: Decoder) {
  const requested: string[] = [];
  class FakeImage {
    src = '';
    decode() {
      requested.push(this.src);
      return decode(this.src);
    }
  }
  vi.stubGlobal('Image', FakeImage);
  return requested;
}
const dolls = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>('.splash-doll')];
const flush = () => act(async () => {
  for (let i = 0; i < 5; i++) await Promise.resolve();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('portada: muñecas prerenderizadas', () => {
  it('las cuatro se muestran juntas cuando terminan de decodificarse', async () => {
    const pending: Array<() => void> = [];
    mockImages(() => new Promise<void>((res) => pending.push(res)));
    const { container } = render(<Splash ready onStart={() => {}} />);
    expect(dolls(container)).toHaveLength(4);
    expect(dolls(container).every((d) => d.hidden)).toBe(true);
    await flush();
    pending.slice(0, 3).forEach((r) => r());
    await flush();
    // con 3 de 4 listas, todavía ninguna (nunca una portada a medias)
    expect(dolls(container).every((d) => d.hidden)).toBe(true);
    pending[3]();
    await flush();
    expect(dolls(container).every((d) => !d.hidden)).toBe(true);
  });

  it('si una imagen falla, la vuelve a pedir sin la caché', async () => {
    const requested = mockImages((src) => (src.includes('r=') ? Promise.resolve() : src.includes('vera') ? Promise.reject(new Error('x')) : Promise.resolve()));
    const { container } = render(<Splash ready onStart={() => {}} />);
    await flush();
    expect(requested.filter((s) => s.includes('vera'))).toHaveLength(2);
    expect(requested.find((s) => s.includes('vera') && s.includes('r='))).toBeTruthy();
    expect(dolls(container).every((d) => !d.hidden)).toBe(true);
  });

  it('nunca se quedan ocultas: tras el tiempo máximo se muestran igualmente', async () => {
    vi.useFakeTimers();
    mockImages(() => new Promise<void>(() => {}));
    const { container } = render(<Splash ready onStart={() => {}} />);
    expect(dolls(container).every((d) => d.hidden)).toBe(true);
    await act(async () => {
      vi.advanceTimersByTime(SPLASH_DECODE_TIMEOUT_MS);
    });
    expect(dolls(container).every((d) => !d.hidden)).toBe(true);
  });

  it('la sombra va en la imagen y el balanceo en la caja', () => {
    mockImages(() => Promise.resolve());
    const { container } = render(<Splash ready onStart={() => {}} />);
    const box = container.querySelector('.splash-static')!;
    expect(box.classList.contains('splash-sway')).toBe(true);
    expect(box.classList.contains('doll-animated')).toBe(false);
    expect(container.querySelector('.splash-img')!.classList.contains('doll-body')).toBe(false);
    const css = ['global.css', 'game.css'].map((f) => readFileSync(join(__dirname, '../src/styles', f), 'utf8')).join('\n');
    // ningún filtro sobre la caja animada de la portada
    expect(css).not.toMatch(/\.splash-static[^{]*\{[^}]*filter/);
    expect(css).toMatch(/\.splash-doll \.splash-img[^{]*\{[^}]*filter/);
    expect(css).toMatch(/\.splash-sway\s*\{[^}]*animation: idle/);
  });
});
