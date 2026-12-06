import type { ReactNode } from 'react';
import type { HairColor } from '../data/types';
import { mirrorPts, range, seeded, smooth, type Pt } from './geometry';

/**
 * Peinados vectoriales. Cada peinado tiene una capa trasera (detrás del cuerpo)
 * y una delantera (sobre el rostro). Ambas comparten el ancla de la cabeza
 * (centro 200,210 del lienzo).
 */

interface HairDef {
  back?: (c: HairPaint) => ReactNode;
  front: (c: HairPaint) => ReactNode;
}

interface HairPaint {
  uid: string;
  color: HairColor;
  fill: string; // url del degradado
  tex: string; // url de la textura de mechones
}

/* ---------- utilidades ---------- */

/** Masa trasera de pelo largo; `wave` ondula y `curl` añade rizos. */
function backMass(length: number, width: number, wave: number, curl = 0, seed = 1): string {
  const rnd = seeded(seed);
  const left: Pt[] = [
    [200, 66],
    [140, 74],
    [96, 112],
    [78, 180],
  ];
  for (const y of range(250, length - 30, Math.max(3, Math.round((length - 280) / 34)))) {
    const t = (y - 250) / Math.max(1, length - 280);
    const base = 200 - (width * (0.92 + 0.12 * Math.sin(t * Math.PI))) / 2;
    const w = Math.sin(y / 26) * wave + (curl ? (rnd() - 0.5) * curl * 2 : 0);
    left.push([base + w, y]);
  }
  left.push([200 - width * 0.32, length - 4]);
  left.push([200 - width * 0.12, length + (wave ? 6 : 0)]);
  left.push([200, length - 8]);
  const right = mirrorPts(left.slice(0, -1)).reverse();
  return smooth([...left, ...right], true, 0.9);
}

/** Mechón con línea central, ancho y ondulación. */
function lock(x0: number, y0: number, x1: number, y1: number, width: number, wave: number, taper = 0.35): string {
  const steps = Math.max(6, Math.round((y1 - y0) / 22));
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = y0 + (y1 - y0) * t;
    const x = x0 + (x1 - x0) * t + Math.sin(t * Math.PI * 2.4 + 0.6) * wave * t;
    const grow = Math.min(1, 0.35 + t * 4);
    const w = (width * grow * (1 - t * (1 - taper))) / 2;
    left.push([x - w, y]);
    right.push([x + w, y]);
  }
  return smooth([...left, ...right.reverse()], true, 0.9);
}

/** Líneas de mechones para dar detalle. */
function strands(x0: number, y0: number, x1: number, y1: number, n: number, spread: number, wave: number, seed = 3): string {
  const rnd = seeded(seed);
  let d = '';
  for (let k = 0; k < n; k++) {
    const off = (k / Math.max(1, n - 1) - 0.5) * spread;
    const pts: Pt[] = [];
    const steps = 8;
    const ph = rnd() * 2;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = y0 + (y1 - y0) * t * (0.75 + rnd() * 0.25);
      const x = x0 + off * (0.4 + t * 0.6) + (x1 - x0) * t + Math.sin(t * Math.PI * 2.4 + ph) * wave * t;
      pts.push([x, y]);
    }
    d += smooth(pts) + ' ';
  }
  return d;
}

function Strands({ c, d, opacity = 0.5 }: { c: HairPaint; d: string; opacity?: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={c.color.shade} strokeWidth="1.6" opacity={opacity} />
      <path d={d} stroke={c.color.shine} strokeWidth="0.9" opacity={opacity * 0.8} transform="translate(3,2)" />
    </g>
  );
}

function Mass({ c, d, outline = true }: { c: HairPaint; d: string; outline?: boolean }) {
  return (
    <g>
      <path d={d} fill={c.fill} />
      <path d={d} fill={c.tex} />
      {outline && <path d={d} fill="none" stroke={c.color.shade} strokeWidth="1.3" strokeOpacity="0.8" />}
    </g>
  );
}

/* ---------- casquetes delanteros (coronilla + línea de nacimiento) ---------- */

const CAP_CENTER =
  'M90,240 C84,128 136,70 200,68 C264,70 316,128 310,240 L298,244 C294,176 264,122 206,104 L200,114 L194,104 C136,122 106,176 102,244 Z';
const CAP_SIDE =
  'M90,240 C84,128 136,70 200,68 C264,70 316,128 310,244 L298,246 C294,196 276,150 238,132 C214,120 186,112 166,102 C148,138 116,176 102,244 Z';
const CAP_SLICK =
  'M94,222 C90,126 140,76 200,74 C260,76 310,126 306,222 C302,180 290,152 276,138 C254,118 230,110 200,110 C170,110 146,118 124,138 C110,152 98,180 94,222 Z';
