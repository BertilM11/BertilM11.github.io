import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { CHARACTERS } from '../data/characters';
import { Doll } from '../engine/Doll';
import { K } from '../engine/assets';
import { premium } from '../engine/premium';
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
            {premium.get(K.splash(c.id)) ? (
              /* imagen prerenderizada del look inicial (scripts/render-splash.mjs): una sola
                 imagen ligera por muñeca en lugar de ~19 capas de 1600 × 4000 */
              <div className="doll doll-animated splash-static" role="img" aria-label={c.name}>
                <img className="doll-body splash-img" src={premium.get(K.splash(c.id))!.src} alt="" draggable={false} decoding="async" />
              </div>
            ) : (
              <Doll character={c} look={c.defaultLook} view="full" title={c.name} animated />
            )}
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
