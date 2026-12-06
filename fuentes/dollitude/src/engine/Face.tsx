import type { FaceTraits, MakeupState } from '../data/types';
import { seeded } from './geometry';
import { mix, shade } from './paint';

/* Ojo izquierdo (del espectador). El derecho se dibuja reflejado. */
const EYE_WHITE = 'M120,214 C137,203 172,201 188,232 C170,243 140,242 120,214 Z';
const LID_LINE = 'M116,213 C135,200 174,198 190,233';
const CREASE = 'M118,203 C138,186 178,185 194,216';
const SHADOW_ZONE = 'M114,212 C130,176 182,170 196,226 C188,204 174,196 156,196 C138,196 124,202 114,212 Z';
const BROW = 'M114,190 C126,169 160,160 189,177 C188,182 186,184 183,184 C160,172 135,175 114,190 Z';
const LOWER_LID = 'M122,218 C140,241 168,244 187,234';

export const UPPER_LIP =
  'M171,296 C179,285 191,281 200,289 C209,281 221,285 229,296 C217,300 208,301 200,301 C192,301 183,300 171,296 Z';
export const LOWER_LIP = 'M171,296 C184,301 216,301 229,296 C226,314 213,322 200,322 C187,322 174,314 171,296 Z';

function bezier(t: number, p0: number, p1: number, p2: number, p3: number) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

/** Pestañas en mechones afinados, concentradas hacia la esquina externa. */
function lashClumps(count: number, length: number): string {
  // curva del párpado: 118,212 → 136,197 → 174,195 → 189,234
  let d = '';
  for (let i = 0; i < count; i++) {
    const t = 0.02 + (0.5 * i) / Math.max(1, count - 1);
    const x = bezier(t, 116, 135, 174, 190);
    const y = bezier(t, 213, 200, 198, 233);
    const outer = 1 - t / 0.52;
    const len = length * (0.55 + outer * 0.6);
    const ang = (-168 + (t / 0.52) * 72) * (Math.PI / 180);
    const tipX = x + Math.cos(ang) * len;
    const tipY = y + Math.sin(ang) * len;
    const px = -Math.sin(ang) * 2.2;
    const py = Math.cos(ang) * 2.2;
    const cx = x + Math.cos(ang + 0.45) * len * 0.6;
    const cy = y + Math.sin(ang + 0.45) * len * 0.6;
    d += `M${(x - px).toFixed(1)},${(y - py).toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)} Q${(cx + px).toFixed(1)},${(cy + py).toFixed(1)} ${(x + px).toFixed(1)},${(y + py).toFixed(1)}Z `;
  }
  return d;
}

interface EyeProps {
  uid: string;
  face: FaceTraits;
  makeup: MakeupState;
  side: 'L' | 'R';
}

