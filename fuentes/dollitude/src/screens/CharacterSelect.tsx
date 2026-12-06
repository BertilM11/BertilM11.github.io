import { useNav } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { ScreenHeader, useToast } from '../components/ui';
import { CHARACTERS } from '../data/characters';
import { Doll } from '../engine/Doll';
import { Scene } from '../components/Scene';
import { useGame } from '../state/store';

export function CharacterSelect() {
  const { go } = useNav();
  const { state, dispatch } = useGame();
  const toast = useToast();
  return (
    <div className="game-screen">
      <Scene name="home" dim={0.55} />
      <ScreenHeader title="Personajes" icon="user" onBack={() => go('home')} />
      <div className="char-grid snap-row">
        {CHARACTERS.map((c) => {
          const active = c.id === state.activeCharacter;
          return (
            <article key={c.id} className={`char-card glass ${active ? 'active' : ''}`}>
              <div className="char-doll">
                <Doll character={c} look={state.looks[c.id]} title={c.name} animated={active} />
              </div>
              <div className="char-info">
                <h2>{c.name}</h2>
                <span className="chip">{c.style}</span>
                <p className="tagline">«{c.tagline}»</p>
                <p>{c.personality}</p>
                <button
                  className={active ? 'btn ghost' : 'btn primary'}
                  onClick={() => {
                    dispatch({ type: 'selectCharacter', id: c.id });
                    sfx.play('sparkle');
                    toast(`${c.name} está lista`);
                  }}
                  aria-pressed={active}
                >
                  {active ? (
                    <>
                      <Icon name="check" size={18} /> Seleccionada
                    </>
                  ) : (
                    'Elegir'
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
