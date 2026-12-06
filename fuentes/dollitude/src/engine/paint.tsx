import type { ReactNode } from 'react';
import type { Fabric, Paint } from '../data/types';
import { seeded } from './geometry';

/** Ajusta el brillo de un color hex (#rrggbb). amt en -1..1 */
export function shade(hex: string, amt: number): string {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  let r = (n >> 16) & 255;
  let g = (n >> 8) & 255;
  let b = n & 255;
  if (amt >= 0) {
    r += (255 - r) * amt;
    g += (255 - g) * amt;
    b += (255 - b) * amt;
  } else {
    r *= 1 + amt;
    g *= 1 + amt;
    b *= 1 + amt;
  }
  const to = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`;
}

/** Mezcla dos colores hex. t=0 → a, t=1 → b */
export function mix(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (p: number, s: number) => (p >> s) & 255;
  const to = (v: number) => Math.round(v).toString(16).padStart(2, '0');
  return `#${to(ch(pa, 16) + (ch(pb, 16) - ch(pa, 16)) * t)}${to(ch(pa, 8) + (ch(pb, 8) - ch(pa, 8)) * t)}${to(ch(pa, 0) + (ch(pb, 0) - ch(pa, 0)) * t)}`;
}

/** Definiciones globales de una muñeca (degradados de volumen y filtros). */
export function GlobalDefs({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`${uid}-volH`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity="0.34" />
        <stop offset="0.22" stopColor="#000" stopOpacity="0.04" />
        <stop offset="0.45" stopColor="#fff" stopOpacity="0.10" />
        <stop offset="0.7" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.36" />
      </linearGradient>
      <linearGradient id={`${uid}-volV`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
        <stop offset="0.6" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.22" />
      </linearGradient>
      <linearGradient id={`${uid}-gloss`} x1="0" x2="1" y1="0" y2="0.3">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.32" stopColor="#fff" stopOpacity="0.05" />
        <stop offset="0.4" stopColor="#fff" stopOpacity="0.55" />
        <stop offset="0.47" stopColor="#fff" stopOpacity="0.06" />
        <stop offset="0.78" stopColor="#fff" stopOpacity="0.28" />
        <stop offset="0.84" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${uid}-chrome`} x1="0" x2="0.4" y1="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.35" stopColor="#c9c4d6" />
        <stop offset="0.5" stopColor="#7d7690" />
        <stop offset="0.62" stopColor="#f3eef9" />
        <stop offset="1" stopColor="#9a92ab" />
      </linearGradient>
      <linearGradient id={`${uid}-gold`} x1="0" x2="0.4" y1="0" y2="1">
        <stop offset="0" stopColor="#fff4c2" />
        <stop offset="0.4" stopColor="#e2b24c" />
        <stop offset="0.55" stopColor="#9c6a17" />
        <stop offset="0.7" stopColor="#f7d77e" />
        <stop offset="1" stopColor="#b9832b" />
      </linearGradient>
      <filter id={`${uid}-fur`} x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id={`${uid}-soft`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <filter id={`${uid}-soft2`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <filter id={`${uid}-denimNoise`} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9 0.05" numOctaves="2" seed="7" />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.35 0" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      <radialGradient id={`${uid}-shadow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#2a0f2e" stopOpacity="0.45" />
        <stop offset="1" stopColor="#2a0f2e" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function star(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}
export { star as starPath };

/** Patrón de textura (se dibuja encima del color base). */
function FabricPattern({ id, fabric, paint }: { id: string; fabric: Fabric; paint: Paint }) {
  const accent = paint.accent ?? shade(paint.color, -0.45);
  switch (fabric) {
    case 'denim':
      return (
        <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <rect width="6" height="6" fill="transparent" />
          <line x1="0" y1="1" x2="6" y2="1" stroke="#fff" strokeOpacity="0.16" strokeWidth="1.2" />
          <line x1="0" y1="4" x2="6" y2="4" stroke="#000" strokeOpacity="0.12" strokeWidth="1" />
        </pattern>
      );
    case 'glitter': {
      const rnd = seeded(id.length * 31 + 7);
      const dots: ReactNode[] = [];
      for (let i = 0; i < 26; i++) {
        const r = 0.5 + rnd() * 1.3;
        dots.push(
          <circle key={i} cx={rnd() * 30} cy={rnd() * 30} r={r} fill={rnd() > 0.45 ? '#fff' : accent} opacity={0.35 + rnd() * 0.65} />,
        );
      }
      return (
        <pattern id={id} width="30" height="30" patternUnits="userSpaceOnUse">
          {dots}
        </pattern>
      );
    }
    case 'leopard': {
      const rnd = seeded(91);
      const spots: ReactNode[] = [];
      for (let i = 0; i < 7; i++) {
        const x = rnd() * 44;
        const y = rnd() * 44;
        const rx = 3.5 + rnd() * 3;
        const ry = 2.5 + rnd() * 2.5;
        const rot = rnd() * 180;
        spots.push(
          <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={shade(paint.color, -0.25)} />
            <path
              d={`M${x - rx},${y} a${rx},${ry} 0 0 1 ${rx * 1.3},${-ry} M${x + rx * 0.2},${y + ry} a${rx},${ry} 0 0 0 ${rx * 0.8},${-ry * 1.3}`}
              stroke={accent}
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </g>,
        );
      }
      return (
        <pattern id={id} width="44" height="44" patternUnits="userSpaceOnUse">
          {spots}
        </pattern>
      );
    }
    case 'stars':
      return (
        <pattern id={id} width="34" height="34" patternUnits="userSpaceOnUse">
          <path d={star(9, 9, 5)} fill={accent} opacity="0.9" />
          <path d={star(26, 25, 3.5)} fill={accent} opacity="0.75" />
          <circle cx="26" cy="7" r="0.9" fill="#fff" />
        </pattern>
      );
    case 'plaid':
      return (
        <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect x="0" y="9" width="28" height="6" fill={accent} opacity="0.45" />
          <rect x="9" y="0" width="6" height="28" fill={accent} opacity="0.45" />
          <rect x="0" y="22" width="28" height="1.4" fill="#fff" opacity="0.35" />
          <rect x="22" y="0" width="1.4" height="28" fill="#fff" opacity="0.35" />
        </pattern>
      );
    case 'knit':
      return (
        <pattern id={id} width="6" height="8" patternUnits="userSpaceOnUse">
          <path d="M0,0 L3,4 L6,0 M0,4 L3,8 L6,4" stroke="#000" strokeOpacity="0.14" fill="none" strokeWidth="1" />
        </pattern>
      );
    case 'fur':
      return (
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
          <path d="M2,1 q2,6 0,12 M7,0 q-2,6 1,13 M11,2 q2,5 -1,11" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.3" fill="none" />
          <path d="M4,3 q1,5 -1,10 M9,1 q1,6 2,12" stroke="#000" strokeOpacity="0.16" strokeWidth="1.1" fill="none" />
        </pattern>
      );
    default:
      return null;
  }
}

interface FillProps {
  uid: string;
  id: string;
  d: string;
  paint: Paint;
  outline?: boolean;
  volume?: 'h' | 'v' | 'none';
  stroke?: string;
}

/**
 * Dibuja una pieza de tela: color base + textura + volumen + brillo + contorno.
 */
export function Fill({ uid, id, d, paint, outline = true, volume = 'h', stroke }: FillProps) {
  const fabric = paint.fabric ?? 'solid';
  const patId = `${uid}-${id}-pat`;
  const hasPattern = !['solid', 'satin', 'leather', 'chrome'].includes(fabric);
  const base = fabric === 'chrome' ? `url(#${uid}-chrome)` : paint.color;
  const isFur = fabric === 'fur';
  return (
    <g filter={isFur ? `url(#${uid}-fur)` : undefined}>
      {hasPattern && (
        <defs>
          <FabricPattern id={patId} fabric={fabric} paint={paint} />
        </defs>
      )}
      <path d={d} fill={base} />
      {fabric === 'denim' && <path d={d} fill={paint.color} filter={`url(#${uid}-denimNoise)`} opacity="0.55" />}
      {hasPattern && <path d={d} fill={`url(#${patId})`} />}
      {volume !== 'none' && <path d={d} fill={`url(#${uid}-vol${volume === 'h' ? 'H' : 'V'})`} />}
      {(fabric === 'leather' || fabric === 'satin' || fabric === 'chrome') && (
        <path d={d} fill={`url(#${uid}-gloss)`} opacity={fabric === 'satin' ? 0.6 : 0.95} />
      )}
      {outline && (
        <path d={d} fill="none" stroke={stroke ?? shade(paint.color, -0.55)} strokeOpacity="0.55" strokeWidth="1.4" strokeLinejoin="round" />
      )}
    </g>
  );
}
