import { HAIR_STYLES, MAKEUP_PRODUCTS } from '../data/beauty';
import { CATALOG } from '../data/catalog';
import { CHARACTERS } from '../data/characters';
import type { Slot } from '../data/types';
import { K, makeupMaskName, type Registry } from './assets';
import { DEPTH } from './depth';

/**
 * Inventario exacto de recursos premium que el motor sabe usar.
 * Es la fuente de ASSETS_REQUIRED.md (npm run assets:inventory) y de la
 * pantalla Configuración → Recursos gráficos.
 */

export type AssetGroup = 'Personajes' | 'Máscaras de maquillaje' | 'Peinados' | 'Prendas y accesorios' | 'Diseños de uñas' | 'Escenarios' | 'Miniaturas';

export interface InventoryEntry {
  key: string;
  file: string;
  group: AssetGroup;
  size: string;
  format: string;
  background: 'Transparente' | 'Sólido';
  kind: 'capa a color' | 'capa en gris (se tiñe)' | 'máscara en gris' | 'fondo' | 'miniatura';
  layer: string;
  depth: number | null;
  compat: string;
  required: boolean;
  /** No aplica mientras otro recurso lo cubra (no cuenta como obligatorio ni opcional). */
  notApplicable?: boolean;
  notes: string;
}

export const DOLL_SIZE = '1600 × 4000 px (lienzo completo 2:5)';
const SCENE_SIZE = '2560 × 1440 px (16:9)';
const THUMB_SIZE = '512 × 512 px';
const ALL = 'Las 4 muñecas (Darlin, Lia, Daniela, Kattie)';

const SLOT_DEPTH: Record<Slot, number> = {
  top: DEPTH.top,
  bottom: DEPTH.bottom,
  dress: DEPTH.dress,
  jacket: DEPTH.jacket,
  shoes: DEPTH.shoesOver,
  bag: DEPTH.bag,
  glasses: DEPTH.glasses,
  earrings: DEPTH.earrings,
  necklace: DEPTH.necklace,
  bracelet: DEPTH.bracelet,
  hairAccessory: DEPTH.hairAccessory,
  belt: DEPTH.belt,
};

export const MASK_NAMES = [
  'lips',
  'gloss',
  'eyeshadow',
  'eyeliner-wing',
  'eyeliner-cat',
  'eyeliner-smoky',
  'lashes-natural',
  'lashes-volume',
  'lashes-drama',
  'blush',
  'highlighter',
  'brows',
];

const MASK_NOTES: Record<string, string> = {
  lips: 'Ambos labios; borde suave de 2–3 px. Lo tiñe el labial.',
  gloss: 'Solo los reflejos húmedos del labio inferior y superior.',
  eyeshadow: 'Párpado móvil hasta debajo de la ceja, degradado hacia arriba.',
  'eyeliner-wing': 'Línea superior con ala corta.',
  'eyeliner-cat': 'Línea superior con ala larga + línea inferior externa.',
  'eyeliner-smoky': 'Ahumado difuminado arriba y abajo.',
  'lashes-natural': 'Pestañas postizas naturales (blanco = pestaña).',
  'lashes-volume': 'Pestañas de volumen.',
  'lashes-drama': 'Pestañas largas en mechones hacia la esquina externa.',
  blush: 'Pómulos, degradado radial muy suave.',
  highlighter: 'Pómulos altos, puente nasal, arco de cupido y mentón.',
  brows: 'Forma de las cejas; la tiñe el producto de cejas.',
};

