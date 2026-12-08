import { memo, useId } from 'react';
import type { Character, ClothingItem, MakeupProduct, Slot } from '../data/types';
import { ItemLayer } from '../engine/clothes';
import { Doll } from '../engine/Doll';
import { GlobalDefs, mix, shade, starPath } from '../engine/paint';
import { K } from '../engine/assets';
import { premium } from '../engine/premium';
import { RasterImage } from '../engine/RasterLayer';

function PremiumThumb({ src }: { src: string }) {
  return <img className="thumb-svg thumb-img" src={src} alt="" draggable={false} loading="lazy" decoding="async" />;
}

const THUMB_BOX: Record<Slot, string> = {
  top: '120 365 160 150',
  bottom: '90 560 220 400',
  dress: '110 370 180 360',
  jacket: '70 355 260 280',
  shoes: '140 770 120 240',
  bag: '78 380 100 220',
  glasses: '84 90 232 180',
  earrings: '60 230 70 90',
  necklace: '160 335 80 90',
  bracelet: '90 590 44 32',
  hairAccessory: '110 90 180 70',
  belt: '135 565 130 45',
};

/** Miniatura de una prenda dibujada sola (sin cuerpo). */
export const ItemThumb = memo(function ItemThumb({ item }: { item: ClothingItem }) {
  const uid = 't' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const pt = premium.get(K.thumbItem(item.id));
  if (pt) return <PremiumThumb src={pt.src} />;
  let box = THUMB_BOX[item.slot];
  if (item.art.kind === 'vector' && item.art.params?.onHead) box = '84 -20 232 180';
  if (item.art.kind === 'vector' && item.art.shape === 'skirt') box = '125 560 150 112';
  const pa = premium.get(K.item(item.id));
  if (pa)
    return (
      <svg viewBox={box} className="thumb-svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <RasterImage asset={pa} />
      </svg>
    );
  return (
    <svg viewBox={box} className="thumb-svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <GlobalDefs uid={uid} />
      <ItemLayer uid={uid} item={item} />
    </svg>
  );
});

export const HairThumb = memo(function HairThumb({ character, style, color }: { character: Character; style: string; color: string }) {
  const pt = premium.get(K.thumbHair(style));
  if (pt) return <PremiumThumb src={pt.src} />;
  return <Doll character={character} look={{ outfit: {}, makeup: character.defaultLook.makeup, hair: { style, color } }} view="portrait" className="thumb-svg" detail="thumb" />;
});

