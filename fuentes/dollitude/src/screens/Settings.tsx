import { useState } from 'react';
import { useNav } from '../App';
import { sfx } from '../audio/sfx';
import { Icon } from '../components/Icon';
import { Modal, ScreenHeader, Slider, useToast } from '../components/ui';
import { ALL_PRODUCTS_COUNT } from '../state/game';
import { useGame } from '../state/store';
import { Scene } from '../components/Scene';
import { original } from '../engine/premium';
import { inventoryStatus } from '../engine/inventory';

function Toggle({ label, checked, onChange, desc }: { label: string; checked: boolean; onChange: (v: boolean) => void; desc?: string }) {
  return (
    <label className="toggle-row">
      <span>
        <b>{label}</b>
        {desc && <small>{desc}</small>}
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <i className="switch" aria-hidden="true" />
    </label>
  );
}

export function SettingsScreen() {
  const { go } = useNav();
  const { state, dispatch, saveStatus } = useGame();
  const toast = useToast();
  const [confirmReset, setConfirmReset] = useState(false);
  const s = state.settings;
  const set = (v: Partial<typeof s>) => dispatch({ type: 'updateSettings', settings: v });
  const owned = state.owned;

  return (
    <div className="game-screen settings">
      <Scene name="home" dim={0.7} />
      <ScreenHeader title="Configuración" icon="gear" onBack={() => go('home')} />
      <div className="settings-grid scroll-area">
        <section className="glass card">
          <h2>Sonido y efectos</h2>
          <Toggle label="Sonidos de interacción" checked={s.sound} onChange={(v) => (set({ sound: v }), v && sfx.play('sparkle'))} />
          <Slider label="Volumen" value={s.volume} disabled={!s.sound} onChange={(v) => set({ volume: v })} />
          <Toggle label="Destellos de fondo" checked={s.sparkles} onChange={(v) => set({ sparkles: v })} />
          <Toggle label="Reducir animaciones" desc="Transiciones más simples" checked={s.reducedMotion} onChange={(v) => set({ reducedMotion: v })} />
        </section>
        <section className="glass card">
          <h2>Tu partida</h2>
          <ul className="stats">
            <li>
              <b>{owned.items.length}</b> / {ALL_PRODUCTS_COUNT.clothing} prendas y accesorios
            </li>
            <li>
              <b>{owned.makeup.length}</b> / {ALL_PRODUCTS_COUNT.makeup} productos de maquillaje
            </li>
            <li>
              <b>{owned.hairStyles.length}</b> / {ALL_PRODUCTS_COUNT.hairStyles} peinados · <b>{owned.hairColors.length}</b> / {ALL_PRODUCTS_COUNT.hairColors} colores
            </li>
            <li>
              <b>{state.favorites.length}</b> looks favoritos · <b>{state.stats.purchases}</b> compras
            </li>
          </ul>
          <p className="muted">
            Guardado automático en este dispositivo (IndexedDB):{' '}
            {saveStatus === 'saving' ? 'guardando…' : saveStatus === 'error' ? 'no se pudo guardar' : 'al día'}.
          </p>
          <button className="btn danger" onClick={() => setConfirmReset(true)}>
            <Icon name="trash" size={18} /> Borrar progreso
          </button>
        </section>
        <AssetStatus />
        <section className="glass card">
          <h2>Instalar la app</h2>
          <p>
            <b>iPhone/iPad:</b> en Safari toca Compartir → «Agregar a pantalla de inicio».
          </p>
          <p>
            <b>Android:</b> en Chrome, menú ⋮ → «Instalar aplicación».
          </p>
          <p>
            <b>Computadora:</b> en Chrome o Edge, el icono de instalar en la barra de direcciones.
          </p>
          <p className="muted">Después de la primera carga funciona sin conexión. Sin cuentas, anuncios ni compras reales.</p>
          <p className="muted">DANITUDE — Fashion Studio v{__APP_VERSION__} · uso personal · personajes y gráficos originales.</p>
        </section>
      </div>
      {confirmReset && (
        <Modal
          title="¿Borrar todo el progreso?"
          onClose={() => setConfirmReset(false)}
          actions={
            <>
              <button className="btn ghost" onClick={() => setConfirmReset(false)}>
                Cancelar
              </button>
              <button
                className="btn danger"
                onClick={() => {
                  dispatch({ type: 'resetAll' });
                  setConfirmReset(false);
                  toast('Partida reiniciada');
                }}
              >
                Borrar
              </button>
            </>
          }
        >
          <p>Se perderán las compras, los looks favoritos y los cambios de las cuatro muñecas. No se puede deshacer.</p>
        </Modal>
      )}
    </div>
  );
}

function AssetStatus() {
  const st = inventoryStatus(original);
  const pct = st.required ? Math.round((st.present / st.required) * 100) : 0;
  return (
    <section className="glass card" aria-label="Recursos gráficos">
      <h2>Recursos gráficos</h2>
      <p>
        Arte premium cargado: <b>{st.present}</b> de <b>{st.required}</b> recursos obligatorios ({pct}%).
      </p>
      <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
        <i style={{ width: `${pct}%` }} />
      </div>
      <ul className="stats">
        {st.groups.map((g) => (
          <li key={g.group}>
            {g.group}: <b>{g.present}</b> / {g.required}
          </li>
        ))}
      </ul>
      <p className="muted">
        Lo que falta se dibuja con el arte vectorial provisional. Cada archivo nuevo en <code>assets-premium/</code> se activa solo al compilar (ver ASSETS_REQUIRED.md).
      </p>
    </section>
  );
}
