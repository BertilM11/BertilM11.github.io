import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import { get, set } from 'idb-keyval';
import { CHARACTER_BY_ID } from '../data/characters';
import { sfx } from '../audio/sfx';
import { createInitialState, migrate, reducer, type Action, type GameState } from './game';

export const SAVE_KEY = 'dollitude:save';

export async function loadGame(): Promise<GameState> {
  try {
    return migrate(await get(SAVE_KEY));
  } catch {
    return createInitialState();
  }
}

/** Tiempo máximo de espera de IndexedDB antes de abrir la portada (WebKit puede tardar o
 *  quedarse sin responder tras un cierre de la pestaña). */
export const LOAD_TIMEOUT_MS = 6000;

/**
 * Carga con tiempo de espera. Si IndexedDB no responde a tiempo, el juego arranca con el
 * estado inicial pero SIN guardar (`loaded: false`), para no sobrescribir la partida
 * guardada; `late` entrega la partida real si IndexedDB responde más tarde.
 */
export function loadGameWithTimeout(ms = LOAD_TIMEOUT_MS): { first: Promise<{ state: GameState; loaded: boolean }>; late: Promise<GameState | null> } {
  let raw: Promise<GameState | null>;
  try {
    raw = get(SAVE_KEY).then(
      (v) => migrate(v),
      () => null,
    );
  } catch {
    raw = Promise.resolve(null);
  }
  const timeout = new Promise<null>((r) => setTimeout(() => r(null), ms));
  const first = Promise.race([raw.then((s) => (s ? { state: s, loaded: true } : { state: createInitialState(), loaded: false })), timeout.then(() => ({ state: createInitialState(), loaded: false }))]);
  return { first, late: raw };
}

export async function saveGame(state: GameState): Promise<void> {
  // el historial de deshacer es de la sesión; no se guarda
  await set(SAVE_KEY, { ...state, makeupHistory: {} });
}

interface Ctx {
  state: GameState;
  dispatch: (a: Action) => void;
  ready: boolean;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
}

const GameContext = createContext<Ctx | null>(null);

export function GameProvider({ children, initial }: { children: ReactNode; initial?: GameState }) {
  const [state, dispatch] = useReducer(reducer, initial ?? createInitialState());
  const [ready, setReady] = useState(!!initial);
  const [saveStatus, setSaveStatus] = useState<Ctx['saveStatus']>('idle');
  const first = useRef(true);

  // false mientras no se haya leído la partida guardada: así nunca se sobrescribe
  const canSave = useRef(!!initial);

  useEffect(() => {
    if (initial) return;
    let alive = true;
    const { first, late } = loadGameWithTimeout();
    first.then(({ state: s, loaded }) => {
      if (!alive) return;
      dispatch({ type: 'hydrate', state: s });
      canSave.current = loaded;
      setReady(true);
      if (!loaded) {
        setSaveStatus('error');
        // IndexedDB respondió tarde: se recupera la partida real y se vuelve a guardar
        late.then((real) => {
          if (!alive || !real) return;
          dispatch({ type: 'hydrate', state: real });
          canSave.current = true;
          setSaveStatus('idle');
        });
      }
    });
    return () => {
      alive = false;
    };
  }, [initial]);

  // guardado automático (con retardo para no escribir en cada toque)
  useEffect(() => {
    if (!ready || !canSave.current) return;
    if (first.current) {
      first.current = false;
      return;
    }
    setSaveStatus('saving');
    const t = setTimeout(() => {
      saveGame(state)
        .then(() => setSaveStatus('saved'))
        .catch(() => setSaveStatus('error'));
    }, 350);
    return () => clearTimeout(t);
  }, [state, ready]);

  useEffect(() => {
    sfx.configure(state.settings.sound, state.settings.volume);
    document.documentElement.dataset.motion = state.settings.reducedMotion ? 'reduced' : 'full';
  }, [state.settings]);

  const value = useMemo(() => ({ state, dispatch, ready, saveStatus }), [state, ready, saveStatus]);
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame fuera de GameProvider');
  return ctx;
}

export function useActive() {
  const { state } = useGame();
  const character = CHARACTER_BY_ID[state.activeCharacter];
  return { character, look: state.looks[character.id] };
}
