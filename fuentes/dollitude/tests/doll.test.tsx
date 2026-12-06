import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CATALOG } from '../src/data/catalog';
import { CHARACTERS } from '../src/data/characters';
import { HAIR_STYLES } from '../src/data/beauty';
import { Doll } from '../src/engine/Doll';

const layers = (c: HTMLElement) => [...c.querySelectorAll('[data-layer]')].map((e) => e.getAttribute('data-layer'));

describe('motor gráfico por capas', () => {
  it('respeta el orden de superposición', () => {
    const c = CHARACTERS[0];
    const look = { ...c.defaultLook, outfit: { ...c.defaultLook.outfit, glasses: 'glasses-heart', necklace: 'necklace-heart' } };
    const { container } = render(<Doll character={c} look={look} />);
    const order = layers(container);
    const idx = (n: string) => order.indexOf(n);
    ['hairBack', 'bottom', 'top', 'necklace', 'jacket', 'bag', 'earrings', 'hairFront', 'hairAccessory', 'glasses'].forEach((n) => expect(idx(n)).toBeGreaterThanOrEqual(0));
    expect(idx('hairBack')).toBeLessThan(idx('bottom'));
    expect(idx('bottom')).toBeLessThan(idx('top'));
    expect(idx('top')).toBeLessThan(idx('jacket'));
    expect(idx('jacket')).toBeLessThan(idx('bag'));
    expect(idx('earrings')).toBeLessThan(idx('hairFront'));
    expect(idx('hairFront')).toBeLessThan(idx('glasses'));
  });

  it('pantalón ancho va sobre los zapatos; falda debajo de las botas', () => {
    const c = CHARACTERS[0];
    const wide = render(<Doll character={c} look={{ ...c.defaultLook, outfit: { bottom: 'pants-cargo-denim', shoes: 'shoes-platform-black' } }} />);
    const o1 = layers(wide.container);
    expect(o1.indexOf('shoes')).toBeLessThan(o1.indexOf('bottom'));
    const skirt = render(<Doll character={c} look={{ ...c.defaultLook, outfit: { bottom: 'skirt-denim-mini', shoes: 'shoes-knee-pink' } }} />);
    const o2 = layers(skirt.container);
    expect(o2.indexOf('bottom')).toBeLessThan(o2.indexOf('shoes'));
  });

  it('dibuja todas las prendas, peinados y muñecas sin errores', () => {
    for (const ch of CHARACTERS) {
      for (const it of CATALOG) {
        const { container, unmount } = render(<Doll character={ch} look={{ ...ch.defaultLook, outfit: { [it.slot]: it.id } }} />);
        expect(container.querySelector(`[data-layer="${it.slot}"]`)).not.toBeNull();
        unmount();
      }
    }
    for (const h of HAIR_STYLES) {
      const ch = CHARACTERS[1];
      const { container, unmount } = render(<Doll character={ch} look={{ ...ch.defaultLook, hair: { style: h.id, color: 'pink' } }} />);
      expect(container.querySelector('[data-layer="hairFront"]')).not.toBeNull();
      unmount();
    }
  });

  it('los ids de SVG son únicos por muñeca (varias en pantalla)', () => {
    const c = CHARACTERS[2];
    const { container } = render(
      <>
        <Doll character={c} look={c.defaultLook} />
        <Doll character={c} look={c.defaultLook} />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
