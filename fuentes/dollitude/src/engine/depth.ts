/**
 * Profundidad de cada capa (menor = más atrás). Es la fuente de verdad del
 * orden de superposición, tanto para arte premium como para el vectorial.
 */
export const DEPTH = {
  hairBack: 10,
  itemBack: 15, // parte trasera de chaquetas/bolsos (opcional)
  body: 20,
  basics: 30,
  shoesUnder: 40, // con pantalón ancho/recto/acampanado
  bottom: 50,
  shoesOver: 55, // con falda, vestido o pantalón ajustado
  top: 60,
  dress: 62,
  belt: 70,
  necklace: 75,
  jacket: 80,
  hands: 90,
  nails: 92,
  bracelet: 95,
  bag: 100,
  head: 110,
  makeup: 120,
  earrings: 130,
  hairFront: 140,
  hairAccessory: 150,
  glasses: 160,
} as const;

export const LAYER_ORDER = (Object.keys(DEPTH) as Array<keyof typeof DEPTH>).sort((a, b) => DEPTH[a] - DEPTH[b]);

