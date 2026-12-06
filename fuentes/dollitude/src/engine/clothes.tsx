import type { ReactNode } from 'react';
import type { ClothingItem, Paint } from '../data/types';
import { armInner, armOuter, legInner, legOuter, mirrorPts, poly, range, smooth, torsoHalf, type Pt } from './geometry';
import { Fill, shade, starPath } from './paint';

type P = Record<string, number | string | boolean>;
interface Ctx {
  uid: string;
  item: ClothingItem;
  p: P;
  paint: Paint;
}

const num = (p: P, k: string, d: number) => (typeof p[k] === 'number' ? (p[k] as number) : d);
const str = (p: P, k: string, d: string) => (typeof p[k] === 'string' ? (p[k] as string) : d);
const bool = (p: P, k: string) => p[k] === true;

const metal = (uid: string, accent?: string) => (accent === 'gold' ? `url(#${uid}-gold)` : `url(#${uid}-chrome)`);
const id = (c: Ctx, part: string) => `${c.item.id}-${part}`;

function Mirror({ children }: { children: ReactNode }) {
  return <g transform="translate(400,0) scale(-1,1)">{children}</g>;
}

/* ============================== TOPS ============================== */

function bodySide(from: number, to: number, ease: number, steps = 6): Pt[] {
  return range(from, to, steps).map((y) => [200 - torsoHalf(y) - ease, y] as Pt);
}

function Motif({ kind, x, y, s, color, uid }: { kind: string; x: number; y: number; s: number; color: string; uid: string }) {
  switch (kind) {
    case 'heart':
      return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0,8 C-14,-2 -10,-14 0,-6 C10,-14 14,-2 0,8 Z" fill={color} stroke="#fff" strokeWidth="1.2" strokeDasharray="1.5 2" />
        </g>
      );
    case 'butterfly':
      return (
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0,0 C-6,-14 -20,-14 -16,-2 C-20,6 -8,10 0,2 C8,10 20,6 16,-2 C20,-14 6,-14 0,0 Z" fill={color} stroke="#fff" strokeWidth="0.9" />
          <path d="M0,-6 L0,8" stroke="#2a0f1f" strokeWidth="1.6" />
        </g>
      );
    case 'star':
      return (
        <g>
          <path d={starPath(x, y, 15 * s)} fill="none" stroke={color} strokeWidth="2.4" />
          <path d={starPath(x, y, 10 * s)} fill={color} />
        </g>
      );
    case 'rhinestones':
      return (
        <g>
          {range(-20, 20, 8).map((dx, i) => (
            <circle key={i} cx={x + dx} cy={y + Math.abs(dx) * 0.2} r="1.6" fill={metal(uid, 'chrome')} />
          ))}
        </g>
      );
    default:
      return null;
  }
}

/** Torso de una blusa (sin mangas). */
function topBody(neck: string, hem: number, ease: number, straps: boolean): Pt[] {
  if (straps) {
    // escote recto/corazón entre las axilas
    const left: Pt[] = [
      [200 - torsoHalf(414) - ease, 414],
      ...bodySide(430, hem, ease, 6),
      [200, hem + 2],
    ];
    const right = mirrorPts(left.slice(0, -1)).reverse();
    const top: Pt[] =
      neck === 'sweetheart'
        ? [
            [226, 410],
            [212, 414],
            [200, 424],
            [188, 414],
            [174, 410],
          ]
        : neck === 'v'
          ? [
              [220, 410],
              [200, 438],
              [180, 410],
            ]
          : [
              [222, 414],
              [200, 418],
              [178, 414],
            ];
    return [...left, ...right, ...top];
  }
  // con hombros: del cuello al hombro
  const neckDepth = neck === 'v' ? 430 : neck === 'scoop' ? 412 : neck === 'high' ? 372 : 394;
  const left: Pt[] = [
    [180, neck === 'high' ? 360 : 372],
    [154, 386],
    [140 - ease * 0.4, 397],
    ...bodySide(416, hem, ease, 6),
    [200, hem + 2],
  ];
  const right = mirrorPts(left.slice(0, -1)).reverse();
  return [...left, ...right, [220, neck === 'high' ? 360 : 372], [200, neckDepth]];
}

