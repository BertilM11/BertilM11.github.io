import type { HairColor, HairStyle, MakeupProduct, MakeupType } from './types';

export const HAIR_STYLES: HairStyle[] = [
  { id: 'waves-long', name: 'Ondas largas de lado', price: 0, shape: 'waves-long' },
  { id: 'ponytail-high', name: 'Coleta alta voluminosa', price: 0, shape: 'ponytail-high' },
  { id: 'straight-long', name: 'Lacio largo raya al medio', price: 0, shape: 'straight-long' },
  { id: 'curls-long', name: 'Rizos largos con trencitas', price: 0, shape: 'curls-long' },
  { id: 'bob', name: 'Bob pulido', price: 150, shape: 'bob' },
  { id: 'bangs-long', name: 'Flequillo recto largo', price: 160, shape: 'bangs-long' },
  { id: 'space-buns', name: 'Space buns', price: 170, shape: 'space-buns' },
  { id: 'braids-twin', name: 'Trenzas dobles', price: 170, shape: 'braids-twin' },
  { id: 'half-up', name: 'Semirecogido ondulado', price: 160, shape: 'half-up' },
  { id: 'sleek-bun', name: 'Moño alto sleek', price: 150, shape: 'sleek-bun' },
];

export const HAIR_COLORS: HairColor[] = [
  { id: 'chestnut', name: 'Castaño chocolate', base: '#6b3b22', shade: '#3c1c0f', shine: '#b0724a', price: 0 },
  { id: 'blonde', name: 'Rubio miel', base: '#e2c27f', shade: '#a9844a', shine: '#fff1c8', price: 0 },
  { id: 'black', name: 'Negro azabache', base: '#1c1418', shade: '#060406', shine: '#5a4a58', price: 0 },
  { id: 'espresso', name: 'Espresso', base: '#4a2616', shade: '#230f07', shine: '#8a5232', price: 0 },
  { id: 'pink', name: 'Rosa chicle', base: '#f08cc0', shade: '#b0457f', shine: '#ffd3ea', price: 120 },
  { id: 'lilac', name: 'Lila holográfico', base: '#b79be3', shade: '#7656a8', shine: '#efe3ff', price: 120 },
  { id: 'platinum', name: 'Platinado', base: '#ece6dd', shade: '#b1a89c', shine: '#ffffff', price: 120 },
  { id: 'cherry', name: 'Rojo cereza', base: '#8f1f33', shade: '#4d0b19', shine: '#d65a70', price: 120 },
];

export const HAIR_STYLE_BY_ID = Object.fromEntries(HAIR_STYLES.map((h) => [h.id, h]));
export const HAIR_COLOR_BY_ID = Object.fromEntries(HAIR_COLORS.map((h) => [h.id, h]));

type MP = [id: string, name: string, type: MakeupType, color: string, price: number, variant?: string];

