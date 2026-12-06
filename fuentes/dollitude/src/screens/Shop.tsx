import { useMemo, useState, type ReactNode } from 'react';
import { useNav } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { HairThumb, ItemThumb, ProductSwatch } from '../components/Thumbs';
import { Coins, Modal, ScreenHeader, useToast } from '../components/ui';
import { HAIR_COLORS, HAIR_STYLES, MAKEUP_PRODUCTS, MAKEUP_TOOLS } from '../data/beauty';
import { CATALOG, ITEM_BY_ID } from '../data/catalog';
import type { Character, CharacterLook, StoreId } from '../data/types';
import { Doll } from '../engine/Doll';
import { isOwned, priceOf, type CartLine } from '../state/game';
import { useActive, useGame } from '../state/store';

const STORES: Array<{ id: StoreId; name: string; icon: string; blurb: string }> = [
  { id: 'fashion', name: 'Fashion Boutique', icon: 'top', blurb: 'Blusas, pantalones, faldas, vestidos y chaquetas' },
  { id: 'shoes', name: 'Shoe Store', icon: 'shoe', blurb: 'Plataformas, botas, tenis y tacones' },
  { id: 'beauty', name: 'Beauty Studio', icon: 'brush', blurb: 'Maquillaje, uñas, peinados y color' },
  { id: 'accessories', name: 'Accessories Store', icon: 'bag', blurb: 'Bolsos, lentes, joyería y accesorios' },
];

interface Entry {
  line: CartLine;
  name: string;
  category: string;
  thumb: (c: Character, look: CharacterLook) => ReactNode;
}

function entriesFor(store: StoreId): Entry[] {
  if (store !== 'beauty')
    return CATALOG.filter((i) => i.store === store).map((i) => ({
      line: { kind: 'item', id: i.id },
      name: i.name,
      category: i.category,
      thumb: () => <ItemThumb item={i} />,
    }));
  const label = Object.fromEntries(MAKEUP_TOOLS.map((t) => [t.type, t.label]));
  return [
    ...MAKEUP_PRODUCTS.map<Entry>((p) => ({
      line: { kind: 'makeup', id: p.id },
      name: p.name,
      category: label[p.type],
      thumb: () => <ProductSwatch product={p} />,
    })),
    ...HAIR_STYLES.map<Entry>((h) => ({
      line: { kind: 'hairStyle', id: h.id },
      name: h.name,
      category: 'Peinados',
      thumb: (c, look) => <HairThumb character={c} style={h.id} color={look.hair.color} />,
    })),
    ...HAIR_COLORS.map<Entry>((h) => ({
      line: { kind: 'hairColor', id: h.id },
      name: h.name,
      category: 'Color de cabello',
      thumb: (c, look) => <HairThumb character={c} style={look.hair.style} color={h.id} />,
    })),
  ];
}

const ALL_ENTRIES: Record<string, Entry> = Object.fromEntries(
  (['fashion', 'shoes', 'beauty', 'accessories'] as StoreId[]).flatMap((s) => entriesFor(s)).map((e) => [`${e.line.kind}:${e.line.id}`, e]),
);

/** Look de prueba (probador) con el producto aplicado. */
export function tryOn(look: CharacterLook, line: CartLine): CharacterLook {
  const next: CharacterLook = { ...look, outfit: { ...look.outfit }, hair: { ...look.hair }, makeup: { ...look.makeup } };
  if (line.kind === 'item') {
    const it = ITEM_BY_ID[line.id];
    next.outfit[it.slot] = it.id;
    if (it.slot === 'dress') {
      delete next.outfit.top;
      delete next.outfit.bottom;
    }
    if (it.slot === 'top' || it.slot === 'bottom') delete next.outfit.dress;
  } else if (line.kind === 'hairStyle') next.hair.style = line.id;
  else if (line.kind === 'hairColor') next.hair.color = line.id;
  else {
    const p = MAKEUP_PRODUCTS.find((m) => m.id === line.id)!;
    next.makeup[p.type] = { productId: p.id, color: p.color, variant: p.variant, intensity: 0.75 };
  }
  return next;
}