export function buildInventory(): InventoryEntry[] {
  const out: InventoryEntry[] = [];
  const add = (e: Omit<InventoryEntry, 'file'> & { ext?: string }) => out.push({ ...e, file: `assets-premium/${e.key}.${e.ext ?? 'webp'}` });

  for (const c of CHARACTERS) {
    const who = `Solo ${c.name}`;
    add({ key: K.body(c.id), group: 'Personajes', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa a color', layer: 'body', depth: DEPTH.body, compat: who, required: true, notes: `Cuerpo completo sin cabeza ni manos, pose frontal estándar, piel de ${c.name}.` });
    add({ key: K.head(c.id), group: 'Personajes', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa a color', layer: 'head', depth: DEPTH.head, compat: who, required: true, notes: 'Cabeza y cuello SIN maquillaje, sin pelo (calva bajo el peinado) y con orejas. Ojos almendrados con pestaña natural mínima.' });
    add({ key: K.hands(c.id), group: 'Personajes', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa a color', layer: 'hands', depth: DEPTH.hands, compat: who, required: true, notes: 'Solo las dos manos (van sobre las mangas), uñas al natural.' });
    add({ key: K.nailsMask(c.id), group: 'Personajes', size: DOLL_SIZE, format: 'WebP o PNG en escala de grises', background: 'Sólido', kind: 'máscara en gris', layer: 'nails', depth: DEPTH.nails, compat: who, required: true, notes: 'Fondo negro, uñas en blanco. La tiñe el esmalte.' });
    for (const m of MASK_NAMES) {
      add({ key: K.mask(c.id, m), group: 'Máscaras de maquillaje', size: DOLL_SIZE, format: 'WebP o PNG en escala de grises', background: 'Sólido', kind: 'máscara en gris', layer: 'makeup', depth: DEPTH.makeup, compat: who, required: true, notes: `Fondo negro; blanco = 100 % de producto. ${MASK_NOTES[m]}` });
    }
  }
  add({ key: K.underwear(), group: 'Personajes', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa a color', layer: 'basics', depth: DEPTH.basics, compat: ALL, required: false, notApplicable: true, notes: 'No aplica: los cuerpos premium aprobados de las cuatro muñecas ya incorporan la ropa interior, y con cuerpo premium el motor no dibuja la provisional. Solo haría falta si se volviera a un cuerpo sin ropa interior integrada.' });

  for (const h of HAIR_STYLES) {
    const hasBack = h.id !== 'sleek-bun';
    if (hasBack) add({ key: K.hairBack(h.id), group: 'Peinados', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa en gris (se tiñe)', layer: 'hairBack', depth: DEPTH.hairBack, compat: ALL, required: true, notes: `${h.name}: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras.` });
    add({ key: K.hairFront(h.id), group: 'Peinados', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa en gris (se tiñe)', layer: 'hairFront', depth: DEPTH.hairFront, compat: ALL, required: true, notes: `${h.name}: coronilla, raya, flequillo y mechones delanteros. Gris neutro.` });
    add({ key: K.hairShine(h.id), group: 'Peinados', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa a color', layer: 'hairFront', depth: DEPTH.hairFront + 1, compat: ALL, required: false, notes: 'Opcional: solo brillos blancos (se suman en modo «screen»).' });
  }

  for (const it of CATALOG) {
    const depth = SLOT_DEPTH[it.slot];
    add({ key: K.item(it.id), group: 'Prendas y accesorios', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa a color', layer: it.slot, depth, compat: ALL, required: true, notes: `${it.name} (${it.category}).` });
    if (it.slot === 'jacket' || it.slot === 'bag')
      add({ key: K.itemBack(it.id), group: 'Prendas y accesorios', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa a color', layer: 'itemBack', depth: DEPTH.itemBack, compat: ALL, required: false, notes: `Opcional: parte trasera de ${it.name} (interior del cuello, correa por la espalda).` });
  }

  for (const v of ['french', 'glitter', 'stars', 'hearts', 'leopard', 'chrome']) {
    add({ key: K.nailDesign(v), group: 'Diseños de uñas', size: DOLL_SIZE, format: 'WebP (o PNG-32)', background: 'Transparente', kind: 'capa a color', layer: 'nails', depth: DEPTH.nails + 1, compat: ALL, required: true, notes: `Decoración «${v}» colocada exactamente sobre las 10 uñas de la pose estándar.` });
  }

  const SCENE_NOTES: Record<string, string> = {
    home: 'Estudio/pasarela con luces rosas; centro despejado para la muñeca.',
    wardrobe: 'Vestidor de lujo: espejo con focos, percheros, cortinas, sin tarima fija (la tarima dinámica la dibuja la interfaz bajo la muñeca).',
    makeup: 'Tocador estilo camerino con espejo y focos, productos en repisas.',
    mall: 'Pasillo de centro comercial decorativo (vitrinas y escaleras mecánicas); los cuatro accesos a las tiendas los dibuja la interfaz.',
    'store-fashion': 'Interior de Fashion Boutique: percheros, maniquíes, letrero neón.',
    'store-shoes': 'Interior de Shoe Store: repisas de zapatos, puf, alfombra.',
    'store-beauty': 'Interior de Beauty Studio: estantes de cosméticos, espejo de tocador.',
    'store-accessories': 'Interior de Accessories Store: vitrinas de joyería, bolsos en exhibidores.',
  };
  for (const [name, note] of Object.entries(SCENE_NOTES)) {
    add({ key: K.scene(name), group: 'Escenarios', size: SCENE_SIZE, format: 'WebP (calidad 80)', background: 'Sólido', kind: 'fondo', layer: 'escena', depth: null, compat: 'Pantalla completa (se recorta al centro en móvil)', required: true, notes: `${note} Perspectiva frontal a la altura de los ojos; deja libre el tercio central.` });
  }
  add({ key: K.scene('home-menu'), group: 'Escenarios', size: SCENE_SIZE, format: 'WebP (calidad 80)', background: 'Sólido', kind: 'fondo', layer: 'escena', depth: null, compat: 'Menú principal (si falta se usa scenes/home)', required: false, notes: 'Opcional: variante del salón de inicio sin tarima fija para el menú principal; la tarima la dibuja la interfaz bajo la muñeca.' });

  for (const it of CATALOG) add({ key: K.thumbItem(it.id), group: 'Miniaturas', size: THUMB_SIZE, format: 'WebP', background: 'Transparente', kind: 'miniatura', layer: 'interfaz', depth: null, compat: 'Interfaz', required: false, notes: `Opcional: foto de producto de ${it.name}. Si falta se recorta la capa premium o el dibujo provisional.` });
  for (const h of HAIR_STYLES) add({ key: K.thumbHair(h.id), group: 'Miniaturas', size: THUMB_SIZE, format: 'WebP', background: 'Transparente', kind: 'miniatura', layer: 'interfaz', depth: null, compat: 'Interfaz', required: false, notes: `Opcional: ${h.name}.` });
  for (const p of MAKEUP_PRODUCTS) add({ key: K.thumbMakeup(p.id), group: 'Miniaturas', size: THUMB_SIZE, format: 'WebP', background: 'Transparente', kind: 'miniatura', layer: 'interfaz', depth: null, compat: 'Interfaz', required: false, notes: `Opcional: empaque de ${p.name}.` });

  return out;
}

export function inventoryStatus(registry: Registry) {
  const inv = buildInventory();
  const groups = new Map<AssetGroup, { required: number; present: number }>();
  for (const e of inv) {
    if (!e.required) continue;
    const g = groups.get(e.group) ?? { required: 0, present: 0 };
    g.required++;
    if (registry.has(e.key)) g.present++;
    groups.set(e.group, g);
  }
  const required = inv.filter((e) => e.required).length;
  const present = inv.filter((e) => e.required && registry.has(e.key)).length;
  return { required, present, groups: [...groups.entries()].map(([group, v]) => ({ group, ...v })) };
}

/** Comprueba que cada máscara que usa el motor esté en el inventario. */
export const USED_MASKS = MAKEUP_PRODUCTS.filter((p) => p.type !== 'nails').map((p) => makeupMaskName(p.type, p.variant));
