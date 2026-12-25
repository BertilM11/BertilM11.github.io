/**
 * Actualizaciones y recuperación automática (1.0.2).
 *
 * 1. Registro propio del service worker con `updateViaCache: 'none'`: el navegador nunca usa
 *    su caché HTTP (GitHub Pages envía max-age=600) para comprobar si hay versión nueva.
 * 2. Busca actualizaciones al abrir, al volver a la app (por ejemplo, la PWA de iOS que queda
 *    abierta días) y cada hora con la app visible.
 * 3. Cuando una versión nueva toma el control, recarga UNA vez (la partida ya está guardada).
 * 4. Recuperación de arranque: si la app empieza a cargar varias veces seguidas sin llegar a
 *    funcionar (y sin que el usuario haya salido de ella; 1.1.1) (p. ej. una versión antigua que se cierra al abrir), quita SOLO el service worker
 *    y las cachés de DOLLITUDE y recarga desde la red. Nunca toca IndexedDB (partida,
 *    inventario, favoritos) ni los datos de otros proyectos del dominio.
 */

export const BOOT_KEY = 'dollitude:arranques';
/** Arranques fallidos seguidos que activan la recuperación. */
export const MAX_FAILED_BOOTS = 2;
/** Tiempo sin cierres tras el que un arranque se da por bueno. */
export const BOOT_OK_MS = 8000;
/** Los intentos más antiguos que esto no cuentan (el usuario volvió otro día). */
export const BOOT_WINDOW_MS = 5 * 60 * 1000;
/** Como mucho una recuperación cada 30 minutos: nunca un ciclo de recargas. */
export const RECOVERY_COOLDOWN_MS = 30 * 60 * 1000;
/** Como mucho una recarga por cambio de versión cada 30 segundos. */
export const SW_RELOAD_COOLDOWN_MS = 30 * 1000;
const RECOVERY_KEY = 'dollitude:recuperacion';
const SW_RELOAD_KEY = 'dollitude:recarga-sw';
const UPDATE_EVERY_MS = 60 * 60 * 1000;
const UPDATE_ON_SHOW_MS = 10 * 60 * 1000;

export interface BootRecord {
  n: number;
  t: number;
}

/** Decide si hay que recuperar, a partir del registro guardado (función pura, con pruebas). */
export function nextBoot(prev: BootRecord | null, now: number, lastRecovery = Number.NEGATIVE_INFINITY): { recover: boolean; record: BootRecord } {
  const recent = prev && now - prev.t < BOOT_WINDOW_MS ? prev.n : 0;
  // tras una recuperación reciente no se vuelve a recuperar: se sigue contando sin recargar
  if (recent >= MAX_FAILED_BOOTS && now - lastRecovery >= RECOVERY_COOLDOWN_MS) return { recover: true, record: { n: 0, t: now } };
  return { recover: false, record: { n: recent + 1, t: now } };
}

/** ¿Hay red de verdad? (navigator.onLine puede mentir): pide el index sin caché con 4 s de límite. */
export async function networkReachable(url: string, timeoutMs = 4000): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { cache: 'no-store', signal: ctrl.signal });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(t);
  }
}

/** ¿Es una caché de DOLLITUDE? Las de otros proyectos del dominio quedan fuera. */
export function isOwnCache(name: string, scope: string): boolean {
  return name.includes(scope) || name.startsWith('dollitude-');
}

const read = (): BootRecord | null => {
  try {
    const v = JSON.parse(localStorage.getItem(BOOT_KEY) ?? 'null');
    return v && typeof v.n === 'number' && typeof v.t === 'number' ? v : null;
  } catch {
    return null;
  }
};
const write = (r: BootRecord | null) => {
  try {
    if (r) localStorage.setItem(BOOT_KEY, JSON.stringify(r));
    else localStorage.removeItem(BOOT_KEY);
  } catch {
    /* almacenamiento no disponible: sin recuperación automática */
  }
};

const readNum = (store: Storage | undefined, key: string): number => {
  try {
    return Number(store?.getItem(key) ?? 0) || 0;
  } catch {
    return 0;
  }
};
const writeNum = (store: Storage | undefined, key: string, v: number) => {
  try {
    store?.setItem(key, String(v));
  } catch {
    /* sin almacenamiento */
  }
};

