import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CHARACTERS } from '../src/data/characters';
import { createRegistry, K, keyOf } from '../src/engine/assets';
import { Doll } from '../src/engine/Doll';
import { buildInventory, inventoryStatus, MASK_NAMES, USED_MASKS } from '../src/engine/inventory';

const P = (k: string, ext = 'webp') => `/x/assets-premium/${k}.${ext}`;

describe('registro de recursos premium', () => {
  it('convierte rutas en claves', () => {
    expect(keyOf('../../assets-premium/items/top-heart-cami.webp')).toBe('items/top-heart-cami');
    expect(keyOf('C:\\a\\assets-premium\\hair\\bob\\front.png')).toBe('hair/bob/front');
    expect(keyOf('/otra/carpeta/x.webp')).toBeNull();
  });

  it('prefiere AVIF > WebP > PNG, aplica variantes por personaje y cajas del .json', () => {
    const r = createRegistry(
      {
        [P('items/a', 'png')]: 'a.png',
        [P('items/a', 'webp')]: 'a.webp',
        [P('items/a@lia')]: 'a-lia.webp',
        [P('items/b')]: 'b.webp',
      },
      { [P('items/b', 'json')]: { box: { x: 0.1, y: 0.2, w: 0.3, h: 0.4 } } },
    );
    expect(r.get('items/a')?.src).toBe('a.webp');
    expect(r.get('items/a', 'lia')?.src).toBe('a-lia.webp');
    expect(r.get('items/a', 'nina')?.src).toBe('a.webp');
    expect(r.get('items/b')?.box).toEqual({ x: 0.1, y: 0.2, w: 0.3, h: 0.4 });
    expect(r.get('items/a')?.box).toEqual({ x: 0, y: 0, w: 1, h: 1 });
    expect(r.has('items/zzz')).toBe(false);
  });
});

describe('motor con arte premium', () => {
  const c = CHARACTERS[0];
  const reg = createRegistry({
    [P(K.body(c.id))]: 'body.webp',
    [P(K.head(c.id))]: 'head.webp',
    [P(K.hairFront('waves-long'))]: 'hf.webp',
    [P(K.hairBack('waves-long'))]: 'hb.webp',
    [P(K.item('top-butterfly-cami'))]: 'top.webp',
    [P(K.mask(c.id, 'lips'))]: 'lips.webp',
  });

  it('usa las capas PNG/WebP cuando existen y el vector como respaldo', () => {
    const { container } = render(<Doll character={c} look={c.defaultLook} registry={reg} />);
    const premiumLayers = [...container.querySelectorAll('[data-premium] ')].map((e) => e.getAttribute('data-layer')).filter(Boolean);
    expect(premiumLayers).toEqual(expect.arrayContaining(['hairBack', 'body', 'top', 'head', 'hairFront']));
    expect(container.querySelector('image[href="top.webp"]')).not.toBeNull();
    // la blusa premium reemplaza a la vectorial; el pantalón sigue siendo vectorial
    expect(container.querySelectorAll('[data-layer="top"]').length).toBe(1);
    expect(container.querySelector('[data-layer="bottom"]:not([data-premium])')).not.toBeNull();
  });

  it('tiñe el pelo con el color elegido y respeta el orden de profundidad', () => {
    const { container } = render(<Doll character={c} look={{ ...c.defaultLook, hair: { style: 'waves-long', color: 'pink' } }} registry={reg} />);
    // mapa de degradado: el color base del rosa (#f08cc0) está en la tabla de cada canal
    expect(container.querySelector('feFuncR')?.getAttribute('table-values') ?? container.querySelector('feFuncR')?.getAttribute('tableValues')).toContain((0xf0 / 255).toFixed(3));
    expect(container.querySelector('feFuncB')?.getAttribute('tableValues') ?? container.querySelector('feFuncB')?.getAttribute('table-values')).toContain((0xc0 / 255).toFixed(3));
    const order = [...container.querySelectorAll('[data-layer]')].map((e) => e.getAttribute('data-layer'));
    expect(order.indexOf('hairBack')).toBeLessThan(order.indexOf('body'));
    expect(order.indexOf('body')).toBeLessThan(order.indexOf('top'));
    expect(order.indexOf('head')).toBeLessThan(order.indexOf('hairFront'));
  });

  it('aplica maquillaje con máscaras sobre la cabeza premium y crea zonas táctiles', () => {
    const look = { ...c.defaultLook, makeup: { lipstick: { productId: 'lip-cherry', color: '#c41c3b', intensity: 1 } } };
    const { container } = render(<Doll character={c} look={look} registry={reg} view="face" onZonePointer={() => {}} />);
    const masked = container.querySelector('[data-layer="makeup"] rect[mask]');
    expect(masked?.getAttribute('fill')).toBe('#c41c3b');
    expect(Number(masked?.getAttribute('opacity'))).toBeCloseTo(0.9);
    // segunda pasada de cobertura del labial
    expect(container.querySelectorAll('[data-layer="makeup"] rect[mask]').length).toBe(2);
    expect(container.querySelector('[data-zone="lips"] ellipse')).not.toBeNull();
    // sin rostro vectorial cuando hay cabeza premium
    expect(container.querySelector('[data-zone="eyes"] circle')).toBeNull();
  });
});