const CAP_BANGS =
  'M90,246 C84,128 136,70 200,68 C264,70 316,128 310,246 L300,246 C298,214 294,190 290,176 L280,182 L270,172 L258,182 L246,172 L232,182 L218,172 L204,182 L190,172 L176,182 L162,172 L148,182 L136,172 L124,182 L112,176 C106,190 102,214 100,246 Z';

function Cap({ c, d, part = true }: { c: HairPaint; d: string; part?: boolean }) {
  return (
    <g>
      <Mass c={c} d={d} />
      <path d="M200,72 C186,90 176,110 170,130" stroke={c.color.shine} strokeWidth="5" opacity="0.35" fill="none" strokeLinecap="round" />
      <path d="M250,84 C276,104 292,140 298,190" stroke={c.color.shine} strokeWidth="7" opacity="0.28" fill="none" strokeLinecap="round" />
      {part && <path d="M120,110 C140,90 170,80 200,78 M280,110 C260,92 232,82 206,80" stroke={c.color.shade} strokeWidth="1.2" opacity="0.6" fill="none" />}
    </g>
  );
}

/* ---------- peinados ---------- */

const HAIR_DEFS: Record<string, HairDef> = {
  'waves-long': {
    back: (c) => (
      <g>
        <Mass c={c} d={backMass(640, 270, 9, 0, 2)} />
        <Strands c={c} d={strands(110, 260, 96, 620, 5, 30, 12, 5) + strands(290, 260, 304, 620, 5, 30, 12, 9)} />
      </g>
    ),
    front: (c) => (
      <g>
        <Mass c={c} d={lock(104, 210, 128, 540, 46, 12)} />
        <Mass c={c} d={lock(298, 220, 272, 520, 40, 12)} />
        <Strands c={c} d={strands(104, 220, 128, 530, 4, 24, 12, 4) + strands(296, 228, 272, 510, 3, 20, 12, 6)} opacity={0.6} />
        <Cap c={c} d={CAP_SIDE} part={false} />
        <path d="M166,102 C190,118 236,128 262,150 M172,96 C140,104 116,140 104,200" stroke={c.color.shade} strokeWidth="1.4" fill="none" opacity="0.7" />
      </g>
    ),
  },
  'straight-long': {
    back: (c) => (
      <g>
        <Mass c={c} d={backMass(700, 250, 0, 0, 3)} />
        <Strands c={c} d={strands(110, 260, 110, 690, 6, 36, 0, 2) + strands(290, 260, 290, 690, 6, 36, 0, 7)} opacity={0.45} />
      </g>
    ),
    front: (c) => (
      <g>
        <Mass c={c} d={lock(102, 214, 112, 600, 40, 0, 0.6)} />
        <Mass c={c} d={lock(298, 214, 288, 600, 40, 0, 0.6)} />
        <Strands c={c} d={strands(102, 220, 112, 590, 4, 22, 0, 1) + strands(298, 220, 288, 590, 4, 22, 0, 2)} opacity={0.55} />
        <Cap c={c} d={CAP_CENTER} />
      </g>
    ),
  },
  'ponytail-high': {
    back: (c) => (
      <g>
        <Mass c={c} d={backMass(660, 230, 7, 0, 6)} />
        <Strands c={c} d={strands(200, 120, 120, 640, 6, 60, 10, 3) + strands(200, 120, 280, 640, 6, 60, 10, 8)} />
        <Mass c={c} d="M180,70 C160,30 170,6 200,2 C230,6 244,30 222,70 Z" />
      </g>
    ),
    front: (c) => (
      <g>
        <Mass c={c} d={lock(110, 170, 104, 330, 12, 6)} />
        <Mass c={c} d={lock(290, 170, 296, 330, 12, 6)} />
        <Cap c={c} d={CAP_SLICK} part={false} />
        <path d="M124,136 C150,116 176,108 200,92 M276,136 C250,116 224,108 200,92 M150,120 C170,104 186,96 200,86 M250,120 C230,104 214,96 200,86" stroke={c.color.shade} strokeWidth="1" opacity="0.6" fill="none" />
        <ellipse cx="200" cy="74" rx="26" ry="10" fill="#f4b7d4" stroke="#c76a9a" strokeWidth="1.4" />
        <path d="M178,74 q6,-6 12,0 q6,6 12,0 q6,-6 12,0" stroke="#c76a9a" strokeWidth="1.2" fill="none" />
      </g>
    ),
  },
  'curls-long': {
    back: (c) => (
      <g>
        <Mass c={c} d={backMass(660, 300, 6, 16, 11)} />
        <g fill="none" stroke={c.color.shade} strokeWidth="2" opacity="0.55">
          {Array.from({ length: 26 }).map((_, i) => {
            const side = i % 2 ? 1 : -1;
            const y = 260 + (i >> 1) * 30;
            const x = 200 + side * (92 + Math.sin(i) * 26);
            return <path key={i} d={`M${x - 10},${y} q10,-14 20,0 q-10,14 -20,0`} />;
          })}
        </g>
      </g>
    ),
    front: (c) => (
      <g>
        {[0, 1].map((s) => {
          const g = (
            <g key={s}>
              <Mass c={c} d={lock(102, 210, 120, 560, 50, 16, 0.5)} />
              <path d={strands(102, 220, 120, 550, 4, 30, 16, 12)} stroke={c.color.shade} strokeWidth="2.4" fill="none" opacity="0.5" strokeDasharray="10 6" />
              {/* trencita junto al rostro */}
              {Array.from({ length: 9 }).map((_, i) => (
                <ellipse key={i} cx={118 + Math.sin(i) * 1.5} cy={238 + i * 15} rx="5" ry="8" fill={c.color.base} stroke={c.color.shade} strokeWidth="1.2" />
              ))}
            </g>
          );
          return s ? (
            <g key={s} transform="translate(400,0) scale(-1,1)">
              {g}
            </g>
          ) : (
            g
          );
        })}
        <Cap c={c} d={CAP_CENTER} />
      </g>
    ),
  },
  bob: {
    back: (c) => <Mass c={c} d={backMass(350, 236, 0, 0, 4)} />,
    front: (c) => (
      <g>
        <Mass c={c} d="M92,200 C86,260 92,320 112,352 C126,358 138,350 140,336 C124,300 112,260 112,214 Z" />
        <Mass c={c} d="M308,200 C314,260 308,320 288,352 C274,358 262,350 260,336 C276,300 288,260 288,214 Z" />
        <Strands c={c} d={strands(100, 220, 120, 346, 3, 18, 2, 9) + strands(300, 220, 280, 346, 3, 18, 2, 3)} />
        <Cap c={c} d={CAP_SIDE} part={false} />
      </g>
    ),
  },
  'bangs-long': {
    back: (c) => (
      <g>
        <Mass c={c} d={backMass(660, 250, 2, 0, 5)} />
        <Strands c={c} d={strands(110, 260, 110, 650, 6, 36, 2, 4) + strands(290, 260, 290, 650, 6, 36, 2, 5)} opacity={0.45} />
      </g>
    ),
    front: (c) => (
      <g>
        <path d="M130,100 L126,176 M160,90 L158,176 M200,86 L200,176 M240,90 L242,176 M270,100 L274,176" stroke={c.color.shade} strokeWidth="1.2" opacity="0.5" />
        <Mass c={c} d={lock(102, 220, 112, 560, 36, 3, 0.6)} />
        <Mass c={c} d={lock(298, 220, 288, 560, 36, 3, 0.6)} />
        <Cap c={c} d={CAP_BANGS} part={false} />
      </g>
    ),
  },
  'space-buns': {
    back: (c) => <Mass c={c} d={backMass(560, 230, 5, 0, 8)} />,
    front: (c) => (
      <g>
        {[128, 272].map((x) => (
          <g key={x}>
            <circle cx={x} cy={96} r="40" fill={c.fill} stroke={c.color.shade} strokeWidth="1.3" />
            <path d={`M${x - 26},${96} a26,26 0 1,1 26,26 a18,18 0 1,1 -14,-22`} stroke={c.color.shade} strokeWidth="1.6" fill="none" opacity="0.7" />
            <path d={`M${x - 20},${78} a24,24 0 0,1 28,-8`} stroke={c.color.shine} strokeWidth="3" fill="none" opacity="0.5" />
          </g>
        ))}
        <Mass c={c} d={lock(100, 216, 108, 460, 26, 6)} />
        <Mass c={c} d={lock(300, 216, 292, 460, 26, 6)} />
        <Cap c={c} d={CAP_CENTER} />
      </g>
    ),
  },
  'braids-twin': {
    back: (c) => <Mass c={c} d={backMass(300, 230, 0, 0, 2)} />,
    front: (c) => (
      <g>
        {[0, 1].map((s) => {
          const g = (
            <g>
              {Array.from({ length: 16 }).map((_, i) => (
                <g key={i}>
                  <ellipse cx={112 + (i % 2 ? 6 : -6) + i * 0.8} cy={258 + i * 22} rx="15" ry="14" fill={c.fill} stroke={c.color.shade} strokeWidth="1.3" />
                  <path d={`M${104 + i * 0.8},${252 + i * 22} q10,6 18,10`} stroke={c.color.shine} strokeWidth="2" opacity="0.5" fill="none" />
                </g>
              ))}
              <rect x="114" y="606" width="16" height="8" rx="3" fill="#ff5fb2" />
              <Mass c={c} d={lock(122, 614, 124, 650, 18, 4, 0.2)} />
            </g>
          );
          return s ? (
            <g key={s} transform="translate(400,0) scale(-1,1)">
              {g}
            </g>
          ) : (
            <g key={s}>{g}</g>
          );
        })}
        <Cap c={c} d={CAP_CENTER} />
      </g>
    ),
  },
  'half-up': {
    back: (c) => (
      <g>
        <Mass c={c} d={backMass(650, 260, 10, 0, 12)} />
        <Strands c={c} d={strands(112, 260, 98, 630, 5, 30, 12, 13) + strands(288, 260, 302, 630, 5, 30, 12, 14)} />
        <Mass c={c} d="M176,80 C150,40 166,14 196,20 C226,14 250,40 222,80 Z" />
      </g>
    ),
    front: (c) => (
      <g>
        <Mass c={c} d={lock(102, 214, 124, 520, 40, 12)} />
        <Mass c={c} d={lock(298, 214, 276, 520, 40, 12)} />
        <Strands c={c} d={strands(104, 220, 124, 510, 3, 22, 12, 15) + strands(296, 220, 276, 510, 3, 22, 12, 16)} />
        <Cap c={c} d={CAP_CENTER} />
      </g>
    ),
  },
  'sleek-bun': {
    front: (c) => (
      <g>
        <circle cx="200" cy="52" r="42" fill={c.fill} stroke={c.color.shade} strokeWidth="1.3" />
        <path d="M168,52 a32,32 0 0,1 64,0 M176,40 a26,20 0 0,1 50,4" stroke={c.color.shade} strokeWidth="1.4" fill="none" opacity="0.7" />
        <Mass c={c} d={lock(108, 180, 112, 300, 9, 5)} />
        <Mass c={c} d={lock(292, 180, 288, 300, 9, 5)} />
        <Cap c={c} d={CAP_SLICK} part={false} />
        <path d="M130,130 C156,108 180,100 200,84 M270,130 C244,108 220,100 200,84" stroke={c.color.shade} strokeWidth="1" opacity="0.6" fill="none" />
      </g>
    ),
  },
};