function sleeve(to: number, ease: number, puff = 0): Pt[] {
  const outer = range(398, to, 6).map((y, i) => [armOuter(y) - ease - (i === 1 ? puff : 0), y] as Pt);
  const inner = range(to, 412, 5).map((y) => [armInner(y) + ease * 0.6, y] as Pt);
  return [[152, 386], ...outer, ...inner, [158, 404]];
}

function Top(c: Ctx) {
  const { p, uid, paint } = c;
  const hem = num(p, 'hem', 482);
  const ease = num(p, 'ease', 2);
  const neck = str(p, 'neck', 'straight');
  const straps = bool(p, 'straps');
  const sleeves = str(p, 'sleeves', 'none');
  const body = smooth(topBody(neck, hem, ease, straps), true, 0.7);
  const motif = str(p, 'motif', 'none');
  const motifColor = paint.accent ?? '#ff7bc4';
  return (
    <g data-layer="top">
      {sleeves !== 'none' && (
        <>
          <Fill uid={uid} id={id(c, 'sl')} d={smooth(sleeve(sleeves === 'long' ? 612 : 446, 3, sleeves === 'puff' ? 8 : 0), true)} paint={paint} />
          <Mirror>
            <Fill uid={uid} id={id(c, 'slr')} d={smooth(sleeve(sleeves === 'long' ? 612 : 446, 3, sleeves === 'puff' ? 8 : 0), true)} paint={paint} />
          </Mirror>
        </>
      )}
      {straps && (
        <g stroke={shade(paint.color, -0.2)} strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M176,414 L166,388" />
          <path d="M224,414 L234,388" />
        </g>
      )}
      <Fill uid={uid} id={id(c, 'b')} d={body} paint={paint} />
      {str(p, 'detail', '') === 'lace' && (
        <path d={`M${200 - torsoHalf(430)},${430} L200,${hem} L${200 + torsoHalf(430)},430 M190,440 L210,440 M188,456 L212,456 M190,472 L210,472`} stroke={paint.accent ?? '#000'} strokeWidth="1.6" fill="none" opacity="0.8" />
      )}
      {str(p, 'detail', '') === 'chain' && <path d="M178,396 Q200,420 222,396" stroke={metal(uid, 'chrome')} strokeWidth="2" fill="none" strokeDasharray="3 2" />}
      {motif !== 'none' && <Motif kind={motif} x={200} y={hem - (hem - 420) / 2} s={1.1} color={motifColor} uid={uid} />}
      {sleeves === 'none' && !straps && <path d="M180,372 C190,382 210,382 220,372" stroke={shade(paint.color, -0.4)} strokeWidth="1.2" fill="none" />}
    </g>
  );
}

/* ============================== BOTTOMS ============================== */

function pantsOutline(rise: number, hem: number, fit: string, ease: number): Pt[] {
  const flare = (y: number) => {
    const t = Math.max(0, (y - 640) / (hem - 640));
    if (fit === 'wide') return 10 + t * 30;
    if (fit === 'flare') return Math.max(0, t - 0.55) * 60;
    if (fit === 'straight') return 4 + t * 10;
    return 0;
  };
  const outer: Pt[] = [];
  for (const y of range(rise, 600, 2)) outer.push([200 - torsoHalf(y) - ease, y]);
  for (const y of range(630, hem, 7)) outer.push([legOuter(Math.min(y, 905)) - ease - flare(y), y]);
  const innerL: Pt[] = [];
  for (const y of range(hem, 690, 6)) {
    const base = legInner(Math.min(y, 905)) + ease;
    const x = fit === 'wide' ? Math.min(198, base + flare(y) * 0.35) : base + flare(y) * 0.5;
    innerL.push([x, y]);
  }
  const crotch: Pt = [200, 656];
  const left = [...outer, ...innerL];
  const right = mirrorPts(left).reverse();
  return [...left, crotch, ...right];
}

