/**
 * Registro de recursos gráficos premium (PNG/WebP/AVIF con transparencia).
 *
 * Los archivos se colocan en `assets-premium/` siguiendo la convención de
 * nombres de ASSETS_REQUIRED.md. Vite los descubre al compilar
 * (import.meta.glob), así que agregar un archivo lo activa sin tocar código:
 * si existe el recurso premium se usa; si no, el motor dibuja el respaldo
 * vectorial provisional.
 *
 * Coordenadas: todas las capas de la muñeca usan un lienzo NORMALIZADO
 * (0..1 en x y en y) con proporción 2:5, equivalente al lienzo de
 * 400 × 1000 unidades del motor. Por defecto una capa ocupa el lienzo
 * completo (caja 0,0,1,1); un archivo .json con el mismo nombre puede
 * declarar una caja recortada y otros metadatos.
 */

export interface NormBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ZoneShape {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

export interface AssetMeta {
  /** Caja normalizada (0..1) dentro del lienzo de la muñeca. */
  box?: NormBox;
  /** Zonas táctiles de maquillaje (solo cabezas), en coordenadas normalizadas. */
  zones?: Partial<Record<'lips' | 'eyes' | 'cheeks' | 'brows', ZoneShape[]>>;
  /** Créditos o notas del artista. */
  note?: string;
}

export interface Asset {
  key: string;
  src: string;
  box: NormBox;
  meta: AssetMeta;
}

export const FULL_BOX: NormBox = { x: 0, y: 0, w: 1, h: 1 };

/** Lienzo del motor en unidades internas. */
export const CANVAS = { w: 400, h: 1000 };

export const toCanvas = (b: NormBox) => ({ x: b.x * CANVAS.w, y: b.y * CANVAS.h, w: b.w * CANVAS.w, h: b.h * CANVAS.h });

const KEY_RE = /assets-premium\/(.+)\.(webp|png|avif|json)$/i;

/** Clave de un archivo: su ruta relativa a `root` sin extensión (por defecto, assets-premium/). */
export function keyOf(path: string, root?: string): string | null {
  const p = path.replace(/\\/g, '/');
  if (root) {
    const i = p.indexOf(root.endsWith('/') ? root : root + '/');
    if (i < 0) return null;
    const rest = p.slice(i + root.length + (root.endsWith('/') ? 0 : 1));
    const m = rest.match(/^(.+)\.(webp|png|avif|json)$/i);
    return m ? m[1] : null;
  }
  const m = p.match(KEY_RE);
  return m ? m[1] : null;
}

export interface Registry {
  get(key: string, characterId?: string): Asset | null;
  has(key: string, characterId?: string): boolean;
  keys(): string[];
}

/** Crea un registro a partir de rutas de archivo → URL y rutas de .json → metadatos. */
export function createRegistry(files: Record<string, string>, metas: Record<string, AssetMeta> = {}, root?: string): Registry {
  const byKey = new Map<string, Asset>();
  const metaByKey = new Map<string, AssetMeta>();
  for (const [path, meta] of Object.entries(metas)) {
    const k = keyOf(path, root);
    if (k) metaByKey.set(k, meta ?? {});
  }
  for (const [path, src] of Object.entries(files)) {
    const k = keyOf(path, root);
    if (!k || path.endsWith('.json')) continue;
    // si hay varios formatos del mismo recurso, se prefiere AVIF > WebP > PNG
    const prev = byKey.get(k);
    const rank = (s: string) => (/\.avif$/i.test(s) ? 3 : /\.webp$/i.test(s) ? 2 : 1);
    if (prev && rank(prev.src) >= rank(path)) continue;
    const meta = metaByKey.get(k) ?? {};
    byKey.set(k, { key: k, src, box: meta.box ?? FULL_BOX, meta });
  }
  return {
    get(key, characterId) {
      if (characterId) {
        const specific = byKey.get(`${key}@${characterId}`);
        if (specific) return specific;
      }
      return byKey.get(key) ?? null;
    },
    has(key, characterId) {
      return this.get(key, characterId) !== null;
    },
    keys: () => [...byKey.keys()].sort(),
  };
}

/**
 * Registro en capas: busca primero en `primary` y, si no tiene la clave, en los siguientes.
 * Así un derivado sustituye al original sin que el motor cambie, y lo que no tenga
 * derivado sigue usando el original.
 */
export function layeredRegistry(...regs: Registry[]): Registry {
  return {
    get(key, characterId) {
      for (const r of regs) {
        const a = r.get(key, characterId);
        if (a) return a;
      }
      return null;
    },
    has(key, characterId) {
      return this.get(key, characterId) !== null;
    },
    keys: () => [...new Set(regs.flatMap((r) => r.keys()))].sort(),
  };
}

/* ---------------- claves (convención de nombres) ---------------- */

export const K = {
  body: (c: string) => `characters/${c}/body`,
  head: (c: string) => `characters/${c}/head`,
  hands: (c: string) => `characters/${c}/hands`,
  nailsMask: (c: string) => `characters/${c}/nails-mask`,
  underwear: () => `characters/base/underwear`,
  hairBack: (style: string) => `hair/${style}/back`,
  hairFront: (style: string) => `hair/${style}/front`,
  hairShine: (style: string) => `hair/${style}/front-shine`,
  item: (id: string) => `items/${id}`,
  itemBack: (id: string) => `items/${id}-back`,
  /** Variante de una prenda que solo se usa con un vestido concreto (p. ej. cinturón sobre el Babydoll). */
  itemVariant: (id: string, withId: string) => `items/variants/${withId}/${id}`,
  mask: (c: string, name: string) => `masks/${c}/${name}`,
  nailDesign: (variant: string) => `nail-designs/${variant}`,
  scene: (name: string) => `scenes/${name}`,
  thumbItem: (id: string) => `thumbs/items/${id}`,
  thumbHair: (id: string) => `thumbs/hair/${id}`,
  thumbMakeup: (id: string) => `thumbs/makeup/${id}`,
  /** Muñeca de la portada prerenderizada con su look inicial (recurso derivado). */
  splash: (c: string) => `splash/${c}`,
};

/** Máscara de maquillaje por tipo (y variante cuando aplica). */
export function makeupMaskName(type: string, variant?: string): string {
  switch (type) {
    case 'lipstick':
      return 'lips';
    case 'gloss':
      return 'gloss';
    case 'eyeliner':
      return `eyeliner-${variant ?? 'wing'}`;
    case 'lashes':
      return `lashes-${variant ?? 'natural'}`;
    default:
      return type; // eyeshadow, blush, highlighter, brows
  }
}

/** Zonas táctiles por defecto (normalizadas) para cabezas premium. */
export const DEFAULT_ZONES: Required<NonNullable<AssetMeta['zones']>> = {
  lips: [{ cx: 0.5, cy: 0.3, rx: 0.085, ry: 0.025 }],
  eyes: [
    { cx: 0.39, cy: 0.222, rx: 0.095, ry: 0.03 },
    { cx: 0.61, cy: 0.222, rx: 0.095, ry: 0.03 },
  ],
  cheeks: [
    { cx: 0.34, cy: 0.268, rx: 0.08, ry: 0.024 },
    { cx: 0.66, cy: 0.268, rx: 0.08, ry: 0.024 },
  ],
  brows: [
    { cx: 0.38, cy: 0.18, rx: 0.09, ry: 0.016 },
    { cx: 0.62, cy: 0.18, rx: 0.09, ry: 0.016 },
  ],
};
