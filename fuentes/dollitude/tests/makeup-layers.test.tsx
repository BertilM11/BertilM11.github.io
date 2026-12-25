/**
 * Regresión 1.1.0 — capas de maquillaje de ojos.
 * En 1.0.2, al aplicar un delineador después de una sombra, la sombra dejaba de verse.
 * Estas pruebas fijan que sombras, delineadores y pestañas son capas independientes:
 * cada producto solo sustituye a otro de su misma categoría, cada capa conserva su
 * intensidad, el orden de dibujo es estable y Deshacer, Quitar, Limpiar todo, Look original,
 * favoritos y el guardado conservan todas las capas.
 */
import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { clear } from 'idb-keyval';
import { CHARACTERS } from '../src/data/characters';
import { createRegistry, K } from '../src/engine/assets';
import { Doll, multiplyHex } from '../src/engine/Doll';
import { createInitialState, migrate, reducer, type GameState } from '../src/state/game';
import { loadGame, saveGame } from '../src/state/store';

type Action = Parameters<typeof reducer>[1];
const run = (s: GameState, ...actions: Action[]) => actions.reduce(reducer, s);
const look = (s: GameState) => s.looks[s.activeCharacter];
const EYE_PRODUCTS = ['shadow-pink', 'shadow-teal', 'liner-wing', 'liner-cat', 'liner-smoky', 'lash-natural', 'lash-drama'];

/** Estado con los productos de ojos comprados y el rostro limpio. */
function eyeKit(character = 'nina'): GameState {
  let s = run(createInitialState(), { type: 'selectCharacter', id: character } as Action);
  for (const id of EYE_PRODUCTS) s = run(s, { type: 'addToCart', line: { kind: 'makeup', id } });
  return run(s, { type: 'checkout' }, { type: 'clearMakeup' });
}
/** Aplica como lo hace el estudio: punto de control + producto. */
const apply = (productId: string, intensity: number): Action[] => [{ type: 'makeupCheckpoint' }, { type: 'applyMakeup', productId, intensity }];
const eyes = (s: GameState) => {
  const m = look(s).makeup;
  return { eyeshadow: m.eyeshadow?.productId, eyeliner: m.eyeliner?.productId, lashes: m.lashes?.productId };
};

describe('capas de ojos independientes (estado)', () => {
  for (const c of CHARACTERS) {
    it(`${c.name}: sombra + delineador + pestañas conviven en cualquier orden`, () => {
      const orders = [
        ['shadow-pink', 'liner-wing', 'lash-drama'],
        ['liner-cat', 'shadow-pink', 'lash-natural'],
        ['lash-drama', 'liner-smoky', 'shadow-teal'],
      ];
      for (const order of orders) {
        const s = run(eyeKit(c.id), ...order.flatMap((id) => apply(id, 0.6)));
        expect(Object.values(eyes(s)).sort()).toEqual([...order].sort());
      }
    });
  }

  it('un producto solo sustituye a otro de su misma categoría', () => {
    const s = run(eyeKit(), ...apply('shadow-pink', 0.5), ...apply('liner-wing', 0.7), ...apply('lash-natural', 0.4), ...apply('liner-cat', 0.9));
    expect(eyes(s)).toEqual({ eyeshadow: 'shadow-pink', eyeliner: 'liner-cat', lashes: 'lash-natural' });
    const s2 = run(s, ...apply('shadow-teal', 0.3));
    expect(eyes(s2)).toEqual({ eyeshadow: 'shadow-teal', eyeliner: 'liner-cat', lashes: 'lash-natural' });
  });

  it('cada capa conserva su propia intensidad', () => {
    let s = run(eyeKit(), ...apply('shadow-pink', 0.35), ...apply('liner-wing', 0.8), ...apply('lash-drama', 0.55));
    s = run(s, { type: 'setMakeupIntensity', makeupType: 'eyeliner', intensity: 0.2 });
    const m = look(s).makeup;
    expect([m.eyeshadow?.intensity, m.eyeliner?.intensity, m.lashes?.intensity]).toEqual([0.35, 0.2, 0.55]);
  });

  it('Deshacer, Quitar, Limpiar todo y Look original respetan las demás capas', () => {
    const s = run(eyeKit(), ...apply('shadow-pink', 0.5), ...apply('liner-wing', 0.7), ...apply('lash-drama', 0.6));
    // Deshacer quita solo el último paso
    const undone = run(s, { type: 'undoMakeup' });
    expect(eyes(undone)).toEqual({ eyeshadow: 'shadow-pink', eyeliner: 'liner-wing', lashes: undefined });
    // Quitar el delineador deja sombra y pestañas
    const removed = run(s, { type: 'removeMakeup', makeupType: 'eyeliner' });
    expect(eyes(removed)).toEqual({ eyeshadow: 'shadow-pink', eyeliner: undefined, lashes: 'lash-drama' });
    expect(eyes(run(removed, { type: 'undoMakeup' }))).toEqual(eyes(s));
    // Limpiar todo y deshacer recupera las tres capas con su intensidad
    const cleared = run(s, { type: 'clearMakeup' });
    expect(look(cleared).makeup).toEqual({});
    expect(look(run(cleared, { type: 'undoMakeup' })).makeup).toEqual(look(s).makeup);
    // Look original vuelve al maquillaje por defecto y se puede deshacer
    const original = run(s, { type: 'resetMakeup' });
    expect(look(original).makeup).toEqual(CHARACTERS[0].defaultLook.makeup);
    expect(look(run(original, { type: 'undoMakeup' })).makeup).toEqual(look(s).makeup);
  });

  it('favoritos guardan y recuperan todas las capas', () => {
    const s = run(eyeKit('vera'), ...apply('shadow-pink', 0.45), ...apply('liner-smoky', 0.65), ...apply('lash-natural', 0.75));
    const saved = run(s, { type: 'saveFavorite', name: 'Ojos', id: 'f-ojos', now: 1 }, { type: 'clearMakeup' }, { type: 'selectCharacter', id: 'nina' } as Action);
    const back = run(saved, { type: 'applyFavorite', id: 'f-ojos' });
    expect(back.activeCharacter).toBe('vera');
    expect(look(back).makeup).toEqual(look(s).makeup);
  });
});