function Pants(c: Ctx) {
  const { p, uid, paint } = c;
  const rise = num(p, 'rise', 574);
  const hem = num(p, 'hem', 940);
  const fit = str(p, 'fit', 'wide');
  const ease = num(p, 'ease', 3);
  const d = smooth(pantsOutline(rise, hem, fit, ease), true, 0.6);
  const stitch = paint.accent ?? shade(paint.color, 0.35);
  const pocketX = fit === 'wide' ? 128 : 140;
  return (
    <g data-layer="bottom">
      <Fill uid={uid} id={id(c, 'p')} d={d} paint={paint} />
      {/* cintura y presillas */}
      <path d={`M${200 - torsoHalf(rise) - ease},${rise + 2} Q200,${rise + 10} ${200 + torsoHalf(rise) + ease},${rise + 2} L${200 + torsoHalf(rise + 14) + ease},${rise + 16} Q200,${rise + 24} ${200 - torsoHalf(rise + 14) - ease},${rise + 16} Z`} fill={shade(paint.color, -0.12)} stroke={shade(paint.color, -0.5)} strokeWidth="1" />
      <path d={`M200,${rise + 18} L200,646 M200,646 Q188,640 186,${rise + 20}`} stroke={shade(paint.color, -0.5)} strokeWidth="1.2" fill="none" />
      <path d={`M200,${rise + 18} Q188,640 186,${rise + 20}`} stroke={stitch} strokeWidth="1" strokeDasharray="3 2" fill="none" />
      {/* costuras laterales */}
      <path d={smooth(range(620, hem - 10, 6).map((y) => [legOuter(Math.min(y, 905)) + 10 - (fit === 'wide' ? (y - 620) * 0.05 : 0), y] as Pt))} stroke={stitch} strokeWidth="1" strokeDasharray="3 2" fill="none" opacity="0.7" />
      <Mirror>
        <path d={smooth(range(620, hem - 10, 6).map((y) => [legOuter(Math.min(y, 905)) + 10 - (fit === 'wide' ? (y - 620) * 0.05 : 0), y] as Pt))} stroke={stitch} strokeWidth="1" strokeDasharray="3 2" fill="none" opacity="0.7" />
      </Mirror>
      {bool(p, 'cargo') &&
        [0, 1].map((s) => {
          const pk = (
            <g>
              <path d={poly([[pocketX, 700], [pocketX + 34, 700], [pocketX + 36, 772], [pocketX + 4, 776]])} fill={shade(paint.color, -0.06)} stroke={shade(paint.color, -0.5)} strokeWidth="1" />
              <path d={poly([[pocketX - 1, 696], [pocketX + 35, 696], [pocketX + 36, 714], [pocketX, 716]])} fill={shade(paint.color, -0.14)} stroke={shade(paint.color, -0.5)} strokeWidth="1" />
              <path d={poly([[pocketX + 3, 720], [pocketX + 32, 720], [pocketX + 33, 768], [pocketX + 6, 770]])} fill="none" stroke={stitch} strokeDasharray="3 2" />
              {str(p, 'motif', '') === 'star' && <path d={starPath(pocketX + 19, 744, 9)} fill={paint.accent ?? '#ff7bc4'} />}
            </g>
          );
          return s ? (
            <Mirror key={s}>{pk}</Mirror>
          ) : (
            <g key={s}>{pk}</g>
          );
        })}
      {bool(p, 'chains') && (
        <g fill="none" stroke={metal(uid, 'chrome')} strokeWidth="2.4" strokeDasharray="4 2">
          <path d="M162,596 C150,650 168,690 190,700" />
          <path d="M240,596 C252,660 236,700 218,712" />
        </g>
      )}
      {fit !== 'skinny' && <path d={`M${200 - 40},${hem - 4} q20,4 38,0 M${200 + 2},${hem - 4} q20,4 38,0`} stroke={shade(paint.color, -0.4)} strokeWidth="1" fill="none" opacity="0.6" />}
    </g>
  );
}

