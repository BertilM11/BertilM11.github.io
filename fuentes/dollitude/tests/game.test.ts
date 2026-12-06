import { describe, expect, it } from 'vitest';
import { createInitialState, migrate, priceOf, reducer, type GameState } from '../src/state/game';

const run = (s: GameState, ...actions: Parameters<typeof reducer>[1][]) => actions.reduce(reducer, s);
const look = (s: GameState) => s.looks[s.activeCharacter];

describe('vestidor', () => {
  it('pone y quita una prenda con el mismo toque', () => {
    const s0 = createInitialState();
    const s1 = run(s0, { type: 'equip', itemId: 'top-heart-cami' });
    expect(look(s1).outfit.top).toBe('top-heart-cami');
    const s2 = run(s1, { type: 'equip', itemId: 'top-heart-cami' });
    expect(look(s2).outfit.top).toBeUndefined();
  });

  it('un vestido reemplaza blusa y pantalón, y viceversa', () => {
    const s = run(createInitialState(), { type: 'equip', itemId: 'dress-babydoll' });
    expect(look(s).outfit.dress).toBe('dress-babydoll');
    expect(look(s).outfit.top).toBeUndefined();
    expect(look(s).outfit.bottom).toBeUndefined();
    const s2 = run(s, { type: 'equip', itemId: 'top-star-tank' });
    expect(look(s2).outfit.dress).toBeUndefined();
    expect(look(s2).outfit.top).toBe('top-star-tank');
  });

  it('no permite usar prendas que no se han comprado', () => {
    const s0 = createInitialState();
    expect(s0.owned.items).not.toContain('dress-glitter-mini');
    const s1 = run(s0, { type: 'equip', itemId: 'dress-glitter-mini' });
    expect(s1).toBe(s0);
  });

  it('quitar todo y restablecer el conjunto', () => {
    const s0 = createInitialState();
    const cleared = run(s0, { type: 'clearOutfit' });
    expect(look(cleared).outfit).toEqual({});
    const restored = run(cleared, { type: 'resetOutfit' });
    expect(look(restored).outfit).toEqual(look(s0).outfit);
  });

  it('cada muñeca conserva su propio look', () => {
    const s = run(createInitialState(), { type: 'clearOutfit' }, { type: 'selectCharacter', id: 'lia' });
    expect(Object.keys(look(s).outfit).length).toBeGreaterThan(0);
    expect(s.looks.nina.outfit).toEqual({});
  });

  it('cambia peinado y color solo si los tiene', () => {
    const s0 = createInitialState();
    const s1 = run(s0, { type: 'setHairStyle', id: 'ponytail-high' }, { type: 'setHairColor', id: 'blonde' });
    expect(look(s1).hair).toEqual({ style: 'ponytail-high', color: 'blonde' });
    const s2 = run(s1, { type: 'setHairStyle', id: 'bob' });
    expect(look(s2).hair.style).toBe('ponytail-high');
  });
});

describe('maquillaje', () => {
  it('aplica, ajusta intensidad, deshace y limpia', () => {
    const s0 = run(createInitialState(), { type: 'clearMakeup' });
    const s1 = run(s0, { type: 'makeupCheckpoint' }, { type: 'applyMakeup', productId: 'lip-cherry', intensity: 0.5 });
    expect(look(s1).makeup.lipstick).toMatchObject({ productId: 'lip-cherry', intensity: 0.5 });
    const s2 = run(s1, { type: 'setMakeupIntensity', makeupType: 'lipstick', intensity: 1.7 });
    expect(look(s2).makeup.lipstick?.intensity).toBe(1);
    const s3 = run(s2, { type: 'undoMakeup' });
    expect(look(s3).makeup.lipstick).toBeUndefined();
    const s4 = run(s2, { type: 'removeMakeup', makeupType: 'lipstick' });
    expect(look(s4).makeup.lipstick).toBeUndefined();
    const s5 = run(s4, { type: 'undoMakeup' });
    expect(look(s5).makeup.lipstick?.productId).toBe('lip-cherry');
  });

  it('restablece el maquillaje original del personaje', () => {
    const s0 = createInitialState();
    const s = run(s0, { type: 'clearMakeup' }, { type: 'resetMakeup' });
    expect(look(s).makeup).toEqual(look(s0).makeup);
  });

  it('ignora productos no comprados', () => {
    const s0 = createInitialState();
    expect(run(s0, { type: 'applyMakeup', productId: 'nail-stars', intensity: 1 })).toBe(s0);
  });
});

