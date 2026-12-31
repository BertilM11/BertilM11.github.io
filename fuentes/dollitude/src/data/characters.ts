import type { Character, MakeupState } from './types';
import { MAKEUP_BY_ID } from './beauty';

function mk(entries: Array<[string, number]>): MakeupState {
  const out: MakeupState = {};
  for (const [id, intensity] of entries) {
    const p = MAKEUP_BY_ID[id];
    out[p.type] = { productId: id, color: p.color, variant: p.variant, intensity };
  }
  return out;
}

export const CHARACTERS: Character[] = [
  {
    id: 'nina',
    name: 'Darlin',
    style: 'Glam Y2K',
    personality: 'Segura, carismática y siempre lista para la foto. Ama el brillo, el rosa y los peinados con volumen.',
    tagline: 'Más brillo, menos drama.',
    face: {
      skin: '#e2a882',
      skinShade: '#b9785a',
      skinLight: '#f6caa9',
      iris: '#8a5a2b',
      lipBase: '#c77a83',
      browColor: '#4a2a1c',
      eyeTilt: -4,
      eyeScale: 1.06,
      lipScale: 1,
      beautyMark: 'eye',
    },
    defaultLook: {
      hair: { style: 'waves-long', color: 'chestnut' },
      outfit: {
        top: 'top-butterfly-cami',
        bottom: 'pants-cargo-denim',
        jacket: 'jacket-fur-pink',
        shoes: 'shoes-platform-black',
        bag: 'bag-baguette-pink',
        earrings: 'earrings-hoops-gold',
        hairAccessory: 'hair-clips-gold',
        belt: 'belt-brown-gold',
      },
      makeup: mk([
        ['lip-mauve', 0.55],
        ['gloss-pink', 0.7],
        ['liner-wing', 0.8],
        ['lash-volume', 0.8],
        ['blush-pink', 0.35],
        ['shadow-pink', 0.35],
        ['nail-pink-solid', 1],
      ]),
    },
  },
  {
    id: 'lia',
    name: 'Lia',
    style: 'Pink Luxury',
    personality: 'Dulce pero exigente con los detalles. Colecciona bolsos, gafas de sol y todo lo que sea rosa pastel.',
    tagline: 'El rosa también es poder.',
    face: {
      skin: '#f1c2a4',
      skinShade: '#c98f74',
      skinLight: '#ffe0cb',
      iris: '#6d7f52',
      lipBase: '#d98a95',
      browColor: '#9a7448',
      eyeTilt: -2,
      eyeScale: 1.08,
      lipScale: 0.97,
      beautyMark: 'cheek',
    },
    defaultLook: {
      hair: { style: 'ponytail-high', color: 'blonde' },
      outfit: {
        top: 'top-heart-cami',
        bottom: 'skirt-pleated-pink',
        shoes: 'shoes-boots-white',
        bag: 'bag-baguette-cream',
        earrings: 'earrings-hoops-silver',
        glasses: 'glasses-cat-pink-head',
        bracelet: 'bracelet-bangles',
        belt: 'belt-studded',
      },
      makeup: mk([
        ['lip-bubblegum', 0.5],
        ['gloss-clear', 0.85],
        ['liner-wing', 0.6],
        ['lash-volume', 0.7],
        ['blush-pink', 0.45],
        ['hl-rose', 0.5],
        ['brow-blonde', 0.6],
        ['nail-french', 1],
      ]),
    },
  },
  {
    id: 'vera',
    name: 'Daniela',
    style: 'Rock Fashion',
    personality: 'Creativa, directa y fan de los conciertos. Mezcla cuero, cadenas y estrellas sin pedir permiso.',
    tagline: 'Si brilla, que sea en negro.',
    face: {
      skin: '#e9b896',
      skinShade: '#bf8566',
      skinLight: '#fbd6bb',
      iris: '#4a2b1a',
      lipBase: '#c27884',
      browColor: '#140c10',
      eyeTilt: -7,
      eyeScale: 1.04,
      lipScale: 0.98,
    },
    defaultLook: {
      hair: { style: 'straight-long', color: 'black' },
      outfit: {
        top: 'top-star-tank',
        bottom: 'pants-cargo-black',
        shoes: 'shoes-platform-black',
        earrings: 'earrings-hoops-silver',
        hairAccessory: 'hair-star-clip',
        necklace: 'necklace-heart',
        bracelet: 'bracelet-studded',
        belt: 'belt-studded',
      },
      makeup: mk([
        ['lip-mauve', 0.6],
        ['gloss-clear', 0.6],
        ['liner-cat', 0.9],
        ['lash-drama', 0.8],
        ['shadow-smoky', 0.35],
        ['blush-berry', 0.25],
        ['brow-black', 0.8],
        ['nail-black-solid', 1],
      ]),
    },
  },
  {
    id: 'sofi',
    name: 'Kattie',
    style: 'Street Luxury',
    personality: 'Relajada, original y con un ojo increíble para combinar estampados. Su firma: leopardo y peluche.',
    tagline: 'Calle con corona.',
    face: {
      skin: '#a8714e',
      skinShade: '#7a4a2f',
      skinLight: '#c88f68',
      iris: '#7a4a1f',
      lipBase: '#9a5a5a',
      browColor: '#2a160d',
      eyeTilt: -3,
      eyeScale: 1.07,
      lipScale: 1.04,
      freckles: true,
    },
    defaultLook: {
      hair: { style: 'curls-long', color: 'espresso' },
      outfit: {
        top: 'top-leopard-corset',
        bottom: 'skirt-olive-utility',
        jacket: 'jacket-fur-black',
        shoes: 'shoes-boots-black-warm',
        bag: 'bag-baguette-black',
        earrings: 'earrings-hoops-gold',
        belt: 'belt-brown-gold',
      },
      makeup: mk([
        ['lip-nude', 0.6],
        ['gloss-gold', 0.75],
        ['liner-wing', 0.8],
        ['lash-volume', 0.85],
        ['shadow-bronze', 0.45],
        ['hl-gold', 0.3],
        ['blush-peach', 0.3],
        ['nail-leopard', 1],
      ]),
    },
  },
];

export const CHARACTER_BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));
