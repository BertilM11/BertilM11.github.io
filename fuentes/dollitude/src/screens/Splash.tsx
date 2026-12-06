import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { CHARACTERS } from '../data/characters';
import { Doll } from '../engine/Doll';
import { Scene } from '../components/Scene';

/** Portada: además desbloquea el audio en iOS con el primer toque. */
export function Splash({ ready, onStart }: { ready: boolean; onStart: () => void }) {
  return (
    <div className="splash">
      <Scene name="home" dim={0.45} />
      <div className="splash-neon" aria-hidden="true" />
      <Logo size="lg" />
      <div className="splash-dolls">
        {CHARACTERS.map((c, i) => (
          <div key={c.id} className="splash-doll" style={{ animationDelay: `${i * 0.12}s` }}>
            <Doll character={c} look={c.defaultLook} view="full" title={c.name} animated />
          </div>
        ))}
      </div>
      <button
        className="btn-play"
        disabled={!ready}
        onClick={() => {
          sfx.play('sparkle');
          onStart();
        }}
      >
        {ready ? (
          <>
            JUGAR <Icon name="play" size={20} />
          </>
        ) : (
          'Cargando…'
        )}
      </button>
    </div>
  );
}
