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

  useEffect(() => {
    if (initial) return;
    let alive = true;
    loadGame().then((s) => {
      if (!alive) return;
      dispatch({ type: 'hydrate', state: s });
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, [initial]);

  // guardado automático (con retardo para no escribir en cada toque)
  useEffect(() => {
    if (!ready) return;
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
