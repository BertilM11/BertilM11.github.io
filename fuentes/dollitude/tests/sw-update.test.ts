/** Regresión 1.0.2: recuperación automática de arranques fallidos sin tocar datos ajenos. */
import { describe, expect, it } from 'vitest';
import { BOOT_WINDOW_MS, MAX_FAILED_BOOTS, isOwnCache, nextBoot } from '../src/pwa';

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
