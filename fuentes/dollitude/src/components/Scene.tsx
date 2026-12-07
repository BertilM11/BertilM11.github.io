import { memo, type ReactNode } from 'react';
import { K } from '../engine/assets';
import { premium } from '../engine/premium';

/**
 * Fondo de escena. Si existe `assets-premium/scenes/<nombre>.webp` se usa la
 * ilustración premium; si no, un decorado vectorial PROVISIONAL.
 */
export type SceneName = 'home' | 'wardrobe' | 'makeup' | 'mall' | 'store-fashion' | 'store-shoes' | 'store-beauty' | 'store-accessories';

export const SCENES: SceneName[] = ['home', 'wardrobe', 'makeup', 'mall', 'store-fashion', 'store-shoes', 'store-beauty', 'store-accessories'];

const PALETTE = ['#f49ac6', '#f3d6e6', '#b79be0', '#e25aa0', '#ffffff', '#1f171c', '#c88ee0', '#ffb3db'];

function Defs() {
  return (
    <defs>
      <linearGradient id="sc-wall" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#3a0f35" />
        <stop offset="0.7" stopColor="#5e1f55" />
        <stop offset="1" stopColor="#2a0a27" />
      </linearGradient>
      <linearGradient id="sc-floor" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#c9739f" />
        <stop offset="0.25" stopColor="#7a2c66" />
        <stop offset="1" stopColor="#24081f" />
      </linearGradient>
      <linearGradient id="sc-panel" x1="0" x2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0.25" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0.07" />
        <stop offset="1" stopColor="#000" stopOpacity="0.25" />
      </linearGradient>
      <linearGradient id="sc-chrome" x1="0" x2="0.3" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset="0.4" stopColor="#d9b8cf" />
        <stop offset="0.55" stopColor="#8d5f80" />
        <stop offset="0.7" stopColor="#fbe8f4" />
        <stop offset="1" stopColor="#b98aa9" />
      </linearGradient>
      <radialGradient id="sc-spot" cx="0.5" cy="0" r="1">
        <stop offset="0" stopColor="#ffe3f3" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffe3f3" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sc-bulb" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff" />
        <stop offset="0.35" stopColor="#ffe7c2" />
        <stop offset="1" stopColor="#ffb3db" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sc-mirror" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#f8e9f3" stopOpacity="0.5" />
        <stop offset="0.45" stopColor="#8f5c86" stopOpacity="0.4" />
        <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.35" />
        <stop offset="0.6" stopColor="#7a3f70" stopOpacity="0.35" />
        <stop offset="1" stopColor="#e7cde0" stopOpacity="0.45" />
      </linearGradient>
      <filter id="sc-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="7" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="sc-blur">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  );
}

function Room({ children, floorY = 680 }: { children?: ReactNode; floorY?: number }) {
  return (
    <g>
      <rect width="1600" height="900" fill="url(#sc-wall)" />
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={i * 100} y="0" width="100" height={floorY} fill="url(#sc-panel)" />
      ))}
      <rect x="0" y={floorY - 14} width="1600" height="14" fill="url(#sc-chrome)" opacity="0.6" />
      <rect x="0" y={floorY} width="1600" height={900 - floorY} fill="url(#sc-floor)" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={800} y1={floorY} x2={-800 + i * 400} y2={900} stroke="#fff" strokeOpacity="0.06" />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={i} x1="0" x2="1600" y1={floorY + 40 + i * i * 40} y2={floorY + 40 + i * i * 40} stroke="#fff" strokeOpacity="0.05" />
      ))}
      {children}
      <polygon points="640,0 960,0 1180,900 420,900" fill="url(#sc-spot)" />
      <ellipse cx="800" cy={floorY + 120} rx="260" ry="40" fill="#ff8ccf" opacity="0.25" filter="url(#sc-blur)" />
    </g>
  );
}