/**
 * Quita el service worker y las cachés de DOLLITUDE (y nada más) y recarga desde la red.
 * SOLO si hay conexión: sin red, borrar la caché dejaría el juego sin poder abrir.
 * Devuelve false (sin tocar nada) si no hay red.
 */
export async function recover(scope: string, go: (url: string) => void = (u) => window.location.replace(u)): Promise<boolean> {
  if (!(await networkReachable(`${scope}?sonda=${Date.now()}`))) return false;
  writeNum(globalThis.localStorage, RECOVERY_KEY, Date.now());
  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.filter((r) => r.scope === scope).map((r) => r.unregister()));
    }
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => isOwnCache(n, scope)).map((n) => caches.delete(n)));
    }
  } finally {
    const url = new URL(window.location.href);
    url.searchParams.set('recuperacion', String(Date.now())); // URL nueva: sin caché HTTP
    go(url.toString());
  }
  return true;
}

/** Se llama antes de pintar nada; `start` arranca la app salvo que la página se recargue para recuperarse. */
export function bootGuard(scope: string, start: () => void): void {
  const last = readNum(globalThis.localStorage, RECOVERY_KEY);
  const { recover: must, record } = nextBoot(read(), Date.now(), last > 0 ? last : Number.NEGATIVE_INFINITY);
  write(record);
  if (must) {
    // sin red, recover() no toca nada y el juego arranca normalmente desde la caché
    void recover(scope).then((done) => {
      if (!done) start();
    });
    return;
  }
  // limpia el parámetro de recuperación de la barra de direcciones
  const url = new URL(window.location.href);
  if (url.searchParams.has('recuperacion')) {
    url.searchParams.delete('recuperacion');
    window.history.replaceState(null, '', url.toString());
  }
  start();
}

/**
 * La app arrancó bien: se borra el contador tras unos segundos sin cierres, o en cuanto el
 * usuario sale de la página (cambia de app, vuelve al sitio, cierra la pestaña).
 *
 * 1.1.1: antes solo contaba el tiempo, así que abrir y salir varias veces en pocos segundos
 * (como en el video del iPhone) parecía una serie de cierres. Al tercer arranque se activaba
 * la recuperación, que borraba la caché y el service worker. La portada tenía que volver a
 * descargarse y las muñecas no aparecían. Un cierre real (WebKit mata la pestaña) no dispara
 * `pagehide` ni `visibilitychange`, así que la recuperación sigue funcionando cuando hace falta.
 */
export function markBootOk(): void {
  const ok = () => {
    window.clearTimeout(timer);
    window.removeEventListener('pagehide', ok);
    document.removeEventListener('visibilitychange', onHide);
    write(null);
  };
  const onHide = () => {
    if (document.visibilityState === 'hidden') ok();
  };
  const timer = window.setTimeout(ok, BOOT_OK_MS);
  window.addEventListener('pagehide', ok);
  document.addEventListener('visibilitychange', onHide);
}

/** Registra el service worker y programa las comprobaciones de versión. */
export function registerServiceWorker(base: string): void {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    // nunca dos recargas por cambio de versión en menos de 30 s (sin ciclos)
    const now = Date.now();
    if (now - readNum(globalThis.sessionStorage, SW_RELOAD_KEY) < SW_RELOAD_COOLDOWN_MS) return;
    writeNum(globalThis.sessionStorage, SW_RELOAD_KEY, now);
    reloading = true;
    window.location.reload();
  });
  let last = 0;
  const check = (reg: ServiceWorkerRegistration, minGap: number) => {
    if (Date.now() - last < minGap) return;
    last = Date.now();
    reg.update().catch(() => {});
  };
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${base}sw.js`, { scope: base, updateViaCache: 'none' })
      .then((reg) => {
        check(reg, 0);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') check(reg, UPDATE_ON_SHOW_MS);
        });
        window.setInterval(() => {
          if (document.visibilityState === 'visible') check(reg, UPDATE_EVERY_MS);
        }, UPDATE_EVERY_MS);
      })
      .catch(() => {});
  });
}
