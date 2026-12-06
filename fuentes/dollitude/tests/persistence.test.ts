import { beforeEach, describe, expect, it } from 'vitest';
import { clear } from 'idb-keyval';
import { createInitialState, reducer } from '../src/state/game';
import { loadGame, saveGame } from '../src/state/store';

describe('guardado local (IndexedDB)', () => {
  beforeEach(() => clear());

  it('sin partida guardada devuelve el estado inicial', async () => {
    const s = await loadGame();
    expect(s).toEqual(createInitialState());
  });

  it('guarda y recupera compras, looks, favoritos y ajustes', async () => {
    let s = createInitialState();
    s = reducer(s, { type: 'addToCart', line: { kind: 'item', id: 'jacket-moto' } });
    s = reducer(s, { type: 'checkout' });
    s = reducer(s, { type: 'equip', itemId: 'jacket-moto' });
    s = reducer(s, { type: 'saveFavorite', name: 'Rock', id: 'r1', now: 5 });
    s = reducer(s, { type: 'updateSettings', settings: { sound: false } });
    s = reducer(s, { type: 'makeupCheckpoint' });
    await saveGame(s);
    const loaded = await loadGame();
    expect(loaded.owned.items).toContain('jacket-moto');
    expect(loaded.looks.nina.outfit.jacket).toBe('jacket-moto');
    expect(loaded.favorites[0].id).toBe('r1');
    expect(loaded.settings.sound).toBe(false);
    expect(loaded.makeupHistory).toEqual({});
  });
});