function Skirt(c: Ctx) {
  const { p, uid, paint } = c;
  const rise = num(p, 'rise', 574);
  const hem = num(p, 'hem', 652);
  const flare = num(p, 'flare', 14);
  const pleats = bool(p, 'pleats');
  const left: Pt[] = [
    [200 - torsoHalf(rise) - 2, rise],
    [200 - torsoHalf(600) - 4, 600],
    [200 - 56 - flare, hem],
  ];
  let outline: Pt[];
  if (pleats) {
    const hemPts: Pt[] = [];
    const w = 56 + flare;
    for (let i = 0; i <= 12; i++) hemPts.push([200 - w + (2 * w * i) / 12, hem + (i % 2 ? 6 : 0)]);
    outline = [...left, ...hemPts.slice(1, -1), ...mirrorPts(left).reverse()];
  } else outline = [...left, [200, hem + 4], ...mirrorPts(left).reverse()];
  const d = pleats ? poly(outline) : smooth(outline, true, 0.6);
  return (
    <g data-layer="bottom">
      <Fill uid={uid} id={id(c, 's')} d={d} paint={paint} />
      {pleats &&
        range(-5, 5, 10).map((k, i) => (
          <path key={i} d={`M${200 + k * 8},${rise + 14} L${200 + (k * (56 + flare)) / 6},${hem + 4}`} stroke={shade(paint.color, -0.35)} strokeWidth="1.1" opacity="0.7" />
        ))}
      <path d={`M${200 - torsoHalf(rise) - 2},${rise} Q200,${rise + 8} ${200 + torsoHalf(rise) + 2},${rise} L${200 + torsoHalf(rise + 12) + 3},${rise + 13} Q200,${rise + 21} ${200 - torsoHalf(rise + 12) - 3},${rise + 13} Z`} fill={shade(paint.color, -0.1)} stroke={shade(paint.color, -0.5)} strokeWidth="1" />
      {str(p, 'detail', '') === 'utility' && (
        <g>
          <path d={poly([[154, 606], [180, 606], [181, 640], [156, 642]])} fill={shade(paint.color, -0.08)} stroke={shade(paint.color, -0.5)} />
          <path d={poly([[220, 606], [246, 606], [244, 642], [219, 640]])} fill={shade(paint.color, -0.08)} stroke={shade(paint.color, -0.5)} />
        </g>
      )}
    </g>
  );
}

/* ============================== DRESSES ============================== */

function Dress(c: Ctx) {
  const { p, uid, paint } = c;
  const hem = num(p, 'hem', 690);
  const flare = num(p, 'flare', 18);
  const neck = str(p, 'neck', 'sweetheart');
  const straps = !bool(p, 'strapless');
  const waistY = num(p, 'waist', 512);
  const left: Pt[] = [
    [200 - torsoHalf(414) - 2, 414],
    ...bodySide(432, waistY, 2, 4),
    [200 - torsoHalf(560) - 3, 560],
    [200 - torsoHalf(600) - 4, 600],
    [200 - 54 - flare, hem],
  ];
  const right = mirrorPts(left).reverse();
  const top: Pt[] =
    neck === 'v'
      ? [
          [220, 410],
          [200, 446],
          [180, 410],
        ]
      : [
          [226, 410],
          [212, 414],
          [200, 426],
          [188, 414],
          [174, 410],
        ];
  const d = smooth([...left, [200, hem + 5], ...right, ...top], true, 0.6);
  return (
    <g data-layer="dress">
      {straps && (
        <g stroke={shade(paint.color, -0.2)} strokeWidth="3" strokeLinecap="round">
          <path d="M176,414 L166,388" />
          <path d="M224,414 L234,388" />
        </g>
      )}
      <Fill uid={uid} id={id(c, 'd')} d={d} paint={paint} />
      {bool(p, 'empire') && <path d="M146,452 Q200,466 254,452" stroke={paint.accent ?? shade(paint.color, -0.4)} strokeWidth="3" fill="none" />}
      {str(p, 'motif', '') && <Motif kind={str(p, 'motif', '')} x={200} y={450} s={1} color={paint.accent ?? '#fff'} uid={uid} />}
      <path d={`M${200 - 40},${hem - 30} Q${200 - 30},${hem - 10} ${200 - 34},${hem}`} stroke={shade(paint.color, -0.3)} fill="none" opacity="0.5" />
      <path d={`M${200 + 30},${hem - 40} Q${200 + 40},${hem - 10} ${200 + 38},${hem}`} stroke={shade(paint.color, -0.3)} fill="none" opacity="0.5" />
    </g>
  );
}

/* ============================== JACKETS ============================== */