export const HAIR_SHAPES = Object.keys(HAIR_DEFS);

/** Textura de mechones finos (brillo y sombra) para dar sensación de pelo. */
function HairTexture({ id, color }: { id: string; color: HairColor }) {
  return (
    <pattern id={id} width="18" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(4)">
      <path d="M2,0 C5,15 0,30 3,45 S4,60 2,60" stroke={color.shine} strokeOpacity="0.35" strokeWidth="1" fill="none" />
      <path d="M8,0 C11,18 6,34 9,60" stroke={color.shade} strokeOpacity="0.45" strokeWidth="1.2" fill="none" />
      <path d="M13,0 C15,20 12,40 14,60" stroke={color.shine} strokeOpacity="0.2" strokeWidth="0.8" fill="none" />
      <path d="M16,0 C17,16 15,30 17,60" stroke={color.shade} strokeOpacity="0.3" strokeWidth="0.8" fill="none" />
    </pattern>
  );
}

function HairGradient({ uid, color }: { uid: string; color: HairColor }) {
  return (
    <defs>
      <HairTexture id={`${uid}-hairTexB`} color={color} />
      <linearGradient id={`${uid}-hair`} x1="0" x2="0.3" y1="0" y2="1" gradientUnits="objectBoundingBox">
        <stop offset="0" stopColor={color.shine} />
        <stop offset="0.18" stopColor={color.base} />
        <stop offset="0.65" stopColor={color.base} />
        <stop offset="1" stopColor={color.shade} />
      </linearGradient>
    </defs>
  );
}

