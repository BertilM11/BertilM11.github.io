import { useCallback, useMemo, useRef, useState } from 'react';
import { useNav } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { Scene } from '../components/Scene';
import { Sheet, Stage } from '../components/Stage';
import { HairThumb, ItemThumb } from '../components/Thumbs';
import { Modal, ScreenHeader, useToast } from '../components/ui';
import { useDollFit, useHairTop } from '../components/useDollFit';
import { useDragDrop } from '../components/useDragDrop';
import { HAIR_COLORS, HAIR_STYLES } from '../data/beauty';
import { CATALOG, ITEM_BY_ID, WARDROBE_TABS } from '../data/catalog';
import type { Slot } from '../data/types';
import { Doll } from '../engine/Doll';
import { useActive, useGame } from '../state/store';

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
      const wasOn = look.outfit[ITEM_BY_ID[id].slot] === id;
      dispatch({ type: 'equip', itemId: id });
      sfx.play(wasOn ? 'unequip' : 'equip');
    },
    [dispatch, look.outfit],
  );
  const dropEquip = useCallback(
    (id: string) => {
      if (look.outfit[ITEM_BY_ID[id].slot] !== id) {
        dispatch({ type: 'equip', itemId: id });
        sfx.play('equip');
      }
    },
    [dispatch, look.outfit],
  );
  const bind = useDragDrop(dropEquip, equip);
  const equipped = (Object.entries(look.outfit) as Array<[Slot, string]>).filter(([, v]) => v);
  const stageRef = useRef<HTMLElement>(null);
  const hairTop = useHairTop(look.hair.style, character.id);
  const dollFit = useDollFit(stageRef, hairTop, equipped.map(([s]) => s).join(','));
  const storeFor = tabDef?.slots[0] === 'shoes' ? 'shoes' : ['bag', 'earrings', 'glasses'].includes(tabDef?.slots[0] ?? '') ? 'accessories' : 'fashion';

  return (
    <div className="game-screen wardrobe">
      <Scene name="wardrobe" />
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
      <div className="game-body">
        <Stage ref={stageRef} style={dollFit} dropzone sparkleKey={JSON.stringify(look.outfit) + look.hair.style + look.hair.color} label={`${character.name} — suelta aquí una prenda`}>
          <Doll character={character} look={look} className="stage-doll" animated />
          <div className="stage-actions">
            <button className="pill-btn" aria-label="Quitar todo" onClick={() => (dispatch({ type: 'clearOutfit' }), sfx.play('unequip'))}>
              <Icon name="trash" size={16} /> <span className="lbl">Quitar todo</span>
            </button>
            <button className="pill-btn" aria-label="Restablecer" onClick={() => (dispatch({ type: 'resetOutfit' }), sfx.play('sparkle'), toast('Conjunto restablecido'))}>
              <Icon name="reset" size={16} /> <span className="lbl">Restablecer</span>
            </button>
          </div>
          {equipped.length > 0 && (
            <div className="worn" aria-label="Prendas puestas">
              {equipped.map(([slot, id]) => (
                <button key={slot} className="worn-chip" aria-label={`Quitar ${ITEM_BY_ID[id]?.name}`} title={`Quitar ${ITEM_BY_ID[id]?.name}`} onClick={() => (dispatch({ type: 'unequip', slot }), sfx.play('unequip'))}>
                  <ItemThumb item={ITEM_BY_ID[id]} />
                </button>
              ))}
            </div>
          )}
        </Stage>

        <Sheet title={tab === 'hair' ? 'Peinados y color' : (tabDef?.label ?? '')}>
          <nav className="cats" aria-label="Categorías">
            {WARDROBE_TABS.map((t) => (
              <button key={t.id} className={`cat ${tab === t.id ? 'on' : ''}`} onClick={() => (sfx.play('tap'), setTab(t.id))} aria-label={t.label} aria-pressed={tab === t.id} title={t.label}>
                <Icon name={t.icon} size={22} strokeWidth={1.6} />
              </button>
            ))}
            <button className={`cat ${tab === 'hair' ? 'on' : ''}`} onClick={() => (sfx.play('tap'), setTab('hair'))} aria-label="Peinados" aria-pressed={tab === 'hair'} title="Peinados">
              <Icon name="hair" size={22} strokeWidth={1.6} />
            </button>
          </nav>
          {tab !== 'hair' ? (
            <div className="carousel">
              {items.map((it) => {
                const on = look.outfit[it.slot] === it.id;
                return (
                  <button key={it.id} className={`item-card ${on ? 'on' : ''}`} aria-pressed={on} aria-label={it.name} title={it.name} {...bind(it.id)}>
                    <ItemThumb item={it} />
                    <span className="item-name">{it.name}</span>
                    {on && (
                      <span className="badge-on">
                        <Icon name="check" size={12} />
                      </span>
                    )}
                  </button>
                );
              })}
              <button className="item-card more" onClick={() => go('shop', { store: storeFor })}>
                <Icon name="plus" size={28} />
                <span className="item-name">Más en la tienda</span>
              </button>
            </div>
          ) : (
            <>
              <div className="swatches" role="group" aria-label="Color de cabello">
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
              <div className="carousel">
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
                  <Icon name="plus" size={28} />
                  <span className="item-name">Más peinados</span>
                </button>
              </div>
            </>
          )}
          <p className="hint">Toca para poner o quitar · arrastra hasta la muñeca</p>
        </Sheet>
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