function Curtains() {
  return (
    <g>
      {[0, 1].map((s) => (
        <g key={s} transform={s ? 'translate(1600,0) scale(-1,1)' : undefined}>
          <path d="M0,0 L230,0 C200,260 230,520 170,900 L0,900 Z" fill="#7a1f5c" />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M${20 + i * 34},0 C${10 + i * 32},300 ${30 + i * 30},600 ${i * 28},900`} stroke="#000" strokeOpacity="0.25" strokeWidth="10" fill="none" />
          ))}
          <path d="M0,0 L250,0 L250,40 C170,60 80,60 0,40 Z" fill="#a8327c" />
          <path d="M150,470 C180,480 200,500 190,520" stroke="url(#sc-chrome)" strokeWidth="8" fill="none" />
        </g>
      ))}
    </g>
  );
}

function Rack({ x, y, w = 360, seed = 0 }: { x: number; y: number; w?: number; seed?: number }) {
  const n = Math.floor(w / 34);
  return (
    <g>
      <line x1={x} y1={y} x2={x + w} y2={y} stroke="url(#sc-chrome)" strokeWidth="7" strokeLinecap="round" />
      <line x1={x + 10} y1={y} x2={x + 10} y2={y + 360} stroke="url(#sc-chrome)" strokeWidth="5" />
      <line x1={x + w - 10} y1={y} x2={x + w - 10} y2={y + 360} stroke="url(#sc-chrome)" strokeWidth="5" />
      {Array.from({ length: n }).map((_, i) => {
        const cx = x + 22 + i * 34;
        const c = PALETTE[(i + seed) % PALETTE.length];
        const long = (i + seed) % 3 === 0;
        return (
          <g key={i}>
            <path d={`M${cx},${y} q0,-10 8,-12`} stroke="#d9c6d9" strokeWidth="2" fill="none" />
            <path d={`M${cx - 18},${y + 14} L${cx + 18},${y + 14} L${cx + 24},${y + (long ? 220 : 130)} L${cx - 24},${y + (long ? 220 : 130)} Z`} fill={c} opacity="0.92" />
            <path d={`M${cx - 18},${y + 14} L${cx + 18},${y + 14} L${cx + 24},${y + (long ? 220 : 130)} L${cx - 24},${y + (long ? 220 : 130)} Z`} fill="url(#sc-panel)" />
          </g>
        );
      })}
    </g>
  );
}

function Shelf({ x, y, w, items }: { x: number; y: number; w: number; items: 'shoes' | 'bottles' | 'bags' | 'boxes' }) {
  const n = Math.floor(w / 70);
  return (
    <g>
      <rect x={x} y={y} width={w} height="10" rx="3" fill="url(#sc-chrome)" />
      <rect x={x} y={y + 10} width={w} height="6" fill="#000" opacity="0.25" />
      {Array.from({ length: n }).map((_, i) => {
        const cx = x + 35 + i * 70;
        const c = PALETTE[i % PALETTE.length];
        if (items === 'shoes')
          return (
            <g key={i}>
              <path d={`M${cx - 26},${y} L${cx - 26},${y - 30} C${cx - 10},${y - 34} ${cx},${y - 20} ${cx + 24},${y - 12} L${cx + 26},${y} Z`} fill={c} />
              <rect x={cx - 28} y={y - 6} width="56" height="6" fill="#1a0c18" />
            </g>
          );
        if (items === 'bottles')
          return (
            <g key={i}>
              <rect x={cx - 10} y={y - 46} width="20" height="46" rx="5" fill={c} opacity="0.85" />
              <rect x={cx - 6} y={y - 58} width="12" height="14" rx="3" fill="url(#sc-chrome)" />
              <rect x={cx + 14} y={y - 28} width="14" height="28" rx="4" fill={PALETTE[(i + 3) % 8]} opacity="0.8" />
            </g>
          );
        if (items === 'bags')
          return (
            <g key={i}>
              <path d={`M${cx - 14},${y - 40} a14,14 0 0 1 28,0`} stroke="url(#sc-chrome)" strokeWidth="3" fill="none" />
              <rect x={cx - 24} y={y - 40} width="48" height="40" rx="9" fill={c} />
            </g>
          );
        return <rect key={i} x={cx - 26} y={y - 34} width="52" height="34" rx="3" fill={c} opacity="0.8" />;
      })}
    </g>
  );
}

function Neon({ x, y, kind }: { x: number; y: number; kind: 'heart' | 'bag' | 'star' | 'lips' | 'shoe' }) {
  const d: Record<string, string> = {
    heart: 'M0,40 C-60,0 -40,-50 0,-20 C40,-50 60,0 0,40 Z',
    bag: 'M-40,-20 h80 l-8,70 h-64 Z M-20,-20 v-14 a20,20 0 0 1 40,0 v14',
    star: 'M0,-50 L14,-14 L50,-12 L22,10 L32,46 L0,26 L-32,46 L-22,10 L-50,-12 L-14,-14 Z',
    lips: 'M-60,0 C-30,-30 -10,-24 0,-14 C10,-24 30,-30 60,0 C30,34 -30,34 -60,0 Z M-60,0 C-20,8 20,8 60,0',
    shoe: 'M-50,30 L-50,-20 C-30,-20 -20,0 10,10 C40,16 56,22 56,30 Z M30,30 L36,60',
  };
  return (
    <g transform={`translate(${x} ${y})`} filter="url(#sc-glow)">
      <path d={d[kind]} fill="none" stroke="#ff7bc4" strokeWidth="6" strokeLinejoin="round" />
      <path d={d[kind]} fill="none" stroke="#ffe3f3" strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}

function Mirror({ x, y, w, h, bulbs = true }: { x: number; y: number; w: number; h: number; bulbs?: boolean }) {
  const r = w / 2;
  return (
    <g>
      <path d={`M${x},${y + h} L${x},${y + r} A${r},${r} 0 0 1 ${x + w},${y + r} L${x + w},${y + h} Z`} fill="url(#sc-chrome)" />
      <path d={`M${x + 14},${y + h - 10} L${x + 14},${y + r} A${r - 14},${r - 14} 0 0 1 ${x + w - 14},${y + r} L${x + w - 14},${y + h - 10} Z`} fill="url(#sc-mirror)" />
      <path d={`M${x + 40},${y + r + 40} L${x + 90},${y + r - 10}`} stroke="#fff" strokeOpacity="0.5" strokeWidth="10" strokeLinecap="round" />
      {bulbs &&
        Array.from({ length: 9 }).map((_, i) => {
          const a = Math.PI + (Math.PI * i) / 8;
          const bx = x + r + Math.cos(a) * (r + 18);
          const by = y + r + Math.sin(a) * (r + 18);
          return <circle key={i} cx={bx} cy={by} r="14" fill="url(#sc-bulb)" />;
        })}
    </g>
  );
}

function Vanity() {
  return (
    <g>
      <rect x="300" y="120" width="1000" height="520" rx="30" fill="url(#sc-chrome)" />
      <rect x="326" y="146" width="948" height="468" rx="20" fill="url(#sc-mirror)" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i}>
          <circle cx={340 + i * 84} cy="120" r="20" fill="url(#sc-bulb)" />
          <circle cx={340 + i * 84} cy="640" r="20" fill="url(#sc-bulb)" />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx="300" cy={190 + i * 100} r="20" fill="url(#sc-bulb)" />
          <circle cx="1300" cy={190 + i * 100} r="20" fill="url(#sc-bulb)" />
        </g>
      ))}
      <rect x="200" y="660" width="1200" height="40" rx="10" fill="#f6d9ea" />
      <Shelf x={240} y={660} w={360} items="bottles" />
      <Shelf x={1000} y={660} w={360} items="bottles" />
    </g>
  );
}

/* La tarima la dibuja el escenario de la muñeca (Stage), no el fondo. */
export function Podium() {
  return (
    <g>
      <ellipse cx="800" cy="760" rx="300" ry="50" fill="#f6d9ea" />
      <rect x="500" y="700" width="600" height="60" fill="#e8c6dc" />
      <ellipse cx="800" cy="700" rx="300" ry="50" fill="#fff3fa" />
      <ellipse cx="800" cy="700" rx="260" ry="38" fill="none" stroke="#ff9ad2" strokeWidth="3" opacity="0.8" filter="url(#sc-glow)" />
    </g>
  );
}

function ProvisionalScene({ name }: { name: SceneName }) {
  let body: ReactNode;
  switch (name) {
    case 'wardrobe':
      body = (
        <Room>
          <Rack x={160} y={260} w={380} seed={1} />
          <Rack x={1060} y={260} w={380} seed={4} />
          <Mirror x={640} y={120} w={320} h={560} />
          <Neon x={800} y={70} kind="heart" />
          <Curtains />
        </Room>
      );
      break;
    case 'makeup':
      body = (
        <Room floorY={720}>
          <Vanity />
          <Neon x={800} y={60} kind="lips" />
        </Room>
      );
      break;
    case 'store-shoes':
      body = (
        <Room>
          {[250, 380, 510].map((y) => (
            <g key={y}>
              <Shelf x={120} y={y} w={460} items="shoes" />
              <Shelf x={1020} y={y} w={460} items="shoes" />
            </g>
          ))}
          <Neon x={800} y={140} kind="shoe" />
        </Room>
      );
      break;
    case 'store-beauty':
      body = (
        <Room>
          {[260, 400, 540].map((y) => (
            <g key={y}>
              <Shelf x={120} y={y} w={460} items="bottles" />
              <Shelf x={1020} y={y} w={460} items="bottles" />
            </g>
          ))}
          <Mirror x={680} y={200} w={240} h={420} />
          <Neon x={800} y={120} kind="lips" />
        </Room>
      );
      break;
    case 'store-accessories':
      body = (
        <Room>
          {[280, 430].map((y) => (
            <g key={y}>
              <Shelf x={120} y={y} w={460} items="bags" />
              <Shelf x={1020} y={y} w={460} items="bags" />
            </g>
          ))}
          <Neon x={800} y={140} kind="star" />
        </Room>
      );
      break;
    case 'store-fashion':
    case 'mall':
      body = (
        <Room>
          <Rack x={100} y={240} w={440} seed={2} />
          <Rack x={1060} y={240} w={440} seed={5} />
          <Neon x={800} y={160} kind="bag" />
          <Shelf x={640} y={430} w={320} items="boxes" />
        </Room>
      );
      break;
    default:
      body = (
        <Room>
          <Curtains />
          <Neon x={800} y={120} kind="star" />
        </Room>
      );
  }
  return (
    <svg className="scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-provisional="true">
      <Defs />
      {body}
    </svg>
  );
}

/**
 * `variant`: fondo adicional opcional (p. ej. `home-menu`, el salón sin tarima fija del
 * menú principal). Si no hay arte premium para la variante se usa el del escenario.
 */
export const Scene = memo(function Scene({ name, variant, dim = 0.35 }: { name: SceneName; variant?: string; dim?: number }) {
  const v = variant ? premium.get(K.scene(variant)) : null;
  const a = v ?? premium.get(K.scene(name));
  return (
    <div className="scene" data-scene={name} data-variant={v ? variant : undefined} data-premium={a ? 'true' : undefined} aria-hidden="true">
      {a ? <img className="scene-img" src={a.src} alt="" draggable={false} /> : <ProvisionalScene name={name} />}
      <div className="scene-dim" style={{ opacity: dim }} />
    </div>
  );
});