function Jacket(c: Ctx) {
  const { p, uid, paint } = c;
  const hem = num(p, 'hem', 505);
  const ease = num(p, 'ease', 8);
  const cuff = num(p, 'cuff', 610);
  const style = str(p, 'style', 'crop');
  const sl = smooth(
    [
      [160, 380],
      ...range(396, cuff, 6).map((y) => [armOuter(y) - ease, y] as Pt),
      [armOuter(cuff) - ease + 2, cuff + 6],
      [armInner(cuff) + ease * 0.7, cuff + 6],
      ...range(cuff, 430, 4).map((y) => [armInner(y) + ease * 0.7, y] as Pt),
      [164, 414],
    ],
    true,
    0.7,
  );
  const panel = smooth(
    [
      [184, 368],
      [166, 380],
      [146 - ease * 0.6, 392],
      ...range(416, hem, 5).map((y) => [200 - torsoHalf(y) - ease, y] as Pt),
      [186, hem + 4],
      [188, 440],
      [178, 404],
    ],
    true,
    0.6,
  );
  const lapel = smooth(
    [
      [184, 368],
      [172, 384],
      [168, 410],
      [186, 452],
      [178, 404],
    ],
    true,
  );
  const piece = (
    <g>
      <Fill uid={uid} id={id(c, 'sl')} d={sl} paint={paint} />
      <Fill uid={uid} id={id(c, 'pn')} d={panel} paint={paint} />
      {style === 'moto' && (
        <>
          <path d={lapel} fill={shade(paint.color, 0.12)} stroke={shade(paint.color, -0.5)} />
          <path d="M150,470 L182,440" stroke={metal(uid, 'chrome')} strokeWidth="2.6" />
          <circle cx="174" cy="412" r="3" fill={metal(uid, 'chrome')} />
        </>
      )}
      {style === 'denim' && (
        <>
          <path d={poly([[150, 430], [178, 430], [178, 452], [152, 452]])} fill="none" stroke={paint.accent ?? '#e9c37a'} strokeDasharray="3 2" />
          <path d={`M146,${hem - 14} L186,${hem - 14}`} stroke={paint.accent ?? '#e9c37a'} strokeDasharray="3 2" />
          <circle cx="180" cy="440" r="2.4" fill={metal(uid, 'chrome')} />
        </>
      )}
      {style === 'bomber' && (
        <>
          <path d={`M${200 - torsoHalf(hem) - ease},${hem - 12} L186,${hem - 12} L186,${hem + 4} L${200 - torsoHalf(hem) - ease},${hem}`} fill={paint.accent ?? shade(paint.color, -0.2)} />
          <path d={`M${armOuter(cuff) - ease},${cuff - 10} L${armInner(cuff) + ease * 0.7},${cuff - 10}`} stroke={paint.accent ?? shade(paint.color, -0.2)} strokeWidth="10" />
        </>
      )}
      {style === 'blazer' && <path d={lapel} fill={shade(paint.color, -0.1)} stroke={shade(paint.color, -0.5)} />}
    </g>
  );
  return (
    <g data-layer="jacket">
      {piece}
      <Mirror>{piece}</Mirror>
      {style === 'fur' && (
        <g filter={`url(#${uid}-fur)`}>
          <path d="M150,382 C170,362 230,362 250,382 C236,396 164,396 150,382 Z" fill={shade(paint.color, 0.08)} />
        </g>
      )}
    </g>
  );
}

/* ============================== SHOES ============================== */

