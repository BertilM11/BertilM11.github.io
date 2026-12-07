import { useNav, type Screen } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { CHARACTERS } from '../data/characters';
import { Doll } from '../engine/Doll';
import { Scene } from '../components/Scene';
import { useActive, useGame } from '../state/store';

const MAIN: Array<{ id: Screen; label: string; icon: string }> = [
  { id: 'wardrobe', label: 'Vestidor', icon: 'hanger' },
  { id: 'makeup', label: 'Maquillaje', icon: 'brush' },
  { id: 'shop', label: 'Compras', icon: 'bag' },
];
const SECONDARY: Array<{ id: Screen; label: string; icon: string }> = [
  { id: 'characters', label: 'Personajes', icon: 'user' },
  { id: 'favorites', label: 'Favoritos', icon: 'heart' },
  { id: 'settings', label: 'Configuración', icon: 'gear' },
];

export function Home() {
  const { go } = useNav();
  const { state, dispatch } = useGame();
  const { character, look } = useActive();
  return (
    <div className="game-screen home-screen">
      <Scene name="home" variant="home-menu" dim={0.5} />
    <div className="home">
      <section className="home-stage">
        <div className="stage-light" aria-hidden="true" />
        <div className="stage-platform" aria-hidden="true" />
        <Doll character={character} look={look} className="home-doll" animated />
        <div className="home-name">
          <b>{character.name}</b>
          <span>{character.style}</span>
        </div>
      </section>

      <section className="home-center">
        <Logo />
        <nav className="home-main">
          {MAIN.map((m) => (
            <button key={m.id} className="big-btn" onClick={() => go(m.id)}>
              <Icon name={m.icon} size={40} strokeWidth={1.5} />
              <span>{m.label}</span>
            </button>
          ))}
        </nav>
        <nav className="home-secondary">
          {SECONDARY.map((m) => (
            <button key={m.id} className="pill-btn" onClick={() => go(m.id)}>
              <Icon name={m.icon} size={18} />
              {m.label}
            </button>
          ))}
        </nav>
        <p className="home-tip">
          {state.favorites.length} looks favoritos · {state.owned.items.length} prendas en tu clóset
        </p>
      </section>

      <section className="home-polaroids" aria-label="Elegir muñeca">
        {CHARACTERS.map((c, i) => (
          <button
            key={c.id}
            className={`polaroid ${c.id === character.id ? 'active' : ''}`}
            style={{ ['--tilt' as string]: `${[-4, 3, -2, 4][i]}deg` }}
            onClick={() => {
              sfx.play('tap');
              dispatch({ type: 'selectCharacter', id: c.id });
            }}
            aria-pressed={c.id === character.id}
          >
            <Doll character={c} look={state.looks[c.id]} view="face" title={c.name} />
            <span>{c.name}</span>
          </button>
        ))}
      </section>
    </div>
    </div>
  );
}