function Eye({ uid, face, makeup, side }: EyeProps) {
  const clipId = `${uid}-eyeclip-${side}`;
  const shadow = makeup.eyeshadow;
  const liner = makeup.eyeliner;
  const lashes = makeup.lashes;
  const brows = makeup.brows;
  const linerColor = liner?.color ?? '#1b0f16';
  const linerI = liner?.intensity ?? 0;
  const lashLen = lashes ? (lashes.variant === 'drama' ? 21 : lashes.variant === 'volume' ? 16 : 12) * (0.7 + lashes.intensity * 0.3) : 9;
  const lashCount = lashes ? (lashes.variant === 'drama' ? 7 : lashes.variant === 'volume' ? 6 : 5) : 4;
  const browColor = brows ? mix(face.browColor, brows.color, brows.intensity) : face.browColor;
  const browOpacity = brows ? 0.75 + brows.intensity * 0.25 : 0.78;
  const style = liner?.variant ?? 'wing';
  return (
    <g data-zone="eyes">
      <defs>
        <clipPath id={clipId}>
          <path d={EYE_WHITE} />
        </clipPath>
        <radialGradient id={`${uid}-iris-${side}`} cx="0.5" cy="0.45" r="0.55">
          <stop offset="0" stopColor={shade(face.iris, 0.45)} />
          <stop offset="0.6" stopColor={face.iris} />
          <stop offset="1" stopColor={shade(face.iris, -0.55)} />
        </radialGradient>
      </defs>
      {/* sombra de ojos */}
      {shadow && (
        <g filter={`url(#${uid}-soft2)`} opacity={0.15 + shadow.intensity * 0.8}>
          <path d={SHADOW_ZONE} fill={shadow.color} />
          <path d={CREASE} stroke={shade(shadow.color, -0.25)} strokeWidth="6" fill="none" opacity="0.6" />
        </g>
      )}
      {shadow && shadow.variant === 'shimmer' && (
        <path d={SHADOW_ZONE} fill={`url(#${uid}-shimmer)`} opacity={shadow.intensity} />
      )}
      <path d="M116,213 C134,186 178,184 194,224 C182,200 140,198 116,213 Z" fill={face.skinShade} opacity="0.35" filter={`url(#${uid}-soft2)`} />
      <path d={CREASE} stroke={face.skinShade} strokeWidth="1.6" fill="none" opacity="0.8" />
      {/* globo ocular */}
      <path d={EYE_WHITE} fill="#fbf6f8" />
      <g clipPath={`url(#${clipId})`}>
        <circle cx="157" cy="226" r="18.5" fill={`url(#${uid}-iris-${side})`} />
        <circle cx="157" cy="226" r="18.5" fill="none" stroke={shade(face.iris, -0.7)} strokeWidth="1.6" />
        <circle cx="157" cy="227" r="8" fill="#120a0f" />
        <path d="M116,213 C135,200 174,198 190,233 L190,220 C172,208 140,207 116,216 Z" fill="#3b1c2c" opacity="0.42" />
        <path d="M120,214 C140,236 170,240 188,232" stroke="#000" strokeOpacity="0.08" strokeWidth="5" fill="none" />
        <circle cx="149" cy="218" r="5" fill="#fff" />
        <circle cx="165" cy="233" r="2.2" fill="#fff" opacity="0.85" />
      </g>
      {/* línea del párpado (base de muñeca) */}
      <path d={LID_LINE} stroke="#1d0f17" strokeWidth={3.6 + linerI * 2.4} fill="none" strokeLinecap="round" />
      <path d="M119,211 L106,203 L120,216 Z" fill="#1d0f17" />
      <path d={LOWER_LID} stroke={face.skinShade} strokeWidth="1.2" fill="none" opacity="0.9" />
      {/* delineador */}
      {liner && (
        <g opacity={0.35 + linerI * 0.65} fill={linerColor}>
          <path d="M189,234 C176,192 138,190 118,212 C138,199 172,199 189,234 Z" stroke={linerColor} strokeWidth={2 + linerI * 2} />
          {(style === 'wing' || style === 'cat') && (
            <path d={style === 'cat' ? 'M124,206 L94,190 L121,216 Z' : 'M124,207 L102,196 L121,215 Z'} />
          )}
          {style === 'cat' && <path d={LOWER_LID} stroke={linerColor} strokeWidth="2.2" fill="none" />}
          {style === 'smoky' && (
            <g filter={`url(#${uid}-soft2)`}>
              <path d={LOWER_LID} stroke={linerColor} strokeWidth="6" fill="none" opacity="0.7" />
              <path d={LID_LINE} stroke={linerColor} strokeWidth="9" fill="none" opacity="0.6" />
            </g>
          )}
        </g>
      )}
      {/* pestañas */}
      <path d={lashClumps(lashCount, lashLen)} fill={lashes?.color ?? '#140a10'} />
      {/* ceja */}
      <g data-zone="brows">
        <path d={BROW} fill={browColor} opacity={browOpacity} />
        <path d="M120,186 C136,170 160,166 184,178" stroke={shade(browColor, -0.3)} strokeWidth="0.8" fill="none" opacity="0.6" />
      </g>
    </g>
  );
}

interface FaceProps {
  uid: string;
  face: FaceTraits;
  makeup: MakeupState;
}

