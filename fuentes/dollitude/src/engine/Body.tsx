import type { FaceTraits } from '../data/types';
import { ARM, LEG, mirrorPts, range, smooth, symmetric, torsoHalf, type Pt } from './geometry';
import { shade } from './paint';

/* ---------- contornos reutilizables (también los usan las prendas) ---------- */

export function torsoOutline(): Pt[] {
  const left: Pt[] = [
    [186, 366],
    [172, 380],
    [152, 387],
    [141, 397],
  ];
  for (const y of range(412, 612, 8)) left.push([200 - torsoHalf(y), y]);
  return symmetric(left);
}

export function legOutline(): Pt[] {
  const outer: Pt[] = LEG.map(([y, o]) => [o, y]);
  const inner: Pt[] = LEG.map(([y, , i]) => [i, y]).reverse() as Pt[];
  return [...outer, [170, 912], [184, 912], ...inner];
}

export function armOutline(): Pt[] {
  const outer: Pt[] = ARM.map(([y, o]) => [o, y]);
  const inner: Pt[] = ARM.map(([y, , i]) => [i, y]).reverse() as Pt[];
  return [[150, 392], ...outer, [112, 628], ...inner, [158, 410]];
}

const HAND_L =
  'M103,618 C97,636 98,656 103,668 C106,677 112,681 117,676 C121,671 122,660 122,648 C123,636 122,626 120,618 Z';
const FOOT_L = 'M168,902 C165,928 168,952 176,966 C183,955 188,930 187,902 Z';

export const FACE_PATH =
  'M200,92 C268,92 304,140 305,204 C306,252 288,292 252,318 C234,331 216,339 200,339 C184,339 166,331 148,318 C112,292 94,252 95,204 C96,140 132,92 200,92 Z';

interface SkinProps {
  uid: string;
  face: FaceTraits;
}

function SkinPath({ uid, d, face, vol = 'H' }: { uid: string; d: string; face: FaceTraits; vol?: 'H' | 'V' }) {
  return (
    <g>
      <path d={d} fill={face.skin} />
      <path d={d} fill={`url(#${uid}-vol${vol})`} opacity="0.85" />
      <path d={d} fill="none" stroke={face.skinShade} strokeWidth="1.3" strokeOpacity="0.7" />
    </g>
  );
}

/** Piernas, torso, brazos y cuello. Las manos van en <Hands/> (por encima de mangas). */
export function BodyBase({ uid, face }: SkinProps) {
  const leg = smooth(legOutline(), true);
  const legR = smooth(mirrorPts(legOutline()), true);
  const arm = smooth(armOutline(), true);
  const armR = smooth(mirrorPts(armOutline()), true);
  const torso = smooth(torsoOutline(), true, 0.8);
  return (
    <g>
      <ellipse cx="200" cy="968" rx="70" ry="12" fill={`url(#${uid}-shadow)`} />
      <SkinPath uid={uid} d={leg} face={face} />
      <SkinPath uid={uid} d={legR} face={face} />
      <SkinPath uid={uid} d={FOOT_L} face={face} />
      <g transform="translate(400,0) scale(-1,1)">
        <SkinPath uid={uid} d={FOOT_L} face={face} />
      </g>
      {/* rodillas */}
      <path d="M166,768 q9,6 20,0 M214,768 q9,6 20,0" stroke={face.skinShade} strokeOpacity="0.5" fill="none" strokeWidth="1.4" />
      <SkinPath uid={uid} d={arm} face={face} />
      <SkinPath uid={uid} d={armR} face={face} />
      {/* cuello */}
      <path d="M184,300 L184,372 C194,378 206,378 216,372 L216,300 Z" fill={face.skin} />
      <path d="M184,320 C192,338 208,338 216,320 L216,345 C206,352 194,352 184,345 Z" fill={face.skinShade} opacity="0.55" />
      <SkinPath uid={uid} d={torso} face={face} />
      {/* clavículas, ombligo y busto */}
      <path d="M168,392 q16,6 26,2 M232,392 q-16,6 -26,2" stroke={face.skinShade} strokeOpacity="0.6" fill="none" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M200,528 q-2,5 0,8" stroke={shade(face.skinShade, -0.2)} strokeOpacity="0.6" fill="none" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

/** Ropa interior neutra para que la muñeca nunca quede "sin ropa". */
export function Basics({ uid }: { uid: string }) {
  const top = smooth(
    [
      [146, 418],
      [170, 412],
      [200, 420],
      [230, 412],
      [254, 418],
      [256, 448],
      [230, 455],
      [200, 450],
      [170, 455],
      [144, 448],
    ],
    true,
  );
  const bottom = smooth(
    [
      [151, 580],
      [200, 584],
      [249, 580],
      [250, 600],
      [222, 632],
      [200, 644],
      [178, 632],
      [150, 600],
    ],
    true,
  );
  return (
    <g>
      <path d={top} fill="#e9d3de" />
      <path d={top} fill={`url(#${uid}-volH)`} />
      <path d={bottom} fill="#e9d3de" />
      <path d={bottom} fill={`url(#${uid}-volH)`} />
      <path d={top} fill="none" stroke="#b58ea3" strokeWidth="1.2" />
      <path d={bottom} fill="none" stroke="#b58ea3" strokeWidth="1.2" />
    </g>
  );
}

export const NAIL_POINTS: Pt[] = [
  [104, 668],
  [109.5, 675],
  [116, 674],
];

export function Hands({ uid, face, nailColor, nailOpacity = 1 }: SkinProps & { nailColor?: string; nailOpacity?: number }) {
  const hand = (
    <g>
      <SkinPath uid={uid} d={HAND_L} face={face} vol="V" />
      <path d="M107,658 L106,670 M112,660 L111,676 M117,658 L117,673" stroke={face.skinShade} strokeOpacity="0.6" strokeWidth="1" />
      {nailColor && (
        <g opacity={nailOpacity} data-layer="nails">
          {NAIL_POINTS.map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="2.4" ry="3.4" fill={nailColor} stroke={shade(nailColor, -0.4)} strokeWidth="0.5" />
          ))}
        </g>
      )}
    </g>
  );
  return (
    <g>
      {hand}
      <g transform="translate(400,0) scale(-1,1)">{hand}</g>
    </g>
  );
}

/** Cabeza: forma del rostro y orejas (los rasgos van en <Face/>). */
export function HeadBase({ uid, face }: SkinProps) {
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-faceLight`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor={face.skinLight} stopOpacity="0.8" />
          <stop offset="0.55" stopColor={face.skinLight} stopOpacity="0" />
          <stop offset="1" stopColor={face.skinShade} stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="232" rx="12" ry="20" fill={face.skin} stroke={face.skinShade} strokeWidth="1.2" />
      <ellipse cx="300" cy="232" rx="12" ry="20" fill={face.skin} stroke={face.skinShade} strokeWidth="1.2" />
      <path d={FACE_PATH} fill={face.skin} />
      <path d={FACE_PATH} fill={`url(#${uid}-faceLight)`} />
      <path d={FACE_PATH} fill="none" stroke={face.skinShade} strokeWidth="1.4" />
    </g>
  );
}