describe('capas de ojos (guardado y actualización)', () => {
  beforeEach(() => clear());

  it('guardar y recargar conserva sombra, delineador y pestañas', async () => {
    const s = run(eyeKit('sofi'), ...apply('shadow-teal', 0.3), ...apply('liner-cat', 0.9), ...apply('lash-drama', 0.5));
    await saveGame(s);
    const loaded = await loadGame();
    expect(loaded.looks.sofi.makeup).toEqual(look(s).makeup);
  });

  it('una partida de 1.0.2 con las tres capas se carga igual en 1.1.0', () => {
    const s = run(eyeKit('lia'), ...apply('shadow-pink', 0.5), ...apply('liner-wing', 0.7), ...apply('lash-natural', 0.4));
    const json = JSON.parse(JSON.stringify(s));
    const migrated = migrate(json);
    expect(migrated.looks.lia.makeup).toEqual(look(s).makeup);
    expect(migrated.owned.makeup).toEqual(expect.arrayContaining(EYE_PRODUCTS));
  });
});

describe('capas de ojos (dibujo)', () => {
  const P = (k: string) => `/x/assets-premium/${k}.webp`;
  const files: Record<string, string> = {};
  for (const c of CHARACTERS) {
    files[P(K.head(c.id))] = `head-${c.id}.webp`;
    for (const m of ['eyeshadow', 'eyeliner-wing', 'eyeliner-cat', 'eyeliner-smoky', 'lashes-natural', 'lashes-drama']) files[P(K.mask(c.id, m))] = `${c.id}-${m}.webp`;
  }
  const reg = createRegistry(files);
  const LID: Record<string, string> = { nina: '#ab6c55', lia: '#ba8870', vera: '#b07a62', sofi: '#895237' };

  it('multiplica colores como el modo «multiplicar»', () => {
    expect(multiplyHex('#ffffff', '#f088be')).toBe('#f088be');
    expect(multiplyHex('#000000', '#f088be')).toBe('#000000');
    expect(multiplyHex('#bf7d64', '#f088be')).toBe('#b4434b');
  });

  for (const c of CHARACTERS) {
    it(`${c.name}: dibuja las tres capas, cada una con su máscara, color e intensidad, en orden`, () => {
      const makeup = {
        eyeshadow: { productId: 'shadow-pink', color: '#f088be', variant: 'shimmer', intensity: 0.6 },
        eyeliner: { productId: 'liner-smoky', color: '#2a1a26', variant: 'smoky', intensity: 0.7 },
        lashes: { productId: 'lash-drama', color: '#0b0508', variant: 'drama', intensity: 0.5 },
      };
      const { container } = render(<Doll character={c} look={{ ...c.defaultLook, makeup }} registry={reg} view="face" onZonePointer={() => {}} />);
      const layers = [...container.querySelectorAll('[data-layer="makeup"] rect[mask]')];
      const pick = (root: ParentNode, t: string) => root.querySelector(`[data-layer="makeup-${t}"] rect[mask]`);
      const shadow = pick(container, 'eyeshadow');
      const liner = pick(container, 'eyeliner');
      const lashes = pick(container, 'lashes');
      expect(shadow && liner && lashes).toBeTruthy();
      // la sombra lleva su color multiplicado por el tono del párpado; delineador y pestañas, el suyo
      expect(shadow!.getAttribute('fill')).toBe(multiplyHex(LID[c.id], '#f088be'));
      expect(liner!.getAttribute('fill')).toBe('#2a1a26');
      expect(lashes!.getAttribute('fill')).toBe('#0b0508');
      // ninguna capa de ojos depende de mix-blend-mode (causa de la desaparición en iPhone)
      for (const t of ['eyeshadow', 'eyeliner', 'lashes']) {
        expect((container.querySelector(`[data-layer="makeup-${t}"]`) as HTMLElement).style.mixBlendMode).toBe('normal');
      }
      // máscaras distintas para cada capa
      const masks = [shadow, liner, lashes].map((r) => r!.getAttribute('mask'));
      expect(new Set(masks).size).toBe(3);
      for (const m of masks) expect(container.querySelector(`mask[id="${m!.slice(5, -1)}"]`)).not.toBeNull();
      // orden: sombra debajo, luego delineador y pestañas encima
      expect(layers.indexOf(shadow!)).toBeLessThan(layers.indexOf(liner!));
      expect(layers.indexOf(liner!)).toBeLessThan(layers.indexOf(lashes!));
      // cada capa con su propia opacidad (que depende de su intensidad)
      const op = (r: Element) => Number(r.getAttribute('opacity'));
      expect(op(shadow!)).toBeGreaterThan(0);
      expect(op(liner!)).toBeGreaterThan(0);
      expect(op(lashes!)).toBeGreaterThan(0);
      const lower = render(<Doll character={c} look={{ ...c.defaultLook, makeup: { ...makeup, eyeliner: { ...makeup.eyeliner, intensity: 0.1 } } }} registry={reg} view="face" onZonePointer={() => {}} />);
      const linerLow = pick(lower.container, 'eyeliner')!;
      const shadowSame = pick(lower.container, 'eyeshadow')!;
      expect(op(linerLow)).toBeLessThan(op(liner!));
      expect(op(shadowSame)).toBeCloseTo(op(shadow!));
    });
  }
});