export function Shop({ initialStore }: { initialStore?: StoreId }) {
  const { go } = useNav();
  const { state, dispatch } = useGame();
  const { character, look } = useActive();
  const toast = useToast();
  const [store, setStore] = useState<StoreId | null>(initialStore ?? null);
  const [cat, setCat] = useState('Todo');
  const [fitting, setFitting] = useState<CartLine | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [done, setDone] = useState<number | null>(null);

  const entries = useMemo(() => (store ? entriesFor(store) : []), [store]);
  const cats = useMemo(() => ['Todo', ...new Set(entries.map((e) => e.category))], [entries]);
  const shown = entries.filter((e) => cat === 'Todo' || e.category === cat);
  const total = state.cart.reduce((s, l) => s + priceOf(l), 0);
  const inCart = (l: CartLine) => state.cart.some((c) => c.kind === l.kind && c.id === l.id);
  const storeDef = STORES.find((s) => s.id === store);

  const add = (l: CartLine) => {
    dispatch({ type: 'addToCart', line: l });
    sfx.play('equip');
    toast('Añadido al carrito');
  };

  const fittingEntry = fitting ? ALL_ENTRIES[`${fitting.kind}:${fitting.id}`] : null;
  const preview = fitting ? tryOn(look, fitting) : look;
  const faceView = fitting?.kind === 'makeup' || fitting?.kind === 'hairStyle' || fitting?.kind === 'hairColor';

  const cartBtn = (
    <button className="icon-btn cart-btn" aria-label={`Carrito (${state.cart.length})`} onClick={() => (sfx.play('tap'), setCartOpen(true))}>
      <Icon name="cart" />
      {state.cart.length > 0 && <span className="cart-count">{state.cart.length}</span>}
    </button>
  );

  return (
    <div className="page shop">
      <ScreenHeader
        title={storeDef ? storeDef.name : 'Compras'}
        icon="bag"
        onBack={() => (store && !initialStore ? (setStore(null), setFitting(null), sfx.play('whoosh')) : go('home'))}
        right={
          <>
            <Coins value="inf" />
            {cartBtn}
          </>
        }
      />

      {!store ? (
        <div className="mall">
          <div className="boutique glass" aria-hidden="true">
            <svg viewBox="0 0 600 340" className="boutique-art">
              <defs>
                <linearGradient id="bq-floor" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#5b2350" />
                  <stop offset="1" stopColor="#f3b6d6" />
                </linearGradient>
                <filter id="bq-glow">
                  <feGaussianBlur stdDeviation="4" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <rect width="600" height="340" fill="#2a0f2b" />
              <path d="M0,250 L600,250 L600,340 L0,340 Z" fill="url(#bq-floor)" opacity="0.6" />
              <path d="M150,30 Q300,0 450,30" stroke="#ffb3e0" strokeWidth="4" fill="none" filter="url(#bq-glow)" />
              {[40, 470].map((x) => (
                <g key={x}>
                  <rect x={x} y="70" width="90" height="170" rx="8" fill="#3d1640" stroke="#ff9ad2" strokeOpacity="0.5" />
                  <line x1={x + 6} y1="90" x2={x + 84} y2="90" stroke="#e6c6ee" strokeWidth="3" />
                  {[0, 1, 2, 3, 4].map((k) => (
                    <path key={k} d={`M${x + 12 + k * 15},90 l-6,60 l18,0 Z`} fill={['#f49ac6', '#f3d6e6', '#b79be0', '#e25aa0', '#ffffff'][k]} opacity="0.9" />
                  ))}
                  <rect x={x + 10} y="180" width="70" height="8" fill="#e6c6ee" opacity="0.7" />
                  <rect x={x + 16} y="160" width="20" height="20" rx="4" fill="#f49ac6" />
                  <rect x={x + 50} y="164" width="22" height="16" rx="4" fill="#d7d0e3" />
                </g>
              ))}
              <ellipse cx="300" cy="262" rx="110" ry="22" fill="#e8c6dc" />
              <rect x="200" y="200" width="200" height="62" rx="10" fill="#f6d9ea" />
              <rect x="200" y="200" width="200" height="14" rx="7" fill="#fff" opacity="0.7" />
              <g filter="url(#bq-glow)" stroke="#ff7bc4" strokeWidth="4" fill="none">
                <path d="M265,120 h70 l-6,58 h-58 Z" />
                <path d="M282,120 v-10 a18,18 0 0 1 36,0 v10" />
                <path d="M300,136 l5,10 11,1 -8,8 2,11 -10,-6 -10,6 2,-11 -8,-8 11,-1 Z" strokeWidth="3" />
              </g>
            </svg>
          </div>
          <div className="store-list">
            {STORES.map((s) => (
              <button key={s.id} className="store-btn glass" onClick={() => (sfx.play('tap'), setStore(s.id), setCat('Todo'))}>
                <Icon name={s.icon} size={30} strokeWidth={1.5} />
                <span>
                  <b>{s.name}</b>
                  <small>{s.blurb}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="store">
          <div className="tabs" role="tablist">
            {cats.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={`tab ${cat === c ? 'on' : ''}`} onClick={() => (sfx.play('tap'), setCat(c))}>
                {c}
              </button>
            ))}
          </div>
          <div className="store-body">
            <section className="catalog glass">
              <div className="item-grid shop-grid">
                {shown.map((e) => {
                  const own = isOwned(state, e.line);
                  const cart = inCart(e.line);
                  const sel = fitting?.kind === e.line.kind && fitting.id === e.line.id;
                  return (
                    <button key={e.line.kind + e.line.id} className={`item-card ${sel ? 'on' : ''}`} onClick={() => (sfx.play('tap'), setFitting(e.line))} title={e.name}>
                      {e.thumb(character, look)}
                      <span className="item-name">{e.name}</span>
                      <span className="price">{own ? 'Tuyo' : <Coins value={priceOf(e.line)} />}</span>
                      {cart && <span className="badge-on"><Icon name="cart" size={12} /></span>}
                    </button>
                  );
                })}
              </div>
            </section>
            <aside className="fitting glass" aria-label="Probador">
              <h2 className="catalog-title">Probador</h2>
              <div className="fitting-doll">
                <Doll character={character} look={preview} view={faceView ? 'face' : 'full'} />
              </div>
              {fittingEntry && fitting ? (
                <div className="fitting-info">
                  <b>{fittingEntry.name}</b>
                  <Coins value={priceOf(fitting)} />
                  {isOwned(state, fitting) ? (
                    <span className="chip">Ya está en tu inventario</span>
                  ) : inCart(fitting) ? (
                    <button className="btn ghost" onClick={() => dispatch({ type: 'removeFromCart', line: fitting })}>
                      <Icon name="check" size={18} /> En el carrito
                    </button>
                  ) : (
                    <button className="btn primary" onClick={() => add(fitting)}>
                      <Icon name="cart" size={18} /> Añadir al carrito
                    </button>
                  )}
                </div>
              ) : (
                <p className="muted">Toca un producto para probárselo a {character.name}.</p>
              )}
            </aside>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="drawer glass" onClick={(e) => e.stopPropagation()} aria-label="Carrito">
            <div className="modal-head">
              <h2>Carrito</h2>
              <button className="icon-btn small" aria-label="Cerrar carrito" onClick={() => setCartOpen(false)}>
                <Icon name="close" size={18} />
              </button>
            </div>
            {state.cart.length === 0 ? (
              <p className="muted">Tu carrito está vacío.</p>
            ) : (
              <ul className="cart-list">
                {state.cart.map((l) => {
                  const e = ALL_ENTRIES[`${l.kind}:${l.id}`];
                  return (
                    <li key={l.kind + l.id}>
                      <span className="cart-thumb">{e?.thumb(character, look)}</span>
                      <span className="cart-name">{e?.name}</span>
                      <Coins value={priceOf(l)} />
                      <button className="icon-btn small" aria-label={`Quitar ${e?.name}`} onClick={() => dispatch({ type: 'removeFromCart', line: l })}>
                        <Icon name="trash" size={16} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
            <div className="cart-total">
              <span>Total</span> <Coins value={total} />
            </div>
            <div className="cart-total muted">
              <span>Saldo</span> <Coins value="inf" />
            </div>
            <button className="btn primary wide" disabled={!state.cart.length} onClick={() => setConfirm(true)}>
              Comprar
            </button>
            {state.cart.length > 0 && (
              <button className="btn ghost wide" onClick={() => dispatch({ type: 'clearCart' })}>
                Vaciar carrito
              </button>
            )}
          </aside>
        </div>
      )}

      {confirm && (
        <Modal
          title="Confirmar compra"
          onClose={() => setConfirm(false)}
          actions={
            <>
              <button className="btn ghost" onClick={() => setConfirm(false)}>
                Cancelar
              </button>
              <button
                className="btn primary"
                onClick={() => {
                  const n = state.cart.length;
                  dispatch({ type: 'checkout' });
                  sfx.play('buy');
                  setConfirm(false);
                  setCartOpen(false);
                  setDone(n);
                }}
              >
                Confirmar
              </button>
            </>
          }
        >
          <p>
            Vas a comprar <b>{state.cart.length}</b> producto{state.cart.length === 1 ? '' : 's'} por <Coins value={total} />.
          </p>
          <p className="muted">Dinero virtual ilimitado: no se usa dinero real.</p>
        </Modal>
      )}

      {done !== null && (
        <Modal
          title="¡Compra lista!"
          onClose={() => setDone(null)}
          actions={
            <>
              <button className="btn ghost" onClick={() => setDone(null)}>
                Seguir comprando
              </button>
              <button className="btn primary" onClick={() => go(store === 'beauty' ? 'makeup' : 'wardrobe')}>
                {store === 'beauty' ? 'Ir a maquillaje' : 'Ir al vestidor'}
              </button>
            </>
          }
        >
          <div className="success-burst" aria-hidden="true">
            <Icon name="bag" size={54} />
          </div>
          <p>
            {done} producto{done === 1 ? '' : 's'} ya {done === 1 ? 'está' : 'están'} en tu inventario y {done === 1 ? 'se puede' : 'se pueden'} usar ahora mismo.
          </p>
        </Modal>
      )}
    </div>
  );
}
