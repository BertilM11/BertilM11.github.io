import type { ClothingItem, Fabric, Slot, StoreId } from './types';

/**
 * Catálogo inicial (reducido) de prendas y accesorios.
 * Cada entrada es un diseño distinto o una variación de color/estilo declarada.
 */

type Def = [
  id: string,
  name: string,
  slot: Slot,
  category: string,
  price: number,
  color: string,
  fabric: Fabric,
  shape: string,
  params?: Record<string, number | string | boolean>,
  accent?: string,
];

const STORE_BY_SLOT: Record<Slot, StoreId> = {
  top: 'fashion',
  bottom: 'fashion',
  dress: 'fashion',
  jacket: 'fashion',
  shoes: 'shoes',
  bag: 'accessories',
  glasses: 'accessories',
  earrings: 'accessories',
  necklace: 'accessories',
  bracelet: 'accessories',
  hairAccessory: 'accessories',
  belt: 'accessories',
};

const DEFS: Def[] = [
  /* ---- Blusas ---- */
  ['top-butterfly-cami', 'Cami Butterfly Noir', 'top', 'Blusas', 120, '#1c1219', 'glitter', 'top', { straps: true, neck: 'sweetheart', hem: 476, motif: 'butterfly' }, '#ff7bc4'],
  ['top-heart-cami', 'Cami Heart Candy', 'top', 'Blusas', 110, '#f37fb7', 'satin', 'top', { straps: true, neck: 'straight', hem: 478, motif: 'heart' }, '#ffd1e8'],
  ['top-star-tank', 'Tank Rock Star', 'top', 'Blusas', 100, '#151116', 'solid', 'top', { neck: 'scoop', hem: 486, motif: 'star' }, '#ff6fb5'],
  ['top-leopard-corset', 'Corset Leopardo', 'top', 'Blusas', 160, '#c99257', 'leopard', 'top', { straps: true, neck: 'sweetheart', hem: 490, detail: 'lace' }, '#3a2214'],
  ['top-baby-tee', 'Baby Tee Glitter', 'top', 'Blusas', 90, '#f6dbe9', 'glitter', 'top', { neck: 'round', sleeves: 'short', hem: 480, motif: 'rhinestones' }, '#d985b5'],
  ['top-lilac-puff', 'Top Lila Puff', 'top', 'Blusas', 130, '#bfa2e6', 'satin', 'top', { neck: 'v', sleeves: 'puff', hem: 476 }],
  ['top-chrome-halter', 'Top Chrome Liquid', 'top', 'Blusas', 180, '#cfc8dc', 'chrome', 'top', { straps: true, neck: 'v', hem: 470, detail: 'chain' }],
  ['top-knit-long', 'Crop Tejido Rosé', 'top', 'Blusas', 140, '#e89cc0', 'knit', 'top', { neck: 'high', sleeves: 'long', hem: 488 }],
  /* ---- Pantalones ---- */
  ['pants-cargo-denim', 'Cargo Denim Y2K', 'bottom', 'Pantalones', 190, '#4f6388', 'denim', 'pants', { fit: 'wide', cargo: true }, '#d7b46a'],
  ['pants-cargo-black', 'Cargo Rock Chains', 'bottom', 'Pantalones', 210, '#1b1820', 'denim', 'pants', { fit: 'wide', cargo: true, chains: true, motif: 'star' }, '#f0e6ee'],
  ['pants-flare-pink', 'Flare Rosa Satín', 'bottom', 'Pantalones', 170, '#f08cbf', 'satin', 'pants', { fit: 'flare' }],
  ['pants-skinny-leather', 'Skinny Leather', 'bottom', 'Pantalones', 200, '#2b1a25', 'leather', 'pants', { fit: 'skinny', hem: 900, ease: 1 }],
  ['pants-straight-light', 'Jeans Ice Wash', 'bottom', 'Pantalones', 160, '#8aa3c9', 'denim', 'pants', { fit: 'straight' }, '#f2e6c9'],
  /* ---- Faldas ---- */
  ['skirt-pleated-pink', 'Mini Plisada Glam', 'bottom', 'Faldas', 140, '#f48dc0', 'glitter', 'skirt', { pleats: true, hem: 648, flare: 18 }, '#fff'],
  ['skirt-olive-utility', 'Mini Utility Oliva', 'bottom', 'Faldas', 120, '#6b6a45', 'solid', 'skirt', { hem: 646, flare: 8, detail: 'utility' }],
  ['skirt-plaid', 'Mini Tartán Mora', 'bottom', 'Faldas', 130, '#5b2e58', 'plaid', 'skirt', { pleats: true, hem: 652, flare: 16 }, '#ff8ccf'],
  ['skirt-denim-mini', 'Mini Denim', 'bottom', 'Faldas', 110, '#5a73a0', 'denim', 'skirt', { hem: 640, flare: 6 }],
  /* ---- Vestidos ---- */
  ['dress-slip-satin', 'Slip Dress Champagne', 'dress', 'Vestidos', 260, '#e9c9b6', 'satin', 'dress', { hem: 720, flare: 22 }],
  ['dress-star-bodycon', 'Bodycon Star Night', 'dress', 'Vestidos', 240, '#1c1530', 'stars', 'dress', { hem: 662, flare: 6, strapless: true }, '#e7c3ff'],
  ['dress-babydoll', 'Babydoll Bubblegum', 'dress', 'Vestidos', 220, '#ffa6cf', 'solid', 'dress', { hem: 660, flare: 34, empire: true, waist: 470 }, '#fff0f7'],
  ['dress-glitter-mini', 'Mini Disco Glitter', 'dress', 'Vestidos', 280, '#b07ad8', 'glitter', 'dress', { hem: 668, flare: 14, neck: 'v' }, '#ffe2ff'],
  /* ---- Chaquetas ---- */
  ['jacket-fur-pink', 'Fur Crop Rosa', 'jacket', 'Chaquetas', 320, '#f2a1c9', 'fur', 'jacket', { style: 'fur', ease: 16, hem: 508 }],
  ['jacket-fur-black', 'Fur Crop Noir', 'jacket', 'Chaquetas', 320, '#231b20', 'fur', 'jacket', { style: 'fur', ease: 16, hem: 508 }],
  ['jacket-moto', 'Moto Leather', 'jacket', 'Chaquetas', 300, '#1d1419', 'leather', 'jacket', { style: 'moto', ease: 6, hem: 500 }],
  ['jacket-denim', 'Denim Crop', 'jacket', 'Chaquetas', 230, '#5d77a6', 'denim', 'jacket', { style: 'denim', ease: 7, hem: 492 }, '#e9c37a'],
  ['jacket-bomber-lilac', 'Bomber Satín Lila', 'jacket', 'Chaquetas', 260, '#b79be0', 'satin', 'jacket', { style: 'bomber', ease: 9, hem: 500 }, '#6b3f8d'],
  /* ---- Zapatos ---- */
  ['shoes-platform-black', 'Plataformas Noir', 'shoes', 'Plataformas', 260, '#1e1418', 'leather', 'shoe', { kind: 'boot', top: 862, sole: 30, buckles: true }],
  ['shoes-boots-white', 'Botas Buckle Blancas', 'shoes', 'Botas', 290, '#f4ecee', 'leather', 'shoe', { kind: 'boot', top: 800, sole: 30, buckles: true, warmers: true }],
  ['shoes-boots-black-warm', 'Botas Noir + Calentadores', 'shoes', 'Botas', 290, '#22171d', 'leather', 'shoe', { kind: 'boot', top: 820, sole: 28, buckles: true, warmers: true, metal: 'gold' }],
  ['shoes-knee-pink', 'Botas Altas Rosa Charol', 'shoes', 'Botas', 310, '#e25aa0', 'leather', 'shoe', { kind: 'boot', top: 780, sole: 18 }],
  ['shoes-sneaker-chunky', 'Sneakers Chunky', 'shoes', 'Tenis', 180, '#f7f2f5', 'solid', 'shoe', { kind: 'sneaker', sole: 20 }, '#e86aa9'],
  ['shoes-sneaker-lilac', 'Sneakers Lila Glow', 'shoes', 'Tenis', 190, '#c4a8f0', 'solid', 'shoe', { kind: 'sneaker', sole: 22 }, '#ffffff'],
  ['shoes-heels-chrome', 'Tacones Chrome', 'shoes', 'Tacones', 240, '#d9d3e3', 'chrome', 'shoe', { kind: 'heel' }],
  ['shoes-heels-pink', 'Tacones Strappy Rosa', 'shoes', 'Tacones', 220, '#f06fb0', 'satin', 'shoe', { kind: 'heel' }],
  ['shoes-maryjane', 'Mary Jane Plataforma', 'shoes', 'Plataformas', 230, '#2a1b2e', 'leather', 'shoe', { kind: 'maryjane', top: 896, sole: 24 }],
  /* ---- Bolsos ---- */
  ['bag-baguette-pink', 'Baguette Rosa', 'bag', 'Bolsos', 200, '#f39cc6', 'leather', 'bag', { shape: 'baguette' }, 'chrome'],
  ['bag-baguette-cream', 'Baguette Crema', 'bag', 'Bolsos', 200, '#efe2d2', 'leather', 'bag', { shape: 'baguette' }, 'gold'],
  ['bag-baguette-black', 'Baguette Noir', 'bag', 'Bolsos', 200, '#1f171c', 'leather', 'bag', { shape: 'baguette' }, 'gold'],
  ['bag-heart-chrome', 'Bolso Corazón Chrome', 'bag', 'Bolsos', 240, '#d4cde0', 'chrome', 'bag', { shape: 'heart' }, 'chrome'],
  ['bag-tote-glitter', 'Tote Glitter', 'bag', 'Bolsos', 180, '#c88ee0', 'glitter', 'bag', { shape: 'tote' }, 'chrome'],
  /* ---- Lentes ---- */
  ['glasses-cat-pink', 'Cat-Eye Rosa', 'glasses', 'Lentes', 140, '#f37fb7', 'solid', 'glasses', { shape: 'cat' }, '#7a2156'],
  ['glasses-cat-pink-head', 'Cat-Eye Rosa (en la cabeza)', 'glasses', 'Lentes', 140, '#f37fb7', 'solid', 'glasses', { shape: 'cat', onHead: true }, '#e98bbf'],
  ['glasses-heart', 'Lentes Corazón', 'glasses', 'Lentes', 150, '#d8336f', 'solid', 'glasses', { shape: 'heart' }, '#ff8fb8'],
  ['glasses-round-chrome', 'Redondos Chrome', 'glasses', 'Lentes', 160, '#bdb6c9', 'solid', 'glasses', { shape: 'round' }, '#4b3a66'],
  /* ---- Joyería ---- */
  ['earrings-hoops-gold', 'Aros Dorados XL', 'earrings', 'Joyería', 120, '#e8b84a', 'solid', 'earrings', { shape: 'hoop', size: 24 }, 'gold'],
  ['earrings-hoops-silver', 'Aros Plateados XL', 'earrings', 'Joyería', 120, '#d6d0de', 'solid', 'earrings', { shape: 'hoop', size: 24 }, 'chrome'],
  ['earrings-stars', 'Estrellas Chrome', 'earrings', 'Joyería', 90, '#ff7bc4', 'solid', 'earrings', { shape: 'star' }, 'chrome'],
  ['earrings-drops', 'Gotas Rosé', 'earrings', 'Joyería', 110, '#f37fb7', 'solid', 'earrings', { shape: 'drop' }, 'gold'],
  ['necklace-heart', 'Collar Corazón', 'necklace', 'Joyería', 130, '#f05fa6', 'solid', 'necklace', { shape: 'chain' }, 'chrome'],
  ['necklace-choker', 'Choker Terciopelo', 'necklace', 'Joyería', 80, '#1b1318', 'solid', 'necklace', { shape: 'choker' }, 'chrome'],
  ['necklace-pearls', 'Perlas Clásicas', 'necklace', 'Joyería', 150, '#fbf4ee', 'solid', 'necklace', { shape: 'pearls' }],
  ['bracelet-bangles', 'Pulseras Doradas', 'bracelet', 'Joyería', 90, '#e8b84a', 'solid', 'bracelet', {}, 'gold'],
  ['bracelet-studded', 'Brazaletes Rock', 'bracelet', 'Joyería', 100, '#1b1318', 'solid', 'bracelet', { studded: true }, 'chrome'],
  /* ---- Accesorios ---- */
  ['hair-clips-gold', 'Pasadores Dorados', 'hairAccessory', 'Accesorios', 70, '#ffffff', 'solid', 'hairAccessory', { shape: 'clips' }, 'gold'],
  ['hair-star-clip', 'Pinza Estrella', 'hairAccessory', 'Accesorios', 80, '#b9b2c6', 'solid', 'hairAccessory', { shape: 'star' }, 'chrome'],
  ['hair-headband-pink', 'Diadema Rosa', 'hairAccessory', 'Accesorios', 70, '#f37fb7', 'solid', 'hairAccessory', { shape: 'headband' }],
  ['belt-studded', 'Cinturón Tachas', 'belt', 'Accesorios', 110, '#211820', 'solid', 'belt', { studs: true }, 'chrome'],
  ['belt-brown-gold', 'Cinturón Café Oro', 'belt', 'Accesorios', 100, '#4a2c1f', 'solid', 'belt', { studs: false }, 'gold'],
];