export function HairBack({ uid, shape, color }: { uid: string; shape: string; color: HairColor }) {
  const def = HAIR_DEFS[shape] ?? HAIR_DEFS['waves-long'];
  if (!def.back) return null;
  const c: HairPaint = { uid, color, fill: `url(#${uid}-hair)`, tex: `url(#${uid}-hairTexB)` };
  return (
    <g data-layer="hairBack">
      <HairGradient uid={uid} color={color} />
      {def.back(c)}
    </g>
  );
}

export function HairFront({ uid, shape, color }: { uid: string; shape: string; color: HairColor }) {
  const def = HAIR_DEFS[shape] ?? HAIR_DEFS['waves-long'];
  const c: HairPaint = { uid, color, fill: `url(#${uid}-hairF)`, tex: `url(#${uid}-hairTexF)` };
  return (
    <g data-layer="hairFront">
      <defs>
        <HairTexture id={`${uid}-hairTexF`} color={color} />
        <linearGradient id={`${uid}-hairF`} x1="0" x2="0.2" y1="0" y2="1">
          <stop offset="0" stopColor={color.shine} />
          <stop offset="0.25" stopColor={color.base} />
          <stop offset="1" stopColor={color.shade} />
        </linearGradient>
      </defs>
      {def.front(c)}
    </g>
  );
}