function Shoe(c: Ctx) {
  const { p, uid, paint } = c;
  const kind = str(p, 'kind', 'sneaker');
  const sole = num(p, 'sole', 14);
  const top = num(p, 'top', 880);
  const accent = paint.accent ?? '#ffffff';
  const solePaint: Paint = { color: str(p, 'soleColor', kind === 'sneaker' ? '#f6f1f4' : shade(paint.color, -0.25)), fabric: 'leather' };
  let piece: ReactNode;
  if (kind === 'heel') {
    piece = (
      <g>
        <path d="M168,904 C166,930 170,954 177,968 C184,956 188,930 187,904 Z" fill={paint.color} opacity="0.95" />
        <path d="M166,902 L189,902" stroke={paint.color} strokeWidth="4" />
        <path d="M168,920 L188,916" stroke={paint.color} strokeWidth="3" />
        <Fill uid={uid} id={id(c, 'h')} d="M172,966 L182,966 L180,988 L174,988 Z" paint={{ color: shade(paint.color, -0.3), fabric: 'leather' }} />
        <path d="M168,904 C166,930 170,954 177,968 C184,956 188,930 187,904" fill={`url(#${uid}-gloss)`} />
      </g>
    );
  } else {
    const upperTop = kind === 'sneaker' ? 896 : top;
    const e = kind === 'boot' ? 6 : 3;
    const shaftTop = Math.min(upperTop, 896);
    const outerPts = range(shaftTop, 900, 5).map((y) => [legOuter(y) - e - (y - shaftTop) * 0.02, y] as Pt);
    const innerPts = range(900, shaftTop, 5).map((y) => [legInner(y) + e + (y - shaftTop) * 0.02, y] as Pt);
    const upper = smooth(
      [...outerPts, [legOuter(900) - e - 4, 936], [160, 962], [194, 962], [legInner(900) + e + 4, 936], ...innerPts],
      true,
      0.6,
    );
    const solePath = poly([
      [154, 958],
      [200, 958],
      [203, 960 + sole],
      [151, 960 + sole],
    ]);
    piece = (
      <g>
        <Fill uid={uid} id={id(c, 'u')} d={upper} paint={paint} />
        <Fill uid={uid} id={id(c, 'so')} d={solePath} paint={solePaint} volume="v" />
        {kind === 'sneaker' && (
          <g stroke={accent} strokeWidth="1.6" fill="none">
            <path d="M166,914 L188,914 M165,922 L189,922 M165,930 L189,930" />
            <path d="M160,950 C170,940 184,940 194,950" stroke={shade(paint.color, -0.4)} />
          </g>
        )}
        {kind === 'boot' && bool(p, 'buckles') &&
          range(top + 20, 930, 2).map((y, i) => (
            <g key={i}>
              <path d={`M${legOuter(Math.min(y, 900)) - 5},${y} L${legInner(Math.min(y, 900)) + 5},${y - 4}`} stroke={shade(paint.color, -0.35)} strokeWidth="7" />
              <rect x={legInner(Math.min(y, 900)) - 6} y={y - 9} width="9" height="9" fill="none" stroke={metal(uid, str(p, 'metal', 'chrome'))} strokeWidth="2" />
            </g>
          ))}
        {kind === 'boot' && bool(p, 'warmers') && (
          <g>
            <Fill
              uid={uid}
              id={id(c, 'w')}
              d={smooth(
                [
                  ...range(top - 40, top + 50, 6).map((y, i) => [legOuter(y) - 9 - (i % 2 ? 3 : 0), y] as Pt),
                  ...range(top + 50, top - 40, 6).map((y, i) => [legInner(y) + 9 + (i % 2 ? 3 : 0), y] as Pt),
                ],
                true,
              )}
              paint={{ color: str(p, 'warmerColor', '#f3ece6'), fabric: 'knit' }}
            />
            {range(top - 30, top + 40, 5).map((y, i) => (
              <path key={i} d={`M${legOuter(y) - 8},${y} q${(legInner(y) - legOuter(y)) / 2 + 8},5 ${legInner(y) - legOuter(y) + 16},0`} stroke="#000" strokeOpacity="0.12" fill="none" />
            ))}
          </g>
        )}
        {kind === 'maryjane' && <path d="M163,918 L192,914" stroke={shade(paint.color, -0.3)} strokeWidth="4" />}
      </g>
    );
  }
  return (
    <g data-layer="shoes">
      {piece}
      <Mirror>{piece}</Mirror>
    </g>
  );
}

/* ============================== ACCESSORIES ============================== */

function Bag(c: Ctx) {
  const { p, uid, paint } = c;
  const shape = str(p, 'shape', 'baguette');
  const m = metal(uid, paint.accent);
  const body =
    shape === 'heart'
      ? 'M128,600 C96,578 92,548 112,542 C122,538 128,546 128,552 C128,546 134,538 144,542 C164,548 160,578 128,600 Z'
      : shape === 'tote'
        ? 'M90,540 L160,540 L168,610 L84,610 Z'
        : 'M92,548 C92,536 100,532 112,532 L150,532 C160,532 166,538 166,550 L164,574 C164,580 160,584 152,584 L104,584 C96,584 92,580 92,572 Z';
  return (
    <g data-layer="bag">
      <path d="M156,392 C140,440 126,492 120,536" stroke={shape === 'tote' ? paint.color : m} strokeWidth={shape === 'tote' ? 6 : 3} fill="none" strokeDasharray={shape === 'tote' ? undefined : '4 2'} />
      {shape === 'tote' && <path d="M156,392 C150,450 150,500 146,540" stroke={paint.color} strokeWidth="6" fill="none" />}
      <Fill uid={uid} id={id(c, 'bag')} d={body} paint={paint} volume="v" />
      {shape === 'baguette' && (
        <>
          <path d="M94,548 C110,560 148,560 164,548 L164,540 C150,550 110,550 94,540 Z" fill={shade(paint.color, -0.15)} />
          <rect x="122" y="550" width="12" height="10" rx="2" fill={m} />
        </>
      )}
      {shape === 'heart' && <circle cx="128" cy="560" r="4" fill={m} />}
    </g>
  );
}

