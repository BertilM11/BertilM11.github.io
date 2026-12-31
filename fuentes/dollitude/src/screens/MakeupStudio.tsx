import { useRef, useState, type PointerEvent as RPE } from 'react';
import { useNav } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { NailDesign, ProductSwatch } from '../components/Thumbs';
import { nailStrength } from '../engine/nails';
import { Modal, ScreenHeader, Slider, useToast } from '../components/ui';
import { Scene } from '../components/Scene';
import { Sheet } from '../components/Stage';
import { MAKEUP_BY_ID, MAKEUP_PRODUCTS, MAKEUP_TOOLS } from '../data/beauty';
import type { Character, MakeupState, MakeupType } from '../data/types';
import { Doll } from '../engine/Doll';
import { K } from '../engine/assets';
import { premium } from '../engine/premium';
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
  const [confirmClear, setConfirmClear] = useState(false);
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

  /**
   * 1.1.2: elegir un producto lo aplica al momento en su zona (como en la tienda), sin tener
   * que tocar la cara. Si ya hay uno de la misma categoría, se sustituye y conserva su
   * intensidad. Tocar o deslizar sobre la cara sigue intensificando.
   */
  const pickProduct = (id: string) => {
    setSelected((s) => ({ ...s, [toolType]: id }));
    if (compare || layer?.productId === id) {
      sfx.play('tap');
      return;
    }
    dispatch({ type: 'makeupCheckpoint' });
    dispatch({ type: 'applyMakeup', productId: id, intensity: layer ? layer.intensity : 0.55 });
    sfx.play('brush');
  };

  const clearAll = () => {
    setConfirmClear(false);
    dispatch({ type: 'clearMakeup' });
    sfx.play('whoosh');
    toast('Rostro limpio · puedes deshacerlo');
  };

  return (
    <div className="game-screen makeup">
      <Scene name="makeup" dim={0.45} />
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
      <div className="game-body">
        <section className={`stage face-stage ${compare ? 'comparing' : ''}`} ref={stageRef} aria-label={`Rostro de ${character.name}`}>
          <div className="stage-light" aria-hidden="true" />
          {toolType === 'nails' && !compare ? (
            premium.has(K.hands(character.id)) ? (
              <Doll character={character} look={look} view="hands" className="face-doll" detail="close" title={`Manos de ${character.name}`} onZonePointer={applyAt} />
            ) : (
              <NailsView character={character} makeup={look.makeup} onNail={(e) => applyAt('nails', e)} />
            )
          ) : compare ? (
            <div className="compare">
              <Doll character={character} look={look} view="face" className="face-doll" detail="close" />
              <div className="compare-before" style={{ clipPath: `inset(0 ${(1 - split) * 100}% 0 0)` }}>
                <Doll character={character} look={{ ...look, makeup: before }} view="face" className="face-doll" detail="close" />
              </div>
              <div className="compare-line" style={{ left: `${split * 100}%` }} />
              <span className="compare-tag left">Antes</span>
              <span className="compare-tag right">Después</span>
              <input className="compare-range" type="range" min={0} max={100} value={split * 100} onChange={(e) => setSplit(Number(e.target.value) / 100)} aria-label="Deslizar comparación" />
            </div>
          ) : (
            <Doll character={character} look={look} view="face" className="face-doll" detail="close" onZonePointer={applyAt} />
          )}
          {bursts.map((b) => (
            <span key={b.id} className="burst" style={{ left: b.x, top: b.y, ['--c' as string]: b.color }} />
          ))}
          {!compare && <p className="stage-hint">Toca o desliza sobre {ZONE_LABEL[tool.zone]}</p>}
        </section>

        <Sheet title={tool.label}>
          <nav className="cats tools" aria-label="Herramientas">
            {MAKEUP_TOOLS.map((t) => (
              <button
                key={t.type}
                className={`cat ${toolType === t.type ? 'on' : ''}`}
                onClick={() => (sfx.play('tap'), setToolType(t.type))}
                aria-label={t.label}
                aria-pressed={toolType === t.type}
                title={t.label}
              >
                <Icon name={TOOL_ICON[t.type]} size={22} strokeWidth={1.6} />
                <small>{t.label}</small>
              </button>
            ))}
          </nav>
          <div className="carousel products one-row">
            {owned.map((p) => (
              <button
                key={p.id}
               
                className={`item-card ${productId === p.id ? 'on' : ''} ${layer?.productId === p.id ? 'applied' : ''}`}
                onClick={() => pickProduct(p.id)}
                aria-pressed={productId === p.id}
                title={p.name}
              >
                <ProductSwatch product={p} />
                <span className="item-name">{p.name}</span>
              </button>
            ))}
            <button className="item-card more" onClick={() => go('shop', { store: 'beauty' })}>
              <Icon name="plus" size={28} />
              <span className="item-name">Más productos</span>
            </button>
          </div>
          <div className="controls">
            <Slider
              label="Intensidad"
              value={layer?.intensity ?? 0}
              disabled={!layer}
              onStart={() => dispatch({ type: 'makeupCheckpoint' })}
              onChange={(v) => dispatch({ type: 'setMakeupIntensity', makeupType: toolType, intensity: v })}
            />
            <div className="tool-actions">
              <button className="pill-btn" aria-label="Deshacer" title="Deshacer" disabled={!hist.length} onClick={() => (dispatch({ type: 'undoMakeup' }), sfx.play('unequip'))}>
                <Icon name="undo" size={16} /> <span className="lbl">Deshacer</span>
              </button>
              <button className="pill-btn" aria-label={`Quitar ${tool.label.toLowerCase()}`} title={`Quitar ${tool.label.toLowerCase()}`} disabled={!layer} onClick={() => (dispatch({ type: 'removeMakeup', makeupType: toolType }), sfx.play('unequip'))}>
                <Icon name="minus" size={16} /> <span className="lbl">Quitar</span>
              </button>
              <button className="pill-btn" aria-label="Limpiar todo" title="Limpiar todo" onClick={() => (sfx.play('tap'), setConfirmClear(true))}>
                <Icon name="trash" size={16} /> <span className="lbl">Limpiar</span>
              </button>
              <button className="pill-btn" aria-label="Look original" title="Look original" onClick={() => (dispatch({ type: 'resetMakeup' }), sfx.play('sparkle'))}>
                <Icon name="reset" size={16} /> <span className="lbl">Original</span>
              </button>
            </div>
          </div>
        </Sheet>
      </div>
      {confirmClear && (
        <Modal
          title="¿Quitar todo el maquillaje?"
          onClose={() => setConfirmClear(false)}
          actions={
            <>
              <button className="btn ghost" onClick={() => setConfirmClear(false)}>
                Cancelar
              </button>
              <button className="btn primary" onClick={clearAll}>
                Quitar todo
              </button>
            </>
          }
        >
          <p>Se quitarán todos los productos del rostro de {character.name}. Si te arrepientes, usa Deshacer.</p>
        </Modal>
      )}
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

const NATURAL_NAIL = '#f4d8d8';

function NailsView({ character, makeup, onNail }: { character: Character; makeup: MakeupState; onNail: (e: RPE<Element>) => void }) {
  const uid = 'nails';
  const f = character.face;
  const n = makeup.nails;
  const fill = n ? (n.variant === 'chrome' ? `url(#${uid}-chrome)` : n.color) : NATURAL_NAIL;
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
              fill={NATURAL_NAIL}
              stroke={f.skinShade}
              strokeWidth="1.5"
            />
            {n && (
              <g opacity={nailStrength(n.intensity)} data-layer="nails">
                <path
                  d={`M${fg.x - 13},${fg.top + 48} L${fg.x - 13},${fg.top + 10} C${fg.x - 13},${fg.top - 6} ${fg.x + 13},${fg.top - 6} ${fg.x + 13},${fg.top + 10} L${fg.x + 13},${fg.top + 48} C${fg.x + 6},${fg.top + 54} ${fg.x - 6},${fg.top + 54} ${fg.x - 13},${fg.top + 48} Z`}
                  fill={fill}
                  stroke={shade(n.color, -0.4)}
                  strokeWidth="1.5"
                />
                <NailDesign variant={n.variant ?? 'solid'} color={n.color} x={fg.x} y={fg.top + 26} scale={1.5} uid={uid} />
              </g>
            )}
            <rect x={fg.x - 8} y={fg.top + 6} width="4" height="34" rx="2" fill="#fff" opacity="0.5" />
          </g>
        </g>
      ))}
    </svg>
  );
}
