import type { CSSProperties } from 'react';
import { DEFAULT_ZONES, toCanvas, type Asset, type AssetMeta } from './assets';

/** Capa PNG/WebP colocada en el lienzo de la muñeca según su caja normalizada. */
export function RasterImage({ asset, layer, style }: { asset: Asset; layer?: string; style?: CSSProperties }) {
  const b = toCanvas(asset.box);
  return <image href={asset.src} x={b.x} y={b.y} width={b.w} height={b.h} preserveAspectRatio="none" data-layer={layer} data-premium="true" style={style} />;
}

/**
 * Capa en escala de grises teñida con un color (peinados, esmaltes).
 * multiplicar conserva luces y sombras del arte original.
 */
export function TintedRaster({ uid, asset, color, layer }: { uid: string; asset: Asset; color: string; layer?: string }) {
  const fid = `${uid}-tint-${asset.key.replace(/[^a-z0-9]/gi, '')}`;
  return (
    <g data-layer={layer} data-premium="true">
      <defs>
        <filter id={fid} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feFlood floodColor={color} result="c" />
          <feBlend in="SourceGraphic" in2="c" mode="multiply" result="m" />
          <feComposite in="m" in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${fid})`}>
        <RasterImage asset={asset} />
      </g>
    </g>
  );
}

export type MakeupBlend = 'normal' | 'multiply' | 'screen' | 'soft-light' | 'overlay';

/**
 * Pinta un color a través de una máscara en escala de grises
 * (blanco = 100 % de aplicación). Así se aplican labial, sombras, rubor, etc.
 * con bordes suaves, transparencia e intensidad variable.
 */
export function MaskedPaint({
  uid,
  mask,
  color,
  opacity,
  blend = 'normal',
  layer,
}: {
  uid: string;
  mask: Asset;
  color: string;
  opacity: number;
  blend?: MakeupBlend;
  layer?: string;
}) {
  const mid = `${uid}-mask-${mask.key.replace(/[^a-z0-9]/gi, '')}`;
  const b = toCanvas(mask.box);
  return (
    <g data-layer={layer} data-premium="true" style={{ mixBlendMode: blend }}>
      <defs>
        <mask id={mid} maskUnits="userSpaceOnUse" x={b.x} y={b.y} width={b.w} height={b.h} style={{ maskType: 'luminance' }}>
          <image href={mask.src} x={b.x} y={b.y} width={b.w} height={b.h} preserveAspectRatio="none" />
        </mask>
      </defs>
      <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={color} opacity={Math.max(0, Math.min(1, opacity))} mask={`url(#${mid})`} />
    </g>
  );
}

/** Zonas táctiles invisibles para maquillar sobre una cabeza premium. */
export function ZoneHits({ zones }: { zones?: AssetMeta['zones'] }) {
  const z = { ...DEFAULT_ZONES, ...(zones ?? {}) };
  return (
    <g data-layer="zones">
      {(Object.keys(z) as Array<keyof typeof z>).map((name) => (
        <g key={name} data-zone={name}>
          {z[name].map((s, i) => (
            <ellipse key={i} cx={s.cx * 400} cy={s.cy * 1000} rx={s.rx * 400} ry={s.ry * 1000} fill="#fff" fillOpacity="0" />
          ))}
        </g>
      ))}
    </g>
  );
}