function Glasses(c: Ctx) {
  const { p, paint } = c;
  const onHead = bool(p, 'onHead');
  const shape = str(p, 'shape', 'cat');
  const lens = paint.accent ?? '#5a1d43';
  const lensPath =
    shape === 'heart'
      ? 'M156,252 C120,230 122,200 140,198 C150,197 156,206 156,212 C156,206 162,197 172,198 C190,200 192,230 156,252 Z'
      : shape === 'round'
        ? 'M156,250 a28,26 0 1,1 0.1,0 Z'
        : 'M120,214 C134,196 178,196 190,214 C190,236 176,250 156,250 C134,250 120,234 120,214 Z';
  const y = onHead ? -110 : 0;
  return (
    <g data-layer="glasses" transform={`translate(0 ${y})`}>
      <path d="M190,216 Q200,208 210,216" stroke={paint.color} strokeWidth="4" fill="none" />
      {[0, 1].map((s) => {
        const g = (
          <g>
            <path d={lensPath} fill={lens} opacity="0.62" stroke={paint.color} strokeWidth="5" />
            <path d="M128,214 C138,204 156,202 168,206" stroke="#fff" strokeWidth="3" opacity="0.6" fill="none" strokeLinecap="round" />
            {!onHead && <path d="M120,210 L100,206" stroke={paint.color} strokeWidth="4" />}
          </g>
        );
        return s ? <Mirror key={s}>{g}</Mirror> : <g key={s}>{g}</g>;
      })}
    </g>
  );
}

function Earrings(c: Ctx) {
  const { p, uid, paint } = c;
  const shape = str(p, 'shape', 'hoop');
  const m = metal(uid, paint.accent);
  const size = num(p, 'size', 24);
  const g =
    shape === 'hoop' ? (
      <g>
        <circle cx="100" cy={250 + size} r={size} fill="none" stroke={m} strokeWidth="4.5" />
        <circle cx="100" cy={250 + size} r={size} fill="none" stroke="#fff" strokeWidth="1" opacity="0.5" strokeDasharray="6 14" />
      </g>
    ) : shape === 'star' ? (
      <path d={starPath(100, 258, 9)} fill={m} stroke={paint.color} strokeWidth="0.8" />
    ) : (
      <g>
        <line x1="100" y1="250" x2="100" y2="282" stroke={m} strokeWidth="2" />
        <path d="M100,280 C90,294 92,306 100,308 C108,306 110,294 100,280 Z" fill={paint.color} stroke={m} strokeWidth="1.6" />
      </g>
    );
  return (
    <g data-layer="earrings">
      {g}
      <Mirror>{g}</Mirror>
    </g>
  );
}

function Necklace(c: Ctx) {
  const { p, uid, paint } = c;
  const shape = str(p, 'shape', 'chain');
  const m = metal(uid, paint.accent);
  if (shape === 'choker')
    return (
      <g data-layer="necklace">
        <path d="M184,346 Q200,354 216,346" stroke={paint.color} strokeWidth="7" fill="none" />
        <circle cx="200" cy="356" r="4" fill={m} />
      </g>
    );
  if (shape === 'pearls')
    return (
      <g data-layer="necklace">
        {range(0, 1, 16).map((t, i) => {
          const x = 176 + 48 * t;
          const y = 372 + Math.sin(t * Math.PI) * 26;
          return <circle key={i} cx={x} cy={y} r="3.2" fill="#fbf4ee" stroke="#cbb9b0" strokeWidth="0.6" />;
        })}
      </g>
    );
  return (
    <g data-layer="necklace">
      <path d="M178,370 Q200,416 222,370" stroke={m} strokeWidth="2" fill="none" strokeDasharray="3 1.5" />
      <path d="M200,404 C188,396 190,386 197,388 C199,389 200,391 200,392 C200,391 201,389 203,388 C210,386 212,396 200,404 Z" fill={paint.color} stroke={m} strokeWidth="1.4" />
    </g>
  );
}

