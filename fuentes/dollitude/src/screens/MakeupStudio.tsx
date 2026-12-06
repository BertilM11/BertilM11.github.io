import { useRef, useState, type PointerEvent as RPE } from 'react';
import { useNav } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { NailDesign, ProductSwatch } from '../components/Thumbs';
import { ScreenHeader, Slider, useToast } from '../components/ui';
import { MAKEUP_BY_ID, MAKEUP_PRODUCTS, MAKEUP_TOOLS } from '../data/beauty';
import type { Character, MakeupState, MakeupType } from '../data/types';
import { Doll } from '../engine/Doll';
import { GlobalDefs, shade } from '../engine/paint';
import { useActive, useGame } from '../state/store';

const TOOL_ICON: Record<MakeupType, string> = {
  lipstick: 'lips',
  gloss: 'sparkle',
  eyeshadow: 'palette',
  eyeliner: 'edit',
  lashes: 'eye',
  blush: 'cheek',
  highlighter: 'star',
  brows: 'brow',
  nails: 'nail',
};
const ZONE_LABEL: Record<string, string> = { lips: 'los labios', eyes: 'los ojos', cheeks: 'las mejillas', brows: 'las cejas', nails: 'las uñas' };

interface Burst {
  id: number;
  x: number;
  y: number;
  color: string;
}