describe('inventario de recursos', () => {
  const inv = buildInventory();
  it('no repite archivos y cubre todas las máscaras que usa el motor', () => {
    expect(new Set(inv.map((e) => e.file)).size).toBe(inv.length);
    for (const m of USED_MASKS) expect(MASK_NAMES).toContain(m);
  });
  it('cuenta lo cargado frente a lo requerido', () => {
    const empty = inventoryStatus(createRegistry({}));
    expect(empty.present).toBe(0);
    expect(empty.required).toBe(inv.filter((e) => e.required).length);
    const one = inventoryStatus(createRegistry({ [P('scenes/wardrobe')]: 'w.webp' }));
    expect(one.present).toBe(1);
  });
});

describe('toques sobre arte premium', () => {
  it('las capas PNG/WebP no capturan toques (las zonas de maquillaje sí)', () => {
    const c = CHARACTERS[0];
    const reg = createRegistry({ [`/x/assets-premium/${K.head(c.id)}.webp`]: 'h.webp', [`/x/assets-premium/${K.hairFront('waves-long')}.webp`]: 'hf.webp' });
    const { container } = render(<Doll character={c} look={c.defaultLook} registry={reg} view="face" onZonePointer={() => {}} />);
    for (const img of container.querySelectorAll('image[data-premium]')) expect((img as SVGElement).style.pointerEvents).toBe('none');
    expect(container.querySelector('[data-zone="lips"] ellipse')).not.toBeNull();
  });
});

describe('uñas sobre manos premium', () => {
  it('la vista de manos tiene zona táctil de uñas y pinta la máscara', () => {
    const c = CHARACTERS[0];
    const reg = createRegistry({ [`/x/assets-premium/${K.hands(c.id)}.webp`]: 'hands.webp', [`/x/assets-premium/${K.nailsMask(c.id)}.webp`]: 'nm.webp' });
    const look = { ...c.defaultLook, makeup: { nails: { productId: 'nail-black-solid', color: '#17111a', variant: 'solid', intensity: 1 } } };
    const { container } = render(<Doll character={c} look={look} registry={reg} view="hands" onZonePointer={() => {}} />);
    expect(container.querySelector('svg')?.getAttribute('viewBox')).toBe('60 584 116 116');
    expect(container.querySelector('[data-zone="nails"] rect[fill-opacity="0"]')).not.toBeNull();
    expect(container.querySelector('[data-layer="nails"] rect[mask]')?.getAttribute('fill')).toBe('#17111a');
  });
});

describe('intensidad del esmalte (color base y diseño)', () => {
  const c = CHARACTERS[0];
  const reg = createRegistry({
    [P(K.hands(c.id))]: 'hands.webp',
    [P(K.nailsMask(c.id))]: 'nm.webp',
    [P(K.nailDesign('stars'))]: 'stars.webp',
  });
  const at = (intensity: number) => {
    const look = { ...c.defaultLook, makeup: { nails: { productId: 'nail-stars', color: '#1d1430', variant: 'stars', intensity } } };
    const { container, unmount } = render(<Doll character={c} look={look} registry={reg} view="hands" />);
    const base = Number(container.querySelector('[data-layer="nails"] rect[mask]')?.getAttribute('opacity'));
    const design = container.querySelector('image[href="stars.webp"]') as SVGElement | null;
    const r = { base, design: Number(design?.style.opacity) };
    unmount();
    return r;
  };

  it('0 % = uña natural, 50 % = parcial, 100 % = diseño completo', () => {
    expect(at(0)).toEqual({ base: 0, design: 0 });
    expect(at(0.5)).toEqual({ base: 0.5, design: 0.5 });
    expect(at(1)).toEqual({ base: 1, design: 1 });
  });
});