const P: MP[] = [
  // Labiales
  ['lip-bubblegum', 'Labial Bubblegum', 'lipstick', '#e9579a', 60],
  ['lip-mauve', 'Labial Mauve Doll', 'lipstick', '#b4607a', 60],
  ['lip-nude', 'Labial Nude Glam', 'lipstick', '#c98a7d', 60],
  ['lip-berry', 'Labial Berry Rock', 'lipstick', '#7d1f45', 60],
  ['lip-cherry', 'Labial Cereza', 'lipstick', '#c41c3b', 60],
  ['lip-lilac', 'Labial Lila Y2K', 'lipstick', '#a36cc4', 60],
  // Gloss
  ['gloss-clear', 'Gloss Cristal', 'gloss', '#ffffff', 50],
  ['gloss-pink', 'Gloss Rosa Holo', 'gloss', '#ff9ccf', 50],
  ['gloss-gold', 'Gloss Champagne', 'gloss', '#f3d39a', 50],
  // Sombras
  ['shadow-pink', 'Sombra Rosa Glitter', 'eyeshadow', '#f088be', 70, 'shimmer'],
  ['shadow-lilac', 'Sombra Lila', 'eyeshadow', '#a882d8', 70],
  ['shadow-bronze', 'Sombra Bronce', 'eyeshadow', '#a8673a', 70, 'shimmer'],
  ['shadow-smoky', 'Sombra Smoky', 'eyeshadow', '#3b2b3a', 70],
  ['shadow-gold', 'Sombra Oro', 'eyeshadow', '#d9a948', 70, 'shimmer'],
  ['shadow-teal', 'Sombra Aqua', 'eyeshadow', '#3fa5a8', 70],
  // Delineadores
  ['liner-wing', 'Delineado Ala Clásica', 'eyeliner', '#150b12', 55, 'wing'],
  ['liner-cat', 'Delineado Cat-Eye', 'eyeliner', '#150b12', 55, 'cat'],
  ['liner-smoky', 'Delineado Ahumado', 'eyeliner', '#2a1a26', 55, 'smoky'],
  ['liner-pink', 'Delineado Rosa Neón', 'eyeliner', '#ff4fa7', 55, 'wing'],
  // Pestañas
  ['lash-natural', 'Pestañas Naturales', 'lashes', '#140a10', 45, 'natural'],
  ['lash-volume', 'Pestañas Volumen', 'lashes', '#140a10', 45, 'volume'],
  ['lash-drama', 'Pestañas Drama Doll', 'lashes', '#0b0508', 45, 'drama'],
  // Rubor
  ['blush-pink', 'Rubor Rosa', 'blush', '#f27aa8', 50],
  ['blush-peach', 'Rubor Durazno', 'blush', '#f2a07a', 50],
  ['blush-berry', 'Rubor Berry', 'blush', '#c24c78', 50],
  ['blush-coral', 'Rubor Coral', 'blush', '#ff7c6b', 50],
  // Iluminador
  ['hl-pearl', 'Iluminador Perla', 'highlighter', '#ffffff', 55],
  ['hl-gold', 'Iluminador Dorado', 'highlighter', '#ffe2a0', 55],
  ['hl-rose', 'Iluminador Rosé', 'highlighter', '#ffd3ea', 55],
  // Cejas
  ['brow-brown', 'Cejas Castaño', 'brows', '#4a2a1c', 40],
  ['brow-black', 'Cejas Negro', 'brows', '#120a0e', 40],
  ['brow-blonde', 'Cejas Rubio', 'brows', '#a07b4c', 40],
  // Uñas
  ['nail-pink-solid', 'Esmalte Rosa Barbie', 'nails', '#f15ba6', 40, 'solid'],
  ['nail-black-solid', 'Esmalte Noir', 'nails', '#17111a', 40, 'solid'],
  ['nail-french', 'Francesa Clásica', 'nails', '#f6d9e2', 45, 'french'],
  ['nail-chrome', 'Chrome Espejo', 'nails', '#d9d2e6', 50, 'chrome'],
  ['nail-glitter', 'Glitter Lila', 'nails', '#b48ae0', 50, 'glitter'],
  ['nail-stars', 'Estrellitas', 'nails', '#1d1430', 55, 'stars'],
  ['nail-hearts', 'Corazones', 'nails', '#ffc1dc', 55, 'hearts'],
  ['nail-leopard', 'Leopardo', 'nails', '#d9a066', 55, 'leopard'],
];

export const MAKEUP_PRODUCTS: MakeupProduct[] = P.map(([id, name, type, color, price, variant]) => ({ id, name, type, color, price, variant }));
export const MAKEUP_BY_ID: Record<string, MakeupProduct> = Object.fromEntries(MAKEUP_PRODUCTS.map((m) => [m.id, m]));

export const MAKEUP_TOOLS: Array<{ type: MakeupType; label: string; zone: 'lips' | 'eyes' | 'cheeks' | 'brows' | 'nails' }> = [
  { type: 'lipstick', label: 'Labial', zone: 'lips' },
  { type: 'gloss', label: 'Gloss', zone: 'lips' },
  { type: 'eyeshadow', label: 'Sombras', zone: 'eyes' },
  { type: 'eyeliner', label: 'Delineador', zone: 'eyes' },
  { type: 'lashes', label: 'Pestañas', zone: 'eyes' },
  { type: 'blush', label: 'Rubor', zone: 'cheeks' },
  { type: 'highlighter', label: 'Iluminador', zone: 'cheeks' },
  { type: 'brows', label: 'Cejas', zone: 'brows' },
  { type: 'nails', label: 'Uñas', zone: 'nails' },
];
