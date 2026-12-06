import { useCallback, useMemo, useState } from 'react';
import { useNav } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { HairThumb, ItemThumb } from '../components/Thumbs';
import { Modal, ScreenHeader, useToast } from '../components/ui';
import { useDragDrop } from '../components/useDragDrop';
import { HAIR_COLORS, HAIR_STYLES } from '../data/beauty';
import { CATALOG, ITEM_BY_ID, WARDROBE_TABS } from '../data/catalog';
import type { Slot } from '../data/types';
import { Doll } from '../engine/Doll';
import { useActive, useGame } from '../state/store';

const SLOT_LABEL: Record<Slot, string> = {
  top: 'Blusa',
  bottom: 'Pantalón/Falda',
  dress: 'Vestido',
  jacket: 'Chaqueta',
  shoes: 'Zapatos',
  bag: 'Bolso',
  glasses: 'Lentes',
  earrings: 'Aretes',
  necklace: 'Collar',
  bracelet: 'Pulsera',
  hairAccessory: 'Pelo',
  belt: 'Cinturón',
};

export function Wardrobe() {
  const { go } = useNav();
  const { state, dispatch } = useGame();
  const { character, look } = useActive();
  const toast = useToast();
  const [tab, setTab] = useState('tops');
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('');

  const tabDef = WARDROBE_TABS.find((t) => t.id === tab);
  const items = useMemo(
    () => (tabDef ? CATALOG.filter((i) => tabDef.slots.includes(i.slot) && state.owned.items.includes(i.id)) : []),
    [tabDef, state.owned.items],
  );

  const equip = useCallback(
    (id: string) => {
      const it = ITEM_BY_ID[id];
      const wasOn = look.outfit[it.slot] === id;
      dispatch({ type: 'equip', itemId: id });
      sfx.play(wasOn ? 'unequip' : 'equip');
    },
    [dispatch, look.outfit],
  );
  const dropEquip = useCallback(
    (id: string) => {
      const it = ITEM_BY_ID[id];
      if (look.outfit[it.slot] !== id) {
        dispatch({ type: 'equip', itemId: id });
        sfx.play('equip');
      }
    },
    [dispatch, look.outfit],
  );
  const bind = useDragDrop(dropEquip, equip);

  const equipped = (Object.entries(look.outfit) as Array<[Slot, string]>).filter(([, v]) => v);

  return (
    <div className="page wardrobe">
      <ScreenHeader
        title="Vestidor"
        icon="hanger"
        onBack={() => go('home')}
        right={
          <button className="icon-btn" aria-label="Guardar look favorito" onClick={() => setSaving(true)}>
            <Icon name="heart" />
          </button>
        }
      />
      <div className="studio">
        <nav className="rail" aria-label="Categorías">
          {WARDROBE_TABS.map((t) => (
            <button key={t.id} className={`rail-btn ${tab === t.id ? 'on' : ''}`} onClick={() => (sfx.play('tap'), setTab(t.id))} aria-label={t.label} title={t.label}>
              <Icon name={t.icon} size={26} strokeWidth={1.5} />
            </button>
          ))}
          <button className={`rail-btn ${tab === 'hair' ? 'on' : ''}`} onClick={() => (sfx.play('tap'), setTab('hair'))} aria-label="Peinados" title="Peinados">
            <Icon name="hair" size={26} strokeWidth={1.5} />
          </button>
        </nav>

        <section className="stage glass" data-dropzone="doll" aria-label={`${character.name} — suelta aquí una prenda`}>
          <div className="stage-glow" />
          <Doll character={character} look={look} className="stage-doll" />
          <div className="stage-actions">
            <button className="pill-btn" onClick={() => (dispatch({ type: 'clearOutfit' }), sfx.play('unequip'))}>
              <Icon name="trash" size={16} /> Quitar todo
            </button>
            <button className="pill-btn" onClick={() => (dispatch({ type: 'resetOutfit' }), sfx.play('sparkle'), toast('Conjunto restablecido'))}>
              <Icon name="reset" size={16} /> Restablecer
            </button>
          </div>
        </section>

        <section className="catalog glass">
          <h2 className="catalog-title">{tab === 'hair' ? 'Peinados y color' : tabDef?.label}</h2>
          {tab !== 'hair' ? (
            <>
              <div className="worn">
                {equipped.length === 0 && <span className="muted">Sin prendas puestas</span>}
                {equipped.map(([slot, id]) => (
                  <button key={slot} className="worn-chip" aria-label={`Quitar ${ITEM_BY_ID[id]?.name}`} onClick={() => (dispatch({ type: 'unequip', slot }), sfx.play('unequip'))} title={`Quitar ${ITEM_BY_ID[id]?.name}`}>
                    {SLOT_LABEL[slot]} <Icon name="close" size={12} />
                  </button>
                ))}
              </div>
              <div className="item-grid">
                {items.map((it) => {
                  const on = look.outfit[it.slot] === it.id;
                  return (
                    <button key={it.id} className={`item-card ${on ? 'on' : ''}`} aria-pressed={on} aria-label={it.name} title={it.name} {...bind(it.id)}>
                      <ItemThumb item={it} />
                      <span className="item-name">{it.name}</span>
                      {on && <span className="badge-on"><Icon name="check" size={12} /></span>}
                    </button>
                  );
                })}
                <button className="item-card more" onClick={() => go('shop', { store: tabDef?.slots[0] === 'shoes' ? 'shoes' : ['bag', 'earrings', 'glasses'].includes(tabDef?.slots[0] ?? '') ? 'accessories' : 'fashion' })}>
                  <Icon name="plus" size={30} />
                  <span className="item-name">Más en la tienda</span>
                </button>
              </div>
              <p className="hint">Toca para poner o quitar · arrastra a la muñeca para probar</p>
            </>
          ) : (
            <div className="hair-panel">
              <div className="item-grid">
                {HAIR_STYLES.filter((h) => state.owned.hairStyles.includes(h.id)).map((h) => (
                  <button
                    key={h.id}
                    className={`item-card ${look.hair.style === h.id ? 'on' : ''}`}
                    aria-pressed={look.hair.style === h.id}
                    onClick={() => (dispatch({ type: 'setHairStyle', id: h.id }), sfx.play('equip'))}
                  >
                    <HairThumb character={character} style={h.id} color={look.hair.color} />
                    <span className="item-name">{h.name}</span>
                  </button>
                ))}
                <button className="item-card more" onClick={() => go('shop', { store: 'beauty' })}>
                  <Icon name="plus" size={30} />
                  <span className="item-name">Más peinados</span>
                </button>
              </div>
              <h3>Color</h3>
              <div className="swatches">
                {HAIR_COLORS.filter((c) => state.owned.hairColors.includes(c.id)).map((c) => (
                  <button
                    key={c.id}
                    className={`swatch ${look.hair.color === c.id ? 'on' : ''}`}
                    style={{ background: `linear-gradient(160deg, ${c.shine}, ${c.base} 45%, ${c.shade})` }}
                    onClick={() => (dispatch({ type: 'setHairColor', id: c.id }), sfx.play('tap'))}
                    aria-label={c.name}
                    title={c.name}
                    aria-pressed={look.hair.color === c.id}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {saving && (
        <Modal
          title="Guardar look favorito"
          onClose={() => setSaving(false)}
          actions={
            <button
              className="btn primary"
              onClick={() => {
                dispatch({ type: 'saveFavorite', name: name || `${character.name} look` });
                sfx.play('save');
                toast('Look guardado en Favoritos');
                setSaving(false);
                setName('');
              }}
            >
              <Icon name="heart" size={18} /> Guardar
            </button>
          }
        >
          <label className="field">
            Nombre del look
            <input value={name} maxLength={40} placeholder={`${character.name} look`} onChange={(e) => setName(e.target.value)} autoFocus />
          </label>
          <p className="muted">Se guardan la ropa, el peinado y el maquillaje actuales.</p>
        </Modal>
      )}
    </div>
  );
}