function Bracelet(c: Ctx) {
  const { p, uid, paint } = c;
  const m = metal(uid, paint.accent);
  const g = (
    <g>
      <ellipse cx="112" cy="604" rx="11" ry="4" fill="none" stroke={bool(p, 'studded') ? paint.color : m} strokeWidth={bool(p, 'studded') ? 7 : 3} />
      {bool(p, 'studded') && range(104, 120, 4).map((x, i) => <circle key={i} cx={x} cy={606} r="1.5" fill={m} />)}
      {!bool(p, 'studded') && <ellipse cx="111" cy="612" rx="11" ry="4" fill="none" stroke={m} strokeWidth="2.5" />}
    </g>
  );
  return (
    <g data-layer="bracelet">
      {g}
      <Mirror>{g}</Mirror>
    </g>
  );
}

function HairAccessory(c: Ctx) {
  const { p, uid, paint } = c;
  const shape = str(p, 'shape', 'clips');
  const m = metal(uid, paint.accent);
  if (shape === 'star')
    return (
      <g data-layer="hairAccessory">
        <path d={starPath(252, 116, 16)} fill={m} stroke={paint.color} strokeWidth="2" />
      </g>
    );
  if (shape === 'headband')
    return (
      <g data-layer="hairAccessory">
        <path d="M98,170 C110,92 290,92 302,170" stroke={paint.color} strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M110,140 C140,100 260,100 290,140" stroke="#fff" strokeWidth="2" opacity="0.5" fill="none" />
      </g>
    );
  return (
    <g data-layer="hairAccessory">
      <rect x="132" y="116" width="34" height="7" rx="3" fill={m} transform="rotate(-28 149 119)" />
      <rect x="138" y="130" width="34" height="7" rx="3" fill={m} transform="rotate(-28 155 133)" />
      {range(0, 3, 3).map((k, i) => (
        <circle key={i} cx={138 + k * 7} cy={126 - k * 3.6} r="1.4" fill={paint.color} />
      ))}
    </g>
  );
}

function Belt(c: Ctx) {
  const { p, uid, paint } = c;
  const y = num(p, 'y', 586);
  const m = metal(uid, paint.accent);
  return (
    <g data-layer="belt">
      <path d={`M${200 - torsoHalf(y) - 5},${y - 6} Q200,${y + 4} ${200 + torsoHalf(y) + 5},${y - 6} L${200 + torsoHalf(y + 12) + 5},${y + 6} Q200,${y + 16} ${200 - torsoHalf(y + 12) - 5},${y + 6} Z`} fill={paint.color} />
      {bool(p, 'studs') && range(150, 250, 12).map((x, i) => <circle key={i} cx={x} cy={y + 2 + Math.abs(x - 200) * -0.04 + 4} r="2" fill={m} />)}
      <rect x="187" y={y - 4} width="26" height="18" rx="3" fill="none" stroke={m} strokeWidth="3.5" />
    </g>
  );
}

const SHAPES: Record<string, (c: Ctx) => ReactNode> = {
  top: Top,
  pants: Pants,
  skirt: Skirt,
  dress: Dress,
  jacket: Jacket,
  shoe: Shoe,
  bag: Bag,
  glasses: Glasses,
  earrings: Earrings,
  necklace: Necklace,
  bracelet: Bracelet,
  hairAccessory: HairAccessory,
  belt: Belt,
};

/** Dibuja cualquier prenda u objeto del catálogo. */
export function ItemLayer({ uid, item }: { uid: string; item: ClothingItem }) {
  if (item.art.kind === 'raster') {
    const a = item.art;
    return <image href={a.src} x={a.x} y={a.y} width={a.w} height={a.h} data-layer={item.slot} />;
  }
  const fn = SHAPES[item.art.shape];
  if (!fn) return null;
  return <>{fn({ uid, item, p: item.art.params ?? {}, paint: item.paint })}</>;
}