export const CATALOG: ClothingItem[] = DEFS.map(([id, name, slot, category, price, color, fabric, shape, params, accent]) => ({
  id,
  name,
  slot,
  category,
  store: STORE_BY_SLOT[slot],
  price,
  paint: { color, fabric, accent: accent && !['gold', 'chrome'].includes(accent) ? accent : accent },
  art: { kind: 'vector', shape, params },
}));

export const ITEM_BY_ID: Record<string, ClothingItem> = Object.fromEntries(CATALOG.map((i) => [i.id, i]));

export const WARDROBE_TABS: Array<{ id: string; label: string; slots: Slot[]; icon: string }> = [
  { id: 'tops', label: 'Blusas', slots: ['top'], icon: 'top' },
  { id: 'bottoms', label: 'Pantalones y faldas', slots: ['bottom'], icon: 'pants' },
  { id: 'dresses', label: 'Vestidos', slots: ['dress'], icon: 'dress' },
  { id: 'jackets', label: 'Chaquetas', slots: ['jacket'], icon: 'jacket' },
  { id: 'shoes', label: 'Zapatos', slots: ['shoes'], icon: 'shoe' },
  { id: 'bags', label: 'Bolsos', slots: ['bag'], icon: 'bag' },
  { id: 'jewelry', label: 'Joyería', slots: ['earrings', 'necklace', 'bracelet'], icon: 'jewel' },
  { id: 'extras', label: 'Lentes y accesorios', slots: ['glasses', 'hairAccessory', 'belt'], icon: 'glasses' },
];
