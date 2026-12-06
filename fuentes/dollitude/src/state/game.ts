import { HAIR_COLORS, HAIR_STYLES, MAKEUP_BY_ID, MAKEUP_PRODUCTS } from '../data/beauty';
import { CATALOG, ITEM_BY_ID } from '../data/catalog';
import { CHARACTERS, CHARACTER_BY_ID } from '../data/characters';
import type { CharacterLook, FavoriteOutfit, MakeupState, MakeupType, Settings, Slot } from '../data/types';

/**
 * Estado del juego y reductor puro (sin efectos), para poder probarlo aislado.
 * La persistencia en IndexedDB vive en store.tsx.
 */

export const SAVE_VERSION = 1;
const UNDO_LIMIT = 30;

export type CartKind = 'item' | 'hairStyle' | 'hairColor' | 'makeup';
export interface CartLine {
  kind: CartKind;
  id: string;
}

export interface Owned {
  items: string[];
  hairStyles: string[];
  hairColors: string[];
  makeup: string[];
}

export interface GameState {
  version: number;
  activeCharacter: string;
  looks: Record<string, CharacterLook>;
  owned: Owned;
  favorites: FavoriteOutfit[];
  cart: CartLine[];
  settings: Settings;
  makeupHistory: Record<string, MakeupState[]>;
  stats: { purchases: number; itemsBought: number; spent: number };
}

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

export function priceOf(line: CartLine): number {
  switch (line.kind) {
    case 'item':
      return ITEM_BY_ID[line.id]?.price ?? 0;
    case 'hairStyle':
      return HAIR_STYLES.find((h) => h.id === line.id)?.price ?? 0;
    case 'hairColor':
      return HAIR_COLORS.find((h) => h.id === line.id)?.price ?? 0;
    case 'makeup':
      return MAKEUP_BY_ID[line.id]?.price ?? 0;
  }
}

export function isOwned(state: GameState, line: CartLine): boolean {
  const key = ({ item: 'items', hairStyle: 'hairStyles', hairColor: 'hairColors', makeup: 'makeup' } as const)[line.kind];
  return state.owned[key].includes(line.id);
}

export function createInitialState(): GameState {
  const items = new Set<string>();
  const hairStyles = new Set<string>();
  const hairColors = new Set<string>();
  const makeup = new Set<string>();
  const looks: Record<string, CharacterLook> = {};
  for (const c of CHARACTERS) {
    looks[c.id] = clone(c.defaultLook);
    Object.values(c.defaultLook.outfit).forEach((id) => id && items.add(id));
    hairStyles.add(c.defaultLook.hair.style);
    hairColors.add(c.defaultLook.hair.color);
    Object.values(c.defaultLook.makeup).forEach((m) => m && makeup.add(m.productId));
  }
  // pequeño kit inicial para validar todas las mecánicas
  ['shoes-sneaker-chunky', 'dress-babydoll', 'necklace-choker'].forEach((i) => items.add(i));
  ['lip-cherry', 'shadow-lilac', 'brow-brown', 'hl-pearl'].forEach((m) => makeup.add(m));
  return {
    version: SAVE_VERSION,
    activeCharacter: CHARACTERS[0].id,
    looks,
    owned: { items: [...items], hairStyles: [...hairStyles], hairColors: [...hairColors], makeup: [...makeup] },
    favorites: [],
    cart: [],
    settings: { sound: true, volume: 0.6, reducedMotion: false, sparkles: true },
    makeupHistory: {},
    stats: { purchases: 0, itemsBought: 0, spent: 0 },
  };
}