export function MakeupStudio() {
  const { go } = useNav();
  const { state, dispatch } = useGame();
  const { character, look } = useActive();
  const toast = useToast();
  const [toolType, setToolType] = useState<MakeupType>('lipstick');
  const [selected, setSelected] = useState<Partial<Record<MakeupType, string>>>({});
  const [before] = useState<MakeupState>(() => JSON.parse(JSON.stringify(look.makeup)));
  const [compare, setCompare] = useState(false);
  const [split, setSplit] = useState(0.5);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const lastHint = useRef(0);

  const tool = MAKEUP_TOOLS.find((t) => t.type === toolType)!;
  const owned = MAKEUP_PRODUCTS.filter((p) => p.type === toolType && state.owned.makeup.includes(p.id));
  const layer = look.makeup[toolType];
  const productId = selected[toolType] ?? layer?.productId ?? owned[0]?.id;
  const product = productId ? MAKEUP_BY_ID[productId] : undefined;
  const hist = state.makeupHistory[character.id] ?? [];

  const burst = (e: RPE<Element>, color: string) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    const b = { id: Math.random(), x: e.clientX - r.left, y: e.clientY - r.top, color };
    setBursts((x) => [...x.slice(-6), b]);
    setTimeout(() => setBursts((x) => x.filter((y) => y.id !== b.id)), 650);
  };

  const applyAt = (zone: string, e: RPE<Element>) => {
    if (!product || compare) return;
    const down = e.type === 'pointerdown';
    if (zone !== tool.zone) {
      if (down && performance.now() - lastHint.current > 1200) {
        lastHint.current = performance.now();
        sfx.play('error');
        toast(`Este producto va en ${ZONE_LABEL[tool.zone]}`, 'warn');
      }
      return;
    }
    const cur = look.makeup[toolType];
    let intensity: number;
    if (down) {
      dispatch({ type: 'makeupCheckpoint' });
      intensity = cur && cur.productId === product.id ? Math.min(1, cur.intensity + 0.15) : 0.55;
    } else {
      if (!cur || cur.productId !== product.id) return;
      intensity = Math.min(1, cur.intensity + 0.025);
      if (intensity === cur.intensity) return;
    }
    dispatch({ type: 'applyMakeup', productId: product.id, intensity });
    sfx.play('brush');
    if (down) burst(e, product.color);
  };

  return (
    <div className="page makeup">
      <ScreenHeader
        title="Maquillaje"
        icon="brush"
        onBack={() => go('home')}
        right={
          <button className={`icon-btn ${compare ? 'on' : ''}`} aria-label="Comparar antes y después" aria-pressed={compare} onClick={() => (sfx.play('tap'), setCompare((c) => !c))}>
            <Icon name="compare" />
          </button>
        }
      />
      <div className="studio">
        <nav className="rail" aria-label="Herramientas">
          {MAKEUP_TOOLS.map((t) => (
            <button
              key={t.type}
              className={`rail-btn ${toolType === t.type ? 'on' : ''}`}
              onClick={() => (sfx.play('tap'), setToolType(t.type))}
              aria-label={t.label}
              title={t.label}
            >
              <Icon name={TOOL_ICON[t.type]} size={26} strokeWidth={1.5} />
              <small>{t.label}</small>
            </button>
          ))}
        </nav>

        <section className={`stage face-stage glass ${compare ? 'comparing' : ''}`} ref={stageRef}>
          <div className="stage-glow" />
          {toolType === 'nails' && !compare ? (
            <NailsView character={character} makeup={look.makeup} onNail={(e) => applyAt('nails', e)} />
          ) : compare ? (
            <div className="compare">
              <Doll character={character} look={look} view="face" className="face-doll" />
              <div className="compare-before" style={{ clipPath: `inset(0 ${(1 - split) * 100}% 0 0)` }}>
                <Doll character={character} look={{ ...look, makeup: before }} view="face" className="face-doll" />
              </div>
              <div className="compare-line" style={{ left: `${split * 100}%` }} />
              <span className="compare-tag left">Antes</span>
              <span className="compare-tag right">Después</span>
              <input className="compare-range" type="range" min={0} max={100} value={split * 100} onChange={(e) => setSplit(Number(e.target.value) / 100)} aria-label="Deslizar comparación" />
            </div>
          ) : (
            <Doll character={character} look={look} view="face" className="face-doll" onZonePointer={applyAt} />
          )}
          {bursts.map((b) => (
            <span key={b.id} className="burst" style={{ left: b.x, top: b.y, ['--c' as string]: b.color }} />
          ))}
          {!compare && <p className="stage-hint">Toca o desliza sobre {ZONE_LABEL[tool.zone]}</p>}
        </section>

        <section className="catalog glass">
          <h2 className="catalog-title">{tool.label}</h2>
          <div className="item-grid products">
            {owned.map((p) => (
              <button
                key={p.id}
                className={`item-card ${productId === p.id ? 'on' : ''} ${layer?.productId === p.id ? 'applied' : ''}`}
                onClick={() => (sfx.play('tap'), setSelected((s) => ({ ...s, [toolType]: p.id })))}
                aria-pressed={productId === p.id}
                title={p.name}
              >
                <ProductSwatch product={p} />
                <span className="item-name">{p.name}</span>
              </button>
            ))}
            <button className="item-card more" onClick={() => go('shop', { store: 'beauty' })}>
              <Icon name="plus" size={30} />
              <span className="item-name">Más productos</span>
            </button>
          </div>
          <Slider
            label="Intensidad"
            value={layer?.intensity ?? 0}
            disabled={!layer}
            onStart={() => dispatch({ type: 'makeupCheckpoint' })}
            onChange={(v) => dispatch({ type: 'setMakeupIntensity', makeupType: toolType, intensity: v })}
          />
          <div className="tool-actions">
            <button className="pill-btn" disabled={!hist.length} onClick={() => (dispatch({ type: 'undoMakeup' }), sfx.play('unequip'))}>
              <Icon name="undo" size={16} /> Deshacer
            </button>
            <button className="pill-btn" disabled={!layer} onClick={() => (dispatch({ type: 'removeMakeup', makeupType: toolType }), sfx.play('unequip'))}>
              <Icon name="minus" size={16} /> Quitar {tool.label.toLowerCase()}
            </button>
            <button className="pill-btn" onClick={() => (dispatch({ type: 'clearMakeup' }), sfx.play('whoosh'), toast('Rostro limpio'))}>
              <Icon name="trash" size={16} /> Limpiar todo
            </button>
            <button className="pill-btn" onClick={() => (dispatch({ type: 'resetMakeup' }), sfx.play('sparkle'))}>
              <Icon name="reset" size={16} /> Look original
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ---------- vista de mano para uñas ---------- */
const FINGERS = [
  { x: 62, top: 58, h: 120, r: -14 },
  { x: 104, top: 26, h: 150, r: -5 },
  { x: 148, top: 16, h: 160, r: 1 },
  { x: 192, top: 30, h: 148, r: 7 },
  { x: 230, top: 84, h: 110, r: 16 },
];

function NailsView({ character, makeup, onNail }: { character: Character; makeup: MakeupState; onNail: (e: RPE<Element>) => void }) {
  const uid = 'nails';
  const f = character.face;
  const n = makeup.nails;
  const fill = n ? (n.variant === 'chrome' ? `url(#${uid}-chrome)` : n.color) : '#f4d8d8';
  return (
    <svg viewBox="0 0 300 380" className="nails-view" role="img" aria-label="Mano para aplicar diseños de uñas">
      <GlobalDefs uid={uid} />
      <path d="M40,200 C40,320 90,370 150,372 C214,372 262,320 260,230 C250,180 60,170 40,200 Z" fill={f.skin} stroke={f.skinShade} strokeWidth="2" />
      {FINGERS.map((fg, i) => (
        <g key={i} transform={`rotate(${fg.r} ${fg.x} 240)`}>
          <rect x={fg.x - 19} y={fg.top} width="38" height={fg.h + 60} rx="19" fill={f.skin} stroke={f.skinShade} strokeWidth="2" />
          <rect x={fg.x - 19} y={fg.top} width="38" height={fg.h + 60} rx="19" fill={`url(#${uid}-volH)`} opacity="0.6" />
          <path d={`M${fg.x - 14},${fg.top + 92} q14,6 28,0`} stroke={f.skinShade} fill="none" opacity="0.6" />
          <g onPointerDown={onNail} style={{ cursor: 'pointer' }} data-zone="nails">
            <path
              d={`M${fg.x - 13},${fg.top + 48} L${fg.x - 13},${fg.top + 10} C${fg.x - 13},${fg.top - 6} ${fg.x + 13},${fg.top - 6} ${fg.x + 13},${fg.top + 10} L${fg.x + 13},${fg.top + 48} C${fg.x + 6},${fg.top + 54} ${fg.x - 6},${fg.top + 54} ${fg.x - 13},${fg.top + 48} Z`}
              fill={fill}
              stroke={n ? shade(n.color, -0.4) : f.skinShade}
              strokeWidth="1.5"
              opacity={n ? 0.55 + n.intensity * 0.45 : 1}
            />
            {n && <NailDesign variant={n.variant ?? 'solid'} color={n.color} x={fg.x} y={fg.top + 26} scale={1.5} uid={uid} />}
            <rect x={fg.x - 8} y={fg.top + 6} width="4" height="34" rx="2" fill="#fff" opacity="0.5" />
          </g>
        </g>
      ))}
    </svg>
  );
}
