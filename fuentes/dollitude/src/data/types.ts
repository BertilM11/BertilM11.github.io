/** Tipos centrales del juego. */

export type Slot =
  | 'top'
  | 'bottom'
  | 'dress'
  | 'jacket'
  | 'shoes'
  | 'bag'
  | 'glasses'
  | 'earrings'
  | 'necklace'
  | 'bracelet'
  | 'hairAccessory'
  | 'belt';

export type StoreId = 'fashion' | 'shoes' | 'beauty' | 'accessories';

/** Patrones/texturas disponibles para prendas (definidos en <PatternDefs/>). */
export type Fabric =
  | 'solid'
  | 'denim'
  | 'glitter'
  | 'leopard'
  | 'satin'
  | 'leather'
  | 'fur'
  | 'stars'
  | 'plaid'
  | 'knit'
  | 'chrome';

export interface Paint {
  color: string;
  fabric?: Fabric;
  /** Color secundario: estampados, costuras, herrajes. */
  accent?: string;
}

/**
 * Arte de un objeto. `vector` usa los generadores procedurales del motor;
 * `raster` permite sustituirlo por una capa PNG/WebP transparente anclada
 * en el lienzo de 400x1000 (ver ASSETS_REQUIRED.md).
 */
export type ItemArt =
  | { kind: 'vector'; shape: string; params?: Record<string, number | string | boolean> }
  | { kind: 'raster'; src: string; x: number; y: number; w: number; h: number };

export interface ClothingItem {
  id: string;
  name: string;
  slot: Slot;
  category: string;
  store: StoreId;
  price: number;
  paint: Paint;
  art: ItemArt;
  tags?: string[];
}

export type HairStyleId = string;

export interface HairStyle {
  id: HairStyleId;
  name: string;
  price: number;
  shape: string;
}

export interface HairColor {
  id: string;
  name: string;
  base: string;
  shade: string;
  shine: string;
  price: number;
}

export type MakeupType =
  | 'lipstick'
  | 'gloss'
  | 'eyeshadow'
  | 'eyeliner'
  | 'lashes'
  | 'blush'
  | 'highlighter'
  | 'brows'
  | 'nails';

export interface MakeupProduct {
  id: string;
  name: string;
  type: MakeupType;
  color: string;
  /** Estilo de delineado, volumen de pestañas o diseño de uñas. */
  variant?: string;
  price: number;
}

export interface MakeupLayer {
  productId: string;
  color: string;
  variant?: string;
  intensity: number; // 0..1
}

export type MakeupState = Partial<Record<MakeupType, MakeupLayer>>;

export type Outfit = Partial<Record<Slot, string>>;

export interface HairState {
  style: HairStyleId;
  color: string;
}

export interface CharacterLook {
  outfit: Outfit;
  hair: HairState;
  makeup: MakeupState;
}

export interface FaceTraits {
  skin: string;
  skinShade: string;
  skinLight: string;
  iris: string;
  lipBase: string;
  browColor: string;
  /** Ajustes sutiles de rasgos para que cada muñeca tenga rostro propio. */
  eyeTilt: number; // grados
  eyeScale: number;
  lipScale: number;
  freckles?: boolean;
  beautyMark?: 'eye' | 'cheek' | 'lip';
}

export interface Character {
  id: string;
  name: string;
  style: string;
  personality: string;
  tagline: string;
  face: FaceTraits;
  defaultLook: CharacterLook;
}

export interface FavoriteOutfit {
  id: string;
  name: string;
  characterId: string;
  look: CharacterLook;
  createdAt: number;
}

export interface Settings {
  sound: boolean;
  volume: number;
  reducedMotion: boolean;
  sparkles: boolean;
}
