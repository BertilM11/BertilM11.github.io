/**
 * Geometría base de la muñeca. Todo el arte vectorial vive en un lienzo de
 * 400 x 1000 unidades (ver DOLL_VIEWBOX). Las prendas se generan a partir de
 * estas mismas tablas de perfil, por eso siempre se ajustan al cuerpo.
 *
 * Las tablas describen el lado IZQUIERDO de la muñeca (x < 200); el derecho se
 * obtiene con mirrorX().
 */

export const DOLL_W = 400;
export const DOLL_H = 1000;
export const DOLL_VIEWBOX = `0 0 ${DOLL_W} ${DOLL_H}`;
export const CX = 200;

export type Pt = [number, number];
type Table = Array<[number, number]>;

/** Mitad del ancho del torso (desde el centro) según la altura y. */
export const TORSO_HALF: Table = [
  [396, 58],
  [420, 61],
  [445, 57],
  [470, 46],
  [500, 35],
  [515, 34],
  [540, 40],
  [565, 47],
  [590, 51],
  [612, 52],
];

/** Pierna izquierda: [y, x exterior, x interior]. */
export const LEG: Array<[number, number, number]> = [
  [600, 149, 200],
  [640, 148, 197],
  [700, 151, 195],
  [760, 158, 193],
  [800, 160, 190],
  [850, 163, 188],
  [905, 168, 186],
];

/** Brazo izquierdo: [y, x exterior, x interior]. */
export const ARM: Array<[number, number, number]> = [
  [400, 136, 150],
  [430, 117, 135],
  [470, 113, 131],
  [520, 109, 127],
  [570, 106, 124],
  [622, 104, 120],
];

/** Anclajes de referencia (coordenadas del lienzo). */
export const ANCHORS = {
  headCenter: [200, 210] as Pt,
  eyeL: [158, 224] as Pt,
  eyeR: [242, 224] as Pt,
  mouth: [200, 296] as Pt,
  earL: [101, 238] as Pt,
  earR: [299, 238] as Pt,
  neck: [200, 372] as Pt,
  shoulderL: [140, 396] as Pt,
  shoulderR: [260, 396] as Pt,
  waist: [200, 510] as Pt,
  hips: [200, 585] as Pt,
  handL: [112, 648] as Pt,
  handR: [288, 648] as Pt,
  ankleL: [177, 905] as Pt,
  ankleR: [223, 905] as Pt,
};

function interp(table: Table, y: number): number {
  if (y <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i++) {
    const [y1, v1] = table[i];
    const [y0, v0] = table[i - 1];
    if (y <= y1) return v0 + ((v1 - v0) * (y - y0)) / (y1 - y0);
  }
  return table[table.length - 1][1];
}

export const torsoHalf = (y: number) => interp(TORSO_HALF, y);
export const legOuter = (y: number) => interp(LEG.map(([a, b]) => [a, b]), y);
export const legInner = (y: number) => interp(LEG.map(([a, , c]) => [a, c]), y);
export const armOuter = (y: number) => interp(ARM.map(([a, b]) => [a, b]), y);
export const armInner = (y: number) => interp(ARM.map(([a, , c]) => [a, c]), y);

export function range(from: number, to: number, steps: number): number[] {
  const out: number[] = [];
  for (let i = 0; i <= steps; i++) out.push(from + ((to - from) * i) / steps);
  return out;
}

const f = (n: number) => Math.round(n * 10) / 10;

/** Curva suave (Catmull-Rom → Bézier) que pasa por todos los puntos. */
export function smooth(points: Pt[], closed = false, tension = 1): string {
  if (points.length < 2) return '';
  const p = closed ? [points[points.length - 1], ...points, points[0], points[1]] : [points[0], ...points, points[points.length - 1]];
  let d = `M${f(p[1][0])},${f(p[1][1])}`;
  const end = closed ? p.length - 2 : p.length - 2;
  for (let i = 1; i < end; i++) {
    const p0 = p[i - 1];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2];
    const t = tension / 6;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}

/** Polígono recto (para costuras y detalles). */
export function poly(points: Pt[], closed = true): string {
  return points.map((pt, i) => `${i ? 'L' : 'M'}${f(pt[0])},${f(pt[1])}`).join(' ') + (closed ? 'Z' : '');
}

export const mirrorPt = ([x, y]: Pt): Pt => [DOLL_W - x, y];
export const mirrorPts = (pts: Pt[]): Pt[] => pts.map(mirrorPt);

/**
 * Cierra un contorno simétrico: recibe el lado izquierdo de arriba hacia abajo
 * y devuelve el contorno completo (izquierdo ↓, derecho ↑).
 */
export function symmetric(left: Pt[]): Pt[] {
  return [...left, ...mirrorPts(left).reverse()];
}

/** Variación determinista (para glitter, pecas, etc.). */
export function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
