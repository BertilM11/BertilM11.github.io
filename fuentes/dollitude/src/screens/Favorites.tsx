import { useState } from 'react';
import { useNav } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { Modal, ScreenHeader, useToast } from '../components/ui';
import { CHARACTER_BY_ID } from '../data/characters';
import { Doll } from '../engine/Doll';
import { Scene } from '../components/Scene';
import { useGame } from '../state/store';

export function Favorites() {
  const { go } = useNav();
  const { state, dispatch } = useGame();
  const toast = useToast();
  const [renaming, setRenaming] = useState<{ id: string; name: string } | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  return (
    <div className="game-screen">
      <Scene name="wardrobe" dim={0.6} />
      <ScreenHeader title="Conjuntos favoritos" icon="heart" onBack={() => go('home')} />
      {state.favorites.length === 0 ? (
        <div className="empty glass">
          <Icon name="heart" size={48} />
          <p>Aún no tienes looks guardados.</p>
          <button className="btn primary" onClick={() => go('wardrobe')}>
            Crear un look en el vestidor
          </button>
        </div>
      ) : (
        <div className="fav-grid snap-row">
          {state.favorites.map((f) => {
            const c = CHARACTER_BY_ID[f.characterId];
            return (
              <article key={f.id} className="fav-card glass">
                <div className="fav-doll">
                  <Doll character={c} look={f.look} title={f.name} />
                </div>
                <h3>{f.name}</h3>
                <span className="muted">
                  {c.name} · {new Date(f.createdAt).toLocaleDateString('es')}
                </span>
                <div className="fav-actions">
                  <button
                    className="btn primary"
                    onClick={() => {
                      dispatch({ type: 'applyFavorite', id: f.id });
                      sfx.play('sparkle');
                      toast(`Look aplicado a ${c.name}`);
                      go('wardrobe');
                    }}
                  >
                    Usar
                  </button>
                  <button className="icon-btn small" aria-label={`Renombrar ${f.name}`} onClick={() => setRenaming({ id: f.id, name: f.name })}>
                    <Icon name="edit" size={16} />
                  </button>
                  <button className="icon-btn small" aria-label={`Eliminar ${f.name}`} onClick={() => setDeleting(f.id)}>
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
      {renaming && (
        <Modal
          title="Renombrar look"
          onClose={() => setRenaming(null)}
          actions={
            <button className="btn primary" onClick={() => (dispatch({ type: 'renameFavorite', id: renaming.id, name: renaming.name }), setRenaming(null))}>
              Guardar
            </button>
          }
        >
          <label className="field">
            Nombre
            <input value={renaming.name} maxLength={40} autoFocus onChange={(e) => setRenaming({ ...renaming, name: e.target.value })} />
          </label>
        </Modal>
      )}
      {deleting && (
        <Modal
          title="¿Eliminar este look?"
          onClose={() => setDeleting(null)}
          actions={
            <>
              <button className="btn ghost" onClick={() => setDeleting(null)}>
                Cancelar
              </button>
              <button className="btn danger" onClick={() => (dispatch({ type: 'deleteFavorite', id: deleting }), setDeleting(null), sfx.play('unequip'))}>
                Eliminar
              </button>
            </>
          }
        >
          <p>Las prendas siguen en tu inventario; solo se borra el conjunto guardado.</p>
        </Modal>
      )}
    </div>
  );
}