/** Muestra de producto de maquillaje dibujada en SVG. */
export const ProductSwatch = memo(function ProductSwatch({ product }: { product: MakeupProduct }) {
  const uid = 'p' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const pt = premium.get(K.thumbMakeup(product.id));
  if (pt) return <PremiumThumb src={pt.src} />;
  const c = product.color;
  const dark = shade(c, -0.35);
  let art;
  switch (product.type) {
    case 'lipstick':
      art = (
        <g>
          <rect x="34" y="52" width="32" height="40" rx="4" fill={`url(#${uid}-chrome)`} />
          <rect x="38" y="30" width="24" height="26" rx="3" fill={`url(#${uid}-gold)`} />
          <path d="M40,32 L40,12 C40,8 60,2 60,10 L60,32 Z" fill={c} />
          <path d="M44,30 L44,12" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" />
        </g>
      );
      break;
    case 'gloss':
      art = (
        <g>
          <rect x="36" y="8" width="28" height="22" rx="5" fill="#2a1a26" />
          <rect x="34" y="28" width="32" height="64" rx="10" fill={mix(c, '#ffffff', 0.25)} opacity="0.85" stroke={dark} />
          <rect x="40" y="34" width="6" height="52" rx="3" fill="#fff" opacity="0.6" />
        </g>
      );
      break;
    case 'eyeshadow':
      art = (
        <g>
          <circle cx="50" cy="52" r="38" fill={`url(#${uid}-chrome)`} />
          <circle cx="50" cy="52" r="30" fill={c} />
          {product.variant === 'shimmer' && <circle cx="50" cy="52" r="30" fill="url(#glitterSw)" />}
          <ellipse cx="40" cy="40" rx="12" ry="6" fill="#fff" opacity="0.35" />
          <defs>
            <pattern id="glitterSw" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.9" fill="#fff" />
              <circle cx="6" cy="6" r="0.6" fill="#fff" />
            </pattern>
          </defs>
        </g>
      );
      break;
    case 'eyeliner':
      art = (
        <g transform="rotate(-35 50 50)">
          <rect x="44" y="20" width="12" height="66" rx="5" fill={c === '#150b12' ? '#2a1a26' : c} />
          <path d="M44,20 L50,4 L56,20 Z" fill={c} />
          <rect x="44" y="60" width="12" height="4" fill={`url(#${uid}-gold)`} />
          <path d="M18,86 C40,80 64,74 88,60" stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" transform="rotate(35 50 50)" />
        </g>
      );
      break;
    case 'lashes': {
      const len = product.variant === 'drama' ? 30 : product.variant === 'volume' ? 24 : 16;
      art = (
        <g>
          <path d="M18,64 C34,52 66,52 82,64" stroke="#1d0f17" strokeWidth="4" fill="none" />
          {Array.from({ length: 9 }).map((_, i) => {
            const x = 22 + i * 7;
            const y = 60 - Math.sin((i / 8) * Math.PI) * 6;
            return <path key={i} d={`M${x},${y} q${-4 + i},${-len / 2} ${-8 + i * 1.6},${-len}`} stroke="#1d0f17" strokeWidth="2.2" fill="none" strokeLinecap="round" />;
          })}
        </g>
      );
      break;
    }
    case 'blush':
    case 'highlighter':
      art = (
        <g>
          <rect x="12" y="18" width="76" height="68" rx="16" fill={`url(#${uid}-chrome)`} />
          <ellipse cx="50" cy="52" rx="30" ry="26" fill={c} />
          {product.type === 'highlighter' && <ellipse cx="50" cy="52" rx="30" ry="26" fill={`url(#${uid}-gloss)`} />}
          <path d="M28,44 C38,36 58,34 70,42" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" fill="none" />
        </g>
      );
      break;
    case 'brows':
      art = (
        <g>
          <path d="M14,62 C30,36 62,28 88,44 C86,50 84,52 80,51 C60,40 38,44 14,62 Z" fill={c} />
          <rect x="30" y="72" width="56" height="9" rx="4" fill={c} transform="rotate(-12 58 76)" />
        </g>
      );
      break;
    case 'nails':
      art = (
        <g>
          <rect x="38" y="6" width="24" height="26" rx="4" fill="#2a1a26" />
          <path d="M28,34 L72,34 L78,88 C78,94 22,94 22,88 Z" fill={product.variant === 'chrome' ? `url(#${uid}-chrome)` : c} stroke={dark} />
          <NailDesign variant={product.variant ?? 'solid'} color={c} x={50} y={64} scale={1.6} uid={uid} />
          <rect x="30" y="40" width="6" height="40" rx="3" fill="#fff" opacity="0.45" />
        </g>
      );
      break;
  }
  return (
    <svg viewBox="0 0 100 100" className="thumb-svg" aria-hidden="true">
      <GlobalDefs uid={uid} />
      {art}
    </svg>
  );
});

export function NailDesign({ variant, x, y, scale = 1 }: { variant: string; color?: string; x: number; y: number; scale?: number; uid?: string }) {
  const s = scale;
  switch (variant) {
    case 'french':
      return <path d={`M${x - 9 * s},${y - 12 * s} q${9 * s},${-6 * s} ${18 * s},0 l0,${-6 * s} l${-18 * s},0 Z`} fill="#fff" opacity="0.95" />;
    case 'glitter':
      return (
        <g fill="#fff">
          {[
            [-4, -6],
            [3, -2],
            [-2, 4],
            [5, 6],
            [0, -10],
          ].map(([dx, dy], i) => (
            <circle key={i} cx={x + dx * s} cy={y + dy * s} r={1 * s} />
          ))}
        </g>
      );
    case 'stars':
      return (
        <g fill="#ffd6f0">
          <path d={starPath(x, y - 4 * s, 4.5 * s)} />
          <path d={starPath(x + 4 * s, y + 6 * s, 2.5 * s)} />
        </g>
      );
    case 'hearts':
      return <path d={`M${x},${y + 5 * s} C${x - 9 * s},${y - 1 * s} ${x - 6 * s},${y - 9 * s} ${x},${y - 4 * s} C${x + 6 * s},${y - 9 * s} ${x + 9 * s},${y - 1 * s} ${x},${y + 5 * s} Z`} fill="#ff4f9a" />;
    case 'leopard':
      return (
        <g fill="none" stroke="#3a2214" strokeWidth={1.4 * s}>
          <path d={`M${x - 5 * s},${y - 6 * s} a${2.5 * s},${2 * s} 0 1 1 ${4 * s},${-1 * s}`} />
          <path d={`M${x + 1 * s},${y + 3 * s} a${2.5 * s},${2 * s} 0 1 1 ${4 * s},${-1 * s}`} />
        </g>
      );
    case 'chrome':
      return <rect x={x - 2 * s} y={y - 12 * s} width={3 * s} height={20 * s} rx={1.5 * s} fill="#fff" opacity="0.7" />;
    default:
      return null;
  }
}