describe('compras', () => {
  it('carrito sin duplicados ni productos propios, compra y uso inmediato', () => {
    const s0 = createInitialState();
    const s1 = run(
      s0,
      { type: 'addToCart', line: { kind: 'item', id: 'dress-glitter-mini' } },
      { type: 'addToCart', line: { kind: 'item', id: 'dress-glitter-mini' } },
      { type: 'addToCart', line: { kind: 'item', id: 'top-heart-cami' } },
      { type: 'addToCart', line: { kind: 'makeup', id: 'nail-stars' } },
      { type: 'addToCart', line: { kind: 'hairStyle', id: 'bob' } },
      { type: 'addToCart', line: { kind: 'hairColor', id: 'pink' } },
    );
    expect(s1.cart).toHaveLength(4);
    const total = s1.cart.reduce((a, l) => a + priceOf(l), 0);
    const s2 = run(s1, { type: 'checkout' });
    expect(s2.cart).toEqual([]);
    expect(s2.owned.items).toContain('dress-glitter-mini');
    expect(s2.owned.makeup).toContain('nail-stars');
    expect(s2.stats).toMatchObject({ purchases: 1, itemsBought: 4, spent: total });
    const s3 = run(
      s2,
      { type: 'equip', itemId: 'dress-glitter-mini' },
      { type: 'applyMakeup', productId: 'nail-stars', intensity: 1 },
      { type: 'setHairStyle', id: 'bob' },
      { type: 'setHairColor', id: 'pink' },
    );
    expect(look(s3).outfit.dress).toBe('dress-glitter-mini');
    expect(look(s3).makeup.nails?.productId).toBe('nail-stars');
    expect(look(s3).hair).toEqual({ style: 'bob', color: 'pink' });
  });

  it('quitar del carrito y comprar con carrito vacío no hace nada', () => {
    const s0 = createInitialState();
    const line = { kind: 'item' as const, id: 'pants-flare-pink' };
    const s1 = run(s0, { type: 'addToCart', line }, { type: 'removeFromCart', line });
    expect(s1.cart).toEqual([]);
    expect(run(s1, { type: 'checkout' })).toBe(s1);
  });
});

describe('favoritos', () => {
  it('guarda, renombra, aplica y elimina un conjunto', () => {
    const s0 = createInitialState();
    const s1 = run(s0, { type: 'saveFavorite', name: '  Noche rosa  ', id: 'f1', now: 1 });
    expect(s1.favorites[0]).toMatchObject({ id: 'f1', name: 'Noche rosa', characterId: 'nina' });
    const s2 = run(s1, { type: 'clearOutfit' }, { type: 'selectCharacter', id: 'vera' }, { type: 'applyFavorite', id: 'f1' });
    expect(s2.activeCharacter).toBe('nina');
    expect(s2.looks.nina.outfit).toEqual(s0.looks.nina.outfit);
    const s3 = run(s2, { type: 'renameFavorite', id: 'f1', name: 'Gala' });
    expect(s3.favorites[0].name).toBe('Gala');
    expect(run(s3, { type: 'deleteFavorite', id: 'f1' }).favorites).toEqual([]);
  });
});

describe('migración de partidas', () => {
  it('tolera datos vacíos o corruptos', () => {
    expect(migrate(null).activeCharacter).toBe('nina');
    expect(migrate('basura').owned.items.length).toBeGreaterThan(0);
  });
  it('descarta ids desconocidos y conserva lo válido', () => {
    const base = createInitialState();
    const m = migrate({
      ...base,
      activeCharacter: 'sofi',
      looks: { ...base.looks, sofi: { ...base.looks.sofi, outfit: { top: 'no-existe', shoes: 'shoes-heels-pink' } } },
      owned: { ...base.owned, items: [...base.owned.items, 'shoes-heels-pink', 'fantasma'] },
    });
    expect(m.activeCharacter).toBe('sofi');
    expect(m.looks.sofi.outfit).toEqual({ shoes: 'shoes-heels-pink' });
    expect(m.owned.items).toContain('shoes-heels-pink');
    expect(m.owned.items).not.toContain('fantasma');
  });
});