export function Face({ uid, face, makeup }: FaceProps) {
  const lip = makeup.lipstick;
  const gloss = makeup.gloss;
  const lipColor = lip ? mix(face.lipBase, lip.color, 0.25 + lip.intensity * 0.75) : face.lipBase;
  const glossI = gloss ? gloss.intensity : 0;
  const blush = makeup.blush;
  const hl = makeup.highlighter;
  const eyeT = `rotate(${face.eyeTilt} 156 222) translate(156 222) scale(${face.eyeScale}) translate(-156 -222)`;
  const rnd = seeded(13);
  return (
    <g>
      <defs>
        <pattern id={`${uid}-shimmer`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="0.9" fill="#fff" />
          <circle cx="7" cy="7" r="0.6" fill="#fff" />
        </pattern>
        <linearGradient id={`${uid}-lipShade`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {/* volumen del rostro (provisional): sienes, pómulos, mandíbula, puente nasal */}
      <g filter={`url(#${uid}-soft)`} opacity="0.5">
        <path d="M104,250 C116,284 138,300 160,306 C142,290 124,272 116,246 Z" fill={face.skinShade} />
        <path d="M296,250 C284,284 262,300 240,306 C258,290 276,272 284,246 Z" fill={face.skinShade} />
        <ellipse cx="200" cy="334" rx="40" ry="8" fill={face.skinShade} />
        <ellipse cx="110" cy="170" rx="12" ry="40" fill={face.skinShade} opacity="0.6" />
        <ellipse cx="290" cy="170" rx="12" ry="40" fill={face.skinShade} opacity="0.6" />
      </g>
      <g filter={`url(#${uid}-soft)`} opacity="0.55">
        <ellipse cx="200" cy="150" rx="40" ry="20" fill={face.skinLight} />
        <ellipse cx="200" cy="322" rx="12" ry="5" fill={face.skinLight} />
        <ellipse cx="150" cy="252" rx="20" ry="8" fill={face.skinLight} />
        <ellipse cx="250" cy="252" rx="20" ry="8" fill={face.skinLight} />
      </g>
      <path d="M192,236 C190,250 189,262 190,268 M208,236 C210,250 211,262 210,268" stroke={face.skinShade} strokeWidth="4" opacity="0.28" fill="none" filter={`url(#${uid}-soft2)`} />
      {/* rubor */}
      <g data-zone="cheeks">
        <ellipse cx="136" cy="270" rx="34" ry="24" fill="transparent" />
        <ellipse cx="264" cy="270" rx="34" ry="24" fill="transparent" />
        {blush && (
          <g filter={`url(#${uid}-soft)`} opacity={0.15 + blush.intensity * 0.6}>
            <ellipse cx="138" cy="268" rx="27" ry="15" fill={blush.color} />
            <ellipse cx="262" cy="268" rx="27" ry="15" fill={blush.color} />
          </g>
        )}
      </g>
      {/* contorno suave natural */}
      <path d="M200,252 C198,262 196,268 194,272" stroke={face.skinShade} strokeWidth="5" opacity="0.25" fill="none" filter={`url(#${uid}-soft2)`} />
      {face.freckles && (
        <g fill={shade(face.skinShade, -0.25)} opacity="0.55">
          {Array.from({ length: 26 }).map((_, i) => {
            const side = i % 2 ? 1 : -1;
            const x = 200 + side * (14 + rnd() * 52);
            const y = 250 + rnd() * 26;
            return <circle key={i} cx={x} cy={y} r={0.9 + rnd() * 0.9} />;
          })}
        </g>
      )}
      {/* ojos */}
      <g transform={eyeT}>
        <Eye uid={uid} face={face} makeup={makeup} side="L" />
      </g>
      <g transform="translate(400,0) scale(-1,1)">
        <g transform={eyeT}>
          <Eye uid={uid} face={face} makeup={makeup} side="R" />
        </g>
      </g>
      {face.beautyMark === 'eye' && <circle cx="124" cy="252" r="2.6" fill="#3a1a22" />}
      {face.beautyMark === 'cheek' && <circle cx="268" cy="262" r="2.4" fill="#3a1a22" />}
      {face.beautyMark === 'lip' && <circle cx="232" cy="286" r="2.2" fill="#3a1a22" />}
      {/* nariz */}
      <g>
        <path d="M193,269 C196,274 204,274 207,269" stroke={face.skinShade} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <ellipse cx="195" cy="270" rx="2.2" ry="1.3" fill={shade(face.skinShade, -0.3)} opacity="0.7" />
        <ellipse cx="205" cy="270" rx="2.2" ry="1.3" fill={shade(face.skinShade, -0.3)} opacity="0.7" />
        <ellipse cx="200" cy="262" rx="3" ry="4" fill={face.skinLight} opacity="0.7" />
      </g>
      {/* iluminador */}
      {hl && (
        <g filter={`url(#${uid}-soft2)`} fill={hl.color} opacity={0.2 + hl.intensity * 0.75}>
          <ellipse cx="146" cy="249" rx="17" ry="5" transform="rotate(-18 146 249)" />
          <ellipse cx="254" cy="249" rx="17" ry="5" transform="rotate(18 254 249)" />
          <ellipse cx="200" cy="246" rx="3" ry="11" />
          <ellipse cx="200" cy="283" rx="5" ry="2" />
        </g>
      )}
      {/* labios */}
      <g data-zone="lips" transform={`translate(200 300) scale(${face.lipScale}) translate(-200 -300)`}>
        <path d="M168,298 C186,305 214,305 232,298" stroke={face.skinShade} strokeWidth="5" opacity="0.25" fill="none" filter={`url(#${uid}-soft2)`} />
        <ellipse cx="200" cy="328" rx="18" ry="4" fill={face.skinShade} opacity="0.35" filter={`url(#${uid}-soft2)`} />
        <path d={UPPER_LIP} fill={shade(lipColor, -0.08)} />
        <path d={LOWER_LIP} fill={lipColor} />
        <path d={UPPER_LIP} fill={`url(#${uid}-lipShade)`} />
        <path d={LOWER_LIP} fill={`url(#${uid}-lipShade)`} />
        <path d="M171,296 C186,303 214,303 229,296" stroke={shade(lipColor, -0.55)} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d={UPPER_LIP} fill="none" stroke={shade(lipColor, -0.35)} strokeWidth="0.9" />
        <path d={LOWER_LIP} fill="none" stroke={shade(lipColor, -0.35)} strokeWidth="0.9" />
        {/* brillo base de muñeca + gloss */}
        <ellipse cx="200" cy="310" rx={10 + glossI * 6} ry={3 + glossI * 1.5} fill="#fff" opacity={0.35 + glossI * 0.55} />
        <ellipse cx="189" cy="291" rx="5" ry="1.6" fill="#fff" opacity={0.25 + glossI * 0.5} />
        {gloss && <path d={LOWER_LIP} fill={gloss.color} opacity={glossI * 0.25} />}
        {gloss && <ellipse cx="214" cy="313" rx="3" ry="1.4" fill="#fff" opacity={glossI} />}
      </g>
    </g>
  );
}