/** Une una partida guardada con el estado por defecto (tolerante a versiones viejas o datos corruptos). */
export function migrate(saved: unknown): GameState {
  const base = createInitialState();
  if (!saved || typeof saved !== 'object') return base;
  const s = saved as Partial<GameState>;
  const validIds = new Set(CATALOG.map((i) => i.id));
  const looks = { ...base.looks };
  for (const c of CHARACTERS) {
    const l = s.looks?.[c.id];
    if (l && typeof l === 'object' && l.hair && l.outfit) {
      const outfit = Object.fromEntries(Object.entries(l.outfit).filter(([, v]) => typeof v === 'string' && validIds.has(v)));
      looks[c.id] = { hair: { ...base.looks[c.id].hair, ...l.hair }, outfit, makeup: l.makeup ?? {} };
    }
  }
  const uniq = (a: unknown, b: string[]) => [...new Set([...b, ...(Array.isArray(a) ? a.filter((x): x is string => typeof x === 'string') : [])])];
  return {
    ...base,
    activeCharacter: s.activeCharacter && CHARACTER_BY_ID[s.activeCharacter] ? s.activeCharacter : base.activeCharacter,
    looks,
    owned: {
      items: uniq(s.owned?.items, base.owned.items).filter((id) => validIds.has(id)),
      hairStyles: uniq(s.owned?.hairStyles, base.owned.hairStyles),
      hairColors: uniq(s.owned?.hairColors, base.owned.hairColors),
      makeup: uniq(s.owned?.makeup, base.owned.makeup).filter((id) => MAKEUP_BY_ID[id]),
    },
    favorites: Array.isArray(s.favorites) ? s.favorites.filter((f) => f && CHARACTER_BY_ID[f.characterId]) : [],
    cart: Array.isArray(s.cart) ? s.cart : [],
    settings: { ...base.settings, ...(s.settings ?? {}) },
    makeupHistory: {},
    stats: { ...base.stats, ...(s.stats ?? {}) },
  };
}

export type Action =
  | { type: 'hydrate'; state: GameState }
  | { type: 'selectCharacter'; id: string }
  | { type: 'equip'; itemId: string }
  | { type: 'unequip'; slot: Slot }
  | { type: 'resetOutfit' }
  | { type: 'clearOutfit' }
  | { type: 'setHairStyle'; id: string }
  | { type: 'setHairColor'; id: string }
  | { type: 'makeupCheckpoint' }
  | { type: 'applyMakeup'; productId: string; intensity: number }
  | { type: 'setMakeupIntensity'; makeupType: MakeupType; intensity: number }
  | { type: 'removeMakeup'; makeupType: MakeupType }
  | { type: 'clearMakeup' }
  | { type: 'resetMakeup' }
  | { type: 'undoMakeup' }
  | { type: 'addToCart'; line: CartLine }
  | { type: 'removeFromCart'; line: CartLine }
  | { type: 'clearCart' }
  | { type: 'checkout' }
  | { type: 'saveFavorite'; name: string; id?: string; now?: number }
  | { type: 'applyFavorite'; id: string }
  | { type: 'deleteFavorite'; id: string }
  | { type: 'renameFavorite'; id: string; name: string }
  | { type: 'updateSettings'; settings: Partial<Settings> }
  | { type: 'resetAll' };

function updateLook(state: GameState, fn: (look: CharacterLook) => CharacterLook): GameState {
  const id = state.activeCharacter;
  return { ...state, looks: { ...state.looks, [id]: fn(state.looks[id]) } };
}

function pushHistory(state: GameState): GameState {
  const id = state.activeCharacter;
  const hist = [...(state.makeupHistory[id] ?? []), clone(state.looks[id].makeup)].slice(-UNDO_LIMIT);
  return { ...state, makeupHistory: { ...state.makeupHistory, [id]: hist } };
}

