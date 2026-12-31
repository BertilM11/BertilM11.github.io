/** Regresión 1.0.2: recuperación automática de arranques fallidos sin tocar datos ajenos. */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BOOT_KEY, BOOT_OK_MS, BOOT_WINDOW_MS, MAX_FAILED_BOOTS, RECOVERY_COOLDOWN_MS, bootGuard, isOwnCache, markBootOk, networkReachable, nextBoot, recover } from '../src/pwa';

const SCOPE = 'https://bertilm11.github.io/dollitude/';

describe('recuperación de arranque', () => {
  it('cuenta los arranques y solo recupera tras varios fallidos seguidos', () => {
    let rec = null as { n: number; t: number } | null;
    const now = 1_000_000;
    for (let i = 1; i <= MAX_FAILED_BOOTS; i++) {
      const r = nextBoot(rec, now + i);
      expect(r.recover).toBe(false);
      rec = r.record;
    }
    expect(nextBoot(rec, now + 10).recover).toBe(true);
    expect(nextBoot(rec, now + 10).record.n).toBe(0); // tras recuperar, vuelve a empezar
  });

  it('un arranque viejo (otro día) no cuenta', () => {
    const r = nextBoot({ n: 5, t: 0 }, BOOT_WINDOW_MS + 1);
    expect(r).toEqual({ recover: false, record: { n: 1, t: BOOT_WINDOW_MS + 1 } });
  });

  it('solo considera propias las cachés de DOLLITUDE', () => {
    expect(isOwnCache(`workbox-precache-v2-${SCOPE}`, SCOPE)).toBe(true);
    expect(isOwnCache('dollitude-paginas', SCOPE)).toBe(true);
    expect(isOwnCache('casino-del-caos-v8', SCOPE)).toBe(false);
    expect(isOwnCache('workbox-precache-v2-https://bertilm11.github.io/casino-del-caos/', SCOPE)).toBe(false);
  });
});

describe('sin ciclos ni borrados sin conexión', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('tras una recuperación reciente no vuelve a recuperar (sin ciclo de recargas)', () => {
    const now = 10 * RECOVERY_COOLDOWN_MS;
    const stuck = { n: MAX_FAILED_BOOTS, t: now - 1000 };
    expect(nextBoot(stuck, now, now - 60_000).recover).toBe(false); // hace 1 min
    expect(nextBoot(stuck, now, now - RECOVERY_COOLDOWN_MS).recover).toBe(true); // hace 30 min
  });

  it('sin conexión no hay red y la recuperación no borra nada', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const del = vi.fn();
    const unregister = vi.fn();
    vi.stubGlobal('caches', { keys: async () => [`workbox-precache-v2-${SCOPE}`, 'dollitude-paginas'], delete: del });
    Object.defineProperty(navigator, 'serviceWorker', { configurable: true, value: { getRegistrations: async () => [{ scope: SCOPE, unregister }] } });
    const replace = vi.fn();
    expect(await networkReachable(SCOPE)).toBe(false);
    expect(await recover(SCOPE, replace)).toBe(false);
    expect(del).not.toHaveBeenCalled();
    expect(unregister).not.toHaveBeenCalled();
    expect(replace).not.toHaveBeenCalled();
  });

  it('con la red caída (fetch falla) tampoco borra nada', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    const del = vi.fn();
    vi.stubGlobal('caches', { keys: async () => ['dollitude-paginas'], delete: del });
    expect(await recover(SCOPE, vi.fn())).toBe(false);
    expect(del).not.toHaveBeenCalled();
  });

  it('con red, borra solo las cachés y el service worker de DOLLITUDE', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('ok', { status: 200 })));
    const deleted: string[] = [];
    vi.stubGlobal('caches', { keys: async () => [`workbox-precache-v2-${SCOPE}`, 'dollitude-paginas', 'casino-del-caos-v8', 'workbox-precache-v2-https://bertilm11.github.io/casino-del-caos/'], delete: async (n: string) => deleted.push(n) });
    const own = vi.fn();
    const other = vi.fn();
    Object.defineProperty(navigator, 'serviceWorker', { configurable: true, value: { getRegistrations: async () => [{ scope: SCOPE, unregister: own }, { scope: 'https://bertilm11.github.io/casino-del-caos/', unregister: other }] } });
    const replace = vi.fn();
    expect(await recover(SCOPE, replace)).toBe(true);
    expect(deleted.sort()).toEqual(['dollitude-paginas', `workbox-precache-v2-${SCOPE}`].sort());
    expect(own).toHaveBeenCalled();
    expect(other).not.toHaveBeenCalled();
    expect(replace).toHaveBeenCalled();
  });
});


describe('salir de la app no es un arranque fallido (1.1.1)', () => {
  afterEach(() => {
    localStorage.clear();
    vi.useRealTimers();
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
  });
  const boot = () => {
    const start = vi.fn();
    bootGuard(SCOPE, start);
    return start;
  };
  const hide = () => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
  };

  it('abrir y salir muchas veces en pocos segundos nunca activa la recuperación', () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    for (let i = 0; i < 6; i++) {
      const start = boot();
      expect(start).toHaveBeenCalled(); // arranca normal, sin recuperar
      markBootOk();
      if (i % 2) hide();
      else window.dispatchEvent(new Event('pagehide'));
      expect(localStorage.getItem(BOOT_KEY)).toBeNull();
    }
    expect(fetchSpy).not.toHaveBeenCalled(); // nunca sondeó la red para recuperar
    vi.unstubAllGlobals();
  });

  it('un cierre real (sin pagehide) sigue contando y a los 8 s el arranque queda bueno', () => {
    vi.useFakeTimers();
    boot();
    markBootOk();
    expect(JSON.parse(localStorage.getItem(BOOT_KEY)!).n).toBe(1);
    vi.advanceTimersByTime(BOOT_OK_MS);
    expect(localStorage.getItem(BOOT_KEY)).toBeNull();
  });
});
