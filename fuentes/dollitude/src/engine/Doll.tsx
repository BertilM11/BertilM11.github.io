import { useId, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { HAIR_COLOR_BY_ID, HAIR_STYLE_BY_ID } from '../data/beauty';
import { ITEM_BY_ID } from '../data/catalog';
import type { Character, CharacterLook, ClothingItem, MakeupType, Slot } from '../data/types';
import { K, makeupMaskName, type Registry } from './assets';
import { registryFor, type Detail } from './premium';
import { Basics, BodyBase, HeadBase, Hands } from './Body';
import { ItemLayer } from './clothes';
import { Face } from './Face';
import { HairBack, HairFront } from './hair';
import { GlobalDefs, shade } from './paint';
import { MaskedPaint, RasterImage, TintedRaster, ZoneHits, type MakeupBlend } from './RasterLayer';
import { nailStrength } from './nails';

export { DEPTH, LAYER_ORDER } from './depth';

export type DollView = 'full' | 'face' | 'portrait' | 'hands';

const VIEWBOX: Record<DollView, string> = {
  full: '0 -30 400 1030',
  face: '78 70 244 280',
  portrait: '40 20 320 400',
  hands: '60 584 116 116', // primer plano de una mano (el esmalte se aplica a las dos)
};

/** Modo de fusión e intensidad de cada cosmético sobre su máscara. */
const MAKEUP_PAINT: Record<Exclude<MakeupType, 'nails'>, { blend: MakeupBlend; base: number; gain: number; white?: boolean; skinTint?: boolean; extra?: { blend: MakeupBlend; base: number; gain: number } }> = {
  // 1.1.0: la sombra ya no depende de «mix-blend-mode» (en iPhone desaparecía al añadir el
  // delineador). Se pinta en modo normal con el color ya multiplicado por el tono del párpado,
  // que da el mismo resultado que «multiplicar» sobre la piel y se apila siempre por orden.
  eyeshadow: { blend: 'normal', base: 0.15, gain: 0.8, skinTint: true },
  blush: { blend: 'multiply', base: 0.12, gain: 0.6 },
  highlighter: { blend: 'screen', base: 0.2, gain: 0.75 },
  // normal para que también se vean colores más claros que la ceja (rubio)
  brows: { blend: 'normal', base: 0.2, gain: 0.55 },
  // multiplicar conserva el volumen y los brillos del labio; la pasada normal da cobertura
  lipstick: { blend: 'multiply', base: 0.2, gain: 0.7, extra: { blend: 'normal', base: 0.08, gain: 0.4 } },
  gloss: { blend: 'screen', base: 0.3, gain: 0.7, white: true },
  eyeliner: { blend: 'normal', base: 0.4, gain: 0.6 },
  lashes: { blend: 'normal', base: 0.6, gain: 0.4 },
};
/** Tono medio de la piel del párpado de cada cabeza premium (bajo la máscara de sombra, ajustado
 *  para igualar en pantalla la sombra de 1.0.2; los recursos no cambian). */
const LID_SKIN: Record<string, string> = { nina: '#ab6c55', lia: '#ba8870', vera: '#b07a62', sofi: '#895237' };

/** Color resultante de multiplicar dos colores (#rrggbb). */
export function multiplyHex(a: string, b: string): string {
  const ch = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return `#${[0, 1, 2].map((i) => Math.round((ch(a, i) * ch(b, i)) / 255).toString(16).padStart(2, '0')).join('')}`;
}

const MAKEUP_ORDER: Array<Exclude<MakeupType, 'nails'>> = ['eyeshadow', 'blush', 'highlighter', 'brows', 'lipstick', 'gloss', 'eyeliner', 'lashes'];

interface DollProps {
  character: Character;
  look: CharacterLook;
  view?: DollView;
  className?: string;
  title?: string;
  /** Respiración suave e iluminación de contorno. */
  animated?: boolean;
  /** Registro de recursos (se puede inyectar en pruebas). Por defecto, el del perfil actual. */
  registry?: Registry;
  /** Detalle: «close» para primeros planos grandes (rostro y manos a resolución original
   *  también en móviles), «thumb» para miniaturas. Por defecto según el perfil. */
  detail?: Detail;
  /** Para el estudio de maquillaje: zona tocada. */
  onZonePointer?: (zone: string, e: RPointerEvent<SVGSVGElement>) => void;
}

function itemOf(look: CharacterLook, slot: Slot): ClothingItem | undefined {
  const id = look.outfit[slot];
  return id ? ITEM_BY_ID[id] : undefined;
}

export function Doll({ character, look, view = 'full', className, title, animated, registry: injected, detail = 'auto', onZonePointer }: DollProps) {
  const registry = injected ?? registryFor(view, detail);
  const uid = 'd' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const cid = character.id;
  const face = character.face;
  const hairStyle = HAIR_STYLE_BY_ID[look.hair.style] ?? HAIR_STYLE_BY_ID['waves-long'];
  const hairColor = HAIR_COLOR_BY_ID[look.hair.color] ?? HAIR_COLOR_BY_ID['chestnut'];

  /* ---- capas de objetos: premium si existe, si no vectorial ---- */
  const itemLayer = (it: ClothingItem | undefined, layerName: string) => {
    if (!it) return null;
    const a = registry.get(K.item(it.id), cid);
    return a ? <RasterImage key={it.id} asset={a} layer={layerName} /> : <ItemLayer key={it.id} uid={uid} item={it} />;
  };
  const dress = itemOf(look, 'dress');
  const bottom = dress ? undefined : itemOf(look, 'bottom');
  const top = dress ? undefined : itemOf(look, 'top');
  const fit = bottom?.art.kind === 'vector' ? bottom.art.params?.fit : undefined;
  const shoesUnder = bottom?.art.kind === 'vector' && bottom.art.shape === 'pants' && fit !== 'skinny';

  /* Variante condicionada al vestido: si hay un arte premium específico para esta
     combinación (items/variants/<vestido>/<prenda>), se usa en lugar del normal.
     Hoy solo existe para los cinturones con dress-babydoll. Sin variante, nada cambia. */
  const belt = itemOf(look, 'belt');
  const beltVariant = belt && dress ? registry.get(K.itemVariant(belt.id, dress.id), cid) : null;

  const backs: ReactNode[] = (['jacket', 'bag'] as Slot[])
    .map((s) => itemOf(look, s))
    .filter((it): it is ClothingItem => !!it)
    .map((it) => {
      const a = registry.get(K.itemBack(it.id), cid);
      return a ? <RasterImage key={`${it.id}-back`} asset={a} layer="itemBack" /> : null;
    });

  /* ---- pelo ---- */
  const hairBackAsset = registry.get(K.hairBack(hairStyle.id), cid);
  const hairFrontAsset = registry.get(K.hairFront(hairStyle.id), cid);
  const hairShine = registry.get(K.hairShine(hairStyle.id), cid);
  const hairRamp = [shade(hairColor.shade, -0.55), hairColor.shade, hairColor.base, hairColor.shine];
  const hairBack = hairBackAsset ? (
    <TintedRaster uid={uid} asset={hairBackAsset} color={hairColor.base} ramp={hairRamp} layer="hairBack" />
  ) : (
    <HairBack uid={uid} shape={hairStyle.shape} color={hairColor} />
  );
  const hairFront = hairFrontAsset ? (
    <g>
      <TintedRaster uid={uid} asset={hairFrontAsset} color={hairColor.base} ramp={hairRamp} layer="hairFront" />
      {hairShine && <RasterImage asset={hairShine} style={{ mixBlendMode: 'screen' }} />}
    </g>
  ) : (
    <HairFront uid={uid} shape={hairStyle.shape} color={hairColor} />
  );

  /* ---- cuerpo, manos y cabeza ---- */
  const bodyAsset = registry.get(K.body(cid));
  const underwear = registry.get(K.underwear(), cid);
  const handsAsset = registry.get(K.hands(cid));
  const nailsMask = registry.get(K.nailsMask(cid));
  const headAsset = registry.get(K.head(cid));
  const nails = look.makeup.nails;

  const handsLayer = handsAsset ? (
    <g>
      <RasterImage asset={handsAsset} layer="hands" />
      {nails && nailsMask && <MaskedPaint uid={uid} mask={nailsMask} color={nails.color} opacity={nailStrength(nails.intensity)} layer="nails" />}
      {nails && nails.variant && registry.get(K.nailDesign(nails.variant), cid) && (
        <RasterImage asset={registry.get(K.nailDesign(nails.variant), cid)!} layer="nails" style={{ opacity: nailStrength(nails.intensity) }} />
      )}
    </g>
  ) : (
    <Hands uid={uid} face={face} nailColor={nails ? nails.color : undefined} nailOpacity={nails ? nailStrength(nails.intensity) : undefined} />
  );

  const headLayer = headAsset ? (
    <g>
      <RasterImage asset={headAsset} layer="head" />
      <g data-layer="makeup">
        {MAKEUP_ORDER.map((type) => {
          const m = look.makeup[type];
          if (!m) return null;
          const mask = registry.get(K.mask(cid, makeupMaskName(type, m.variant)));
          if (!mask) return null;
          const cfg = MAKEUP_PAINT[type];
          return (
            <g key={type}>
              <MaskedPaint
                uid={uid}
                mask={mask}
                color={cfg.white ? '#ffffff' : cfg.skinTint ? multiplyHex(LID_SKIN[cid] ?? face.skin, m.color) : m.color}
                opacity={cfg.base + m.intensity * cfg.gain}
                blend={cfg.blend}
                layer={`makeup-${type}`}
              />
              {cfg.extra && <MaskedPaint uid={`${uid}x`} mask={mask} color={m.color} opacity={cfg.extra.base + m.intensity * cfg.extra.gain} blend={cfg.extra.blend} />}
            </g>
          );
        })}
      </g>
      {onZonePointer && <ZoneHits zones={headAsset.meta.zones} />}
    </g>
  ) : (
    <g>
      <HeadBase uid={uid} face={face} />
      <Face uid={uid} face={face} makeup={look.makeup} />
    </g>
  );

  const handlePointer = (e: RPointerEvent<SVGSVGElement>) => {
    if (!onZonePointer) return;
    const target = (e.target as Element).closest('[data-zone]');
    const zone = target?.getAttribute('data-zone');
    if (zone) onZonePointer(zone, e);
  };

  return (
    <svg
      viewBox={VIEWBOX[view]}
      className={`doll ${animated ? 'doll-animated' : ''} ${className ?? ''}`}
      role="img"
      aria-label={title ?? character.name}
      onPointerDown={onZonePointer ? handlePointer : undefined}
      onPointerMove={onZonePointer ? (e) => e.buttons && handlePointer(e) : undefined}
      preserveAspectRatio="xMidYMid meet"
      data-premium-count={registry.keys().length}
    >
      <GlobalDefs uid={uid} />
      <g className="doll-body">
        {hairBack}
        {backs}
        {bodyAsset ? <RasterImage asset={bodyAsset} layer="body" /> : <BodyBase uid={uid} face={face} />}
        {/* un cuerpo premium trae su ropa interior integrada: sin capa vectorial encima */}
        {underwear ? <RasterImage asset={underwear} layer="basics" /> : bodyAsset ? null : <Basics uid={uid} />}
        {shoesUnder && itemLayer(itemOf(look, 'shoes'), 'shoes')}
        {itemLayer(bottom, 'bottom')}
        {!shoesUnder && itemLayer(itemOf(look, 'shoes'), 'shoes')}
        {itemLayer(top, 'top')}
        {itemLayer(dress, 'dress')}
        {beltVariant ? <RasterImage key={beltVariant.key} asset={beltVariant} layer="belt" /> : itemLayer(belt, 'belt')}
        {itemLayer(itemOf(look, 'necklace'), 'necklace')}
        {itemLayer(itemOf(look, 'jacket'), 'jacket')}
        <g data-zone="nails">
          {handsLayer}
          {/* manos premium: las imágenes no reciben toques, así que se añade una zona invisible */}
          {handsAsset && onZonePointer && (
            <g data-layer="zones">
              <rect x="94" y="600" width="34" height="86" rx="14" fill="#fff" fillOpacity="0" />
              <rect x="272" y="600" width="34" height="86" rx="14" fill="#fff" fillOpacity="0" />
            </g>
          )}
        </g>
        {itemLayer(itemOf(look, 'bracelet'), 'bracelet')}
        {itemLayer(itemOf(look, 'bag'), 'bag')}
        {headLayer}
        {itemLayer(itemOf(look, 'earrings'), 'earrings')}
        {hairFront}
        {itemLayer(itemOf(look, 'hairAccessory'), 'hairAccessory')}
        {itemLayer(itemOf(look, 'glasses'), 'glasses')}
      </g>
    </svg>
  );
}
