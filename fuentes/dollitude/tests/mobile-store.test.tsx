/** Regresión 1.0.1: si IndexedDB no responde (WebKit tras un cierre), el juego arranca sin sobrescribir la partida. */
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

let resolveGet: ((v: unknown) => void) | null = null;
const setSpy = vi.fn(() => Promise.resolve());
vi.mock('idb-keyval', () => ({
  get: () => new Promise((r) => (resolveGet = r)),
  set: (...a: unknown[]) => setSpy(...(a as [])),
  clear: () => Promise.resolve(),
}));

const { GameProvider, useGame, loadGameWithTimeout } = await import('../src/state/store');

function Probe() {
  const { ready, state, dispatch } = useGame();
  return (
    <div>
      <span data-testid="ready">{String(ready)}</span>
      <span data-testid="char">{state.activeCharacter}</span>
      <button onClick={() => dispatch({ type: 'selectCharacter', id: 'vera' } as never)}>cambiar</button>
    </div>
  );
}

afterEach(() => {
  vi.useRealTimers();
  setSpy.mockClear();
  resolveGet = null;
});

describe('carga de la partida con IndexedDB lento', () => {
  it('abre la portada tras el tiempo de espera y no guarda hasta leer la partida real', async () => {
    vi.useFakeTimers();
    render(
      <GameProvider>
        <Probe />
      </GameProvider>,
    );
    expect(screen.getByTestId('ready').textContent).toBe('false');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(6100);
    });
    expect(screen.getByTestId('ready').textContent).toBe('true');
    // un cambio durante la espera NO se guarda: no se pisa la partida guardada
    await act(async () => {
      screen.getByText('cambiar').click();
      await vi.advanceTimersByTimeAsync(1000);
    });
    expect(setSpy).not.toHaveBeenCalled();
    // IndexedDB responde tarde con la partida real: se recupera y se vuelve a guardar
    await act(async () => {
      resolveGet!({ version: 1, activeCharacter: 'sofi' });
      await vi.advanceTimersByTimeAsync(50);
    });
    expect(screen.getByTestId('char').textContent).toBe('sofi');
  });

  it('loadGameWithTimeout informa si la partida se leyó', async () => {
    vi.useFakeTimers();
    const { first } = loadGameWithTimeout(100);
    await vi.advanceTimersByTimeAsync(150);
    expect((await first).loaded).toBe(false);
  });
});