const sameLine = (a: CartLine, b: CartLine) => a.kind === b.kind && a.id === b.id;

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'hydrate':
      return action.state;
    case 'selectCharacter':
      return CHARACTER_BY_ID[action.id] ? { ...state, activeCharacter: action.id } : state;
    case 'equip': {
      const item = ITEM_BY_ID[action.itemId];
      if (!item || !state.owned.items.includes(item.id)) return state;
      return updateLook(state, (look) => {
        const outfit = { ...look.outfit };
        if (outfit[item.slot] === item.id) {
          delete outfit[item.slot];
          return { ...look, outfit };
        }
        outfit[item.slot] = item.id;
        if (item.slot === 'dress') {
          delete outfit.top;
          delete outfit.bottom;
        }
        if (item.slot === 'top' || item.slot === 'bottom') delete outfit.dress;
        return { ...look, outfit };
      });
    }
    case 'unequip':
      return updateLook(state, (look) => {
        const outfit = { ...look.outfit };
        delete outfit[action.slot];
        return { ...look, outfit };
      });
    case 'resetOutfit':
      return updateLook(state, (look) => ({ ...look, outfit: clone(CHARACTER_BY_ID[state.activeCharacter].defaultLook.outfit) }));
    case 'clearOutfit':
      return updateLook(state, (look) => ({ ...look, outfit: {} }));
    case 'setHairStyle':
      if (!state.owned.hairStyles.includes(action.id)) return state;
      return updateLook(state, (look) => ({ ...look, hair: { ...look.hair, style: action.id } }));
    case 'setHairColor':
      if (!state.owned.hairColors.includes(action.id)) return state;
      return updateLook(state, (look) => ({ ...look, hair: { ...look.hair, color: action.id } }));
    case 'makeupCheckpoint':
      return pushHistory(state);
    case 'applyMakeup': {
      const p = MAKEUP_BY_ID[action.productId];
      if (!p || !state.owned.makeup.includes(p.id)) return state;
      const intensity = Math.max(0, Math.min(1, action.intensity));
      return updateLook(state, (look) => ({
        ...look,
        makeup: { ...look.makeup, [p.type]: { productId: p.id, color: p.color, variant: p.variant, intensity } },
      }));
    }
    case 'setMakeupIntensity':
      return updateLook(state, (look) => {
        const layer = look.makeup[action.makeupType];
        if (!layer) return look;
        return { ...look, makeup: { ...look.makeup, [action.makeupType]: { ...layer, intensity: Math.max(0, Math.min(1, action.intensity)) } } };
      });
    case 'removeMakeup': {
      const s = pushHistory(state);
      return updateLook(s, (look) => {
        const makeup = { ...look.makeup };
        delete makeup[action.makeupType];
        return { ...look, makeup };
      });
    }
    case 'clearMakeup':
      return updateLook(pushHistory(state), (look) => ({ ...look, makeup: {} }));
    case 'resetMakeup':
      return updateLook(pushHistory(state), (look) => ({ ...look, makeup: clone(CHARACTER_BY_ID[state.activeCharacter].defaultLook.makeup) }));
    case 'undoMakeup': {
      const id = state.activeCharacter;
      const hist = state.makeupHistory[id] ?? [];
      if (!hist.length) return state;
      const prev = hist[hist.length - 1];
      const next = updateLook(state, (look) => ({ ...look, makeup: prev }));
      return { ...next, makeupHistory: { ...state.makeupHistory, [id]: hist.slice(0, -1) } };
    }
    case 'addToCart':
      if (isOwned(state, action.line) || state.cart.some((l) => sameLine(l, action.line))) return state;
      return { ...state, cart: [...state.cart, action.line] };
    case 'removeFromCart':
      return { ...state, cart: state.cart.filter((l) => !sameLine(l, action.line)) };
    case 'clearCart':
      return { ...state, cart: [] };
    case 'checkout': {
      if (!state.cart.length) return state;
      const owned: Owned = {
        items: [...state.owned.items],
        hairStyles: [...state.owned.hairStyles],
        hairColors: [...state.owned.hairColors],
        makeup: [...state.owned.makeup],
      };
      let spent = 0;
      for (const line of state.cart) {
        const key = ({ item: 'items', hairStyle: 'hairStyles', hairColor: 'hairColors', makeup: 'makeup' } as const)[line.kind];
        if (!owned[key].includes(line.id)) owned[key].push(line.id);
        spent += priceOf(line);
      }
      return {
        ...state,
        owned,
        cart: [],
        stats: { purchases: state.stats.purchases + 1, itemsBought: state.stats.itemsBought + state.cart.length, spent: state.stats.spent + spent },
      };
    }
    case 'saveFavorite': {
      const fav: FavoriteOutfit = {
        id: action.id ?? `fav-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        name: action.name.trim().slice(0, 40) || 'Mi look',
        characterId: state.activeCharacter,
        look: clone(state.looks[state.activeCharacter]),
        createdAt: action.now ?? Date.now(),
      };
      return { ...state, favorites: [fav, ...state.favorites] };
    }
    case 'applyFavorite': {
      const fav = state.favorites.find((f) => f.id === action.id);
      if (!fav) return state;
      return { ...state, activeCharacter: fav.characterId, looks: { ...state.looks, [fav.characterId]: clone(fav.look) } };
    }
    case 'deleteFavorite':
      return { ...state, favorites: state.favorites.filter((f) => f.id !== action.id) };
    case 'renameFavorite':
      return { ...state, favorites: state.favorites.map((f) => (f.id === action.id ? { ...f, name: action.name.trim().slice(0, 40) || f.name } : f)) };
    case 'updateSettings':
      return { ...state, settings: { ...state.settings, ...action.settings } };
    case 'resetAll':
      return createInitialState();
    default:
      return state;
  }
}

export const ALL_PRODUCTS_COUNT = {
  clothing: CATALOG.length,
  hairStyles: HAIR_STYLES.length,
  hairColors: HAIR_COLORS.length,
  makeup: MAKEUP_PRODUCTS.length,
};
