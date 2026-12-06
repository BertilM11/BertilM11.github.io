import { useId, type PointerEvent as RPointerEvent } from 'react';
import { HAIR_COLOR_BY_ID, HAIR_STYLE_BY_ID } from '../data/beauty';
import { ITEM_BY_ID } from '../data/catalog';
import type { Character, CharacterLook, ClothingItem, Slot } from '../data/types';
import { Basics, BodyBase, HeadBase, Hands } from './Body';
import { ItemLayer } from './clothes';
import { Face } from './Face';
import { HairBack, HairFront } from './hair';
import { GlobalDefs } from './paint';

/**
 * Orden de superposición (de atrás hacia delante). Documentado también en
 * docs/ARQUITECTURA.md y ASSETS_REQUIRED.md.
 */
export const LAYER_ORDER = [
  'hairBack',
  'body',
  'basics',
  'shoes(bajo pantalón ancho)',
  'bottom',
  'shoes(sobre pierna/falda)',
  'top',
  'dress',
  'belt',
  'necklace',
  'jacket',
  'hands+nails',
  'bracelet',
  'bag',
  'head',
  'face+makeup',
  'earrings',
  'hairFront',
  'hairAccessory',
  'glasses',
] as const;

export type DollView = 'full' | 'face' | 'portrait';

const VIEWBOX: Record<DollView, string> = {
  full: '0 -30 400 1030',
  face: '78 70 244 280',
  portrait: '40 20 320 400',
};

interface DollProps {
  character: Character;
  look: CharacterLook;
  view?: DollView;
  className?: string;
  title?: string;
  /** Para el estudio de maquillaje: zona tocada. */
  onZonePointer?: (zone: string, e: RPointerEvent<SVGSVGElement>) => void;
}

function item(look: CharacterLook, slot: Slot): ClothingItem | undefined {
  const id = look.outfit[slot];
  return id ? ITEM_BY_ID[id] : undefined;
}

export function Doll({ character, look, view = 'full', className, title, onZonePointer }: DollProps) {
  const uid = 'd' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const face = character.face;
  const hairStyle = HAIR_STYLE_BY_ID[look.hair.style] ?? HAIR_STYLE_BY_ID['waves-long'];
  const hairColor = HAIR_COLOR_BY_ID[look.hair.color] ?? HAIR_COLOR_BY_ID['chestnut'];
  const L = (slot: Slot) => {
    const it = item(look, slot);
    return it ? <ItemLayer key={slot} uid={uid} item={it} /> : null;
  };
  const dress = item(look, 'dress');
  const bottom = dress ? undefined : item(look, 'bottom');
  const top = dress ? undefined : item(look, 'top');
  const fit = bottom?.art.kind === 'vector' ? bottom.art.params?.fit : undefined;
  const shoesUnder = bottom?.art.kind === 'vector' && bottom.art.shape === 'pants' && fit !== 'skinny';
  const nails = look.makeup.nails;

  const handlePointer = (e: RPointerEvent<SVGSVGElement>) => {
    if (!onZonePointer) return;
    const target = (e.target as Element).closest('[data-zone]');
    const zone = target?.getAttribute('data-zone');
    if (zone) onZonePointer(zone, e);
  };

  return (
    <svg
      viewBox={VIEWBOX[view]}
      className={className}
      role="img"
      aria-label={title ?? `${character.name}`}
      onPointerDown={onZonePointer ? handlePointer : undefined}
      onPointerMove={onZonePointer ? (e) => e.buttons && handlePointer(e) : undefined}
      preserveAspectRatio="xMidYMid meet"
    >
      <GlobalDefs uid={uid} />
      <HairBack uid={uid} shape={hairStyle.shape} color={hairColor} />
      <BodyBase uid={uid} face={face} />
      <Basics uid={uid} />
      {shoesUnder && L('shoes')}
      {bottom && <ItemLayer uid={uid} item={bottom} />}
      {!shoesUnder && L('shoes')}
      {top && <ItemLayer uid={uid} item={top} />}
      {dress && <ItemLayer uid={uid} item={dress} />}
      {L('belt')}
      {L('necklace')}
      {L('jacket')}
      <g data-zone="nails">
        <Hands uid={uid} face={face} nailColor={nails ? nails.color : undefined} />
      </g>
      {L('bracelet')}
      {L('bag')}
      <HeadBase uid={uid} face={face} />
      <Face uid={uid} face={face} makeup={look.makeup} />
      {L('earrings')}
      <HairFront uid={uid} shape={hairStyle.shape} color={hairColor} />
      {L('hairAccessory')}
      {L('glasses')}
    </svg>
  );
}
