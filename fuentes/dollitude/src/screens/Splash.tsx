import { useEffect, useState } from 'react';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { CHARACTERS } from '../data/characters';
import { Doll } from '../engine/Doll';
import { K } from '../engine/assets';
import { premium } from '../engine/premium';
import { Scene } from '../components/Scene';

/** Tiempo máximo de espera de las muñecas de la portada antes de mostrarlas igualmente. */
export const SPLASH_DECODE_TIMEOUT_MS = 4000;

/** Carga y decodifica una imagen; si falla, reintenta una vez sin la caché HTTP. */
async function decodeImage(src: string): Promise<void> {
  const load = (url: string) => {
    const img = new Image();
    img.src = url;
    return img.decode ? img.decode() : new Promise<void>((res, rej) => ((img.onload = () => res()), (img.onerror = rej)));
  };
  try {
    await load(src);
  } catch {
    await load(src + (src.includes('?') ? '&' : '?') + 'r=' + Date.now()).catch(() => {});
  }
}

/**
 * 1.1.1: en iPhone las muñecas de la portada a veces no aparecían (todas, algunas o
 * ninguna). Ahora se decodifican las cuatro antes de mostrarlas, y aparecen juntas.
 */
function useSplashImages(srcs: string[]): boolean {
  const [shown, setShown] = useState(srcs.length === 0);
  const key = srcs.join('|');
  useEffect(() => {
    if (!key) return;
    let alive = true;
    const done = () => alive && setShown(true);
    const timer = setTimeout(done, SPLASH_DECODE_TIMEOUT_MS);
    Promise.all(key.split('|').map(decodeImage)).then(done);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [key]);
  return shown;
}

/** Portada: además desbloquea el audio en iOS con el primer toque. */
export function Splash({ ready, onStart }: { ready: boolean; onStart: () => void }) {
  const srcs = CHARACTERS.map((c) => premium.get(K.splash(c.id))?.src).filter((s): s is string => !!s);
  const shown = useSplashImages(srcs);
  return (
    <div className="splash">
      <Scene name="home" dim={0.45} />
      <div className="splash-neon" aria-hidden="true" />
      <Logo size="lg" />
      <div className="splash-dolls" data-shown={shown}>
        {CHARACTERS.map((c, i) => (
          <div key={c.id} className="splash-doll" style={{ animationDelay: `${i * 0.12}s` }} hidden={!shown}>
            {premium.get(K.splash(c.id)) ? (
              /* imagen prerenderizada del look inicial (scripts/render-splash.mjs): una sola
                 imagen ligera por muñeca en lugar de ~19 capas de 1600 × 4000.
                 1.1.1: el balanceo mueve la caja y la sombra va en la imagen, para que
                 Safari no tenga que volver a dibujar el filtro en cada fotograma. */
              <div className="doll splash-static splash-sway" role="img" aria-label={c.name}>
                <img className="splash-img" src={premium.get(K.splash(c.id))!.src} alt="" draggable={false} />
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
