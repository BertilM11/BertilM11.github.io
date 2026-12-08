/**
 * Actualizaciones y recuperación automática (1.0.2).
 *
 * 1. Registro propio del service worker con `updateViaCache: 'none'`: el navegador nunca usa
 *    su caché HTTP (GitHub Pages envía max-age=600) para comprobar si hay versión nueva.
 * 2. Busca actualizaciones al abrir, al volver a la app (por ejemplo, la PWA de iOS que queda
 *    abierta días) y cada hora con la app visible.
 * 3. Cuando una versión nueva toma el control, recarga UNA vez (la partida ya está guardada).
 * 4. Recuperación de arranque: si la app empieza a cargar varias veces seguidas sin llegar a
 *    funcionar (p. ej. una versión antigua que se cierra al abrir), quita SOLO el service worker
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
const UPDATE_EVERY_MS = 60 * 60 * 1000;
const UPDATE_ON_SHOW_MS = 10 * 60 * 1000;

export interface BootRecord {
  n: number;
  t: number;
}

/** Decide si hay que recuperar, a partir del registro guardado (función pura, con pruebas). */
export function nextBoot(prev: BootRecord | null, now: number): { recover: boolean; record: BootRecord } {
  const recent = prev && now - prev.t < BOOT_WINDOW_MS ? prev.n : 0;
  if (recent >= MAX_FAILED_BOOTS) return { recover: true, record: { n: 0, t: now } };
  return { recover: false, record: { n: recent + 1, t: now } };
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

/** Quita el service worker y las cachés de DOLLITUDE (y nada más) y recarga desde la red. */
export async function recover(scope: string): Promise<void> {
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
    window.location.replace(url.toString());
  }
}

/** Se llama antes de pintar nada. Devuelve false si la página se va a recargar para recuperarse. */
export function bootGuard(scope: string): boolean {
  const { recover: must, record } = nextBoot(read(), Date.now());
  write(record);
  if (must) {
    void recover(scope);
    return false;
  }
  // limpia el parámetro de recuperación de la barra de direcciones
  const url = new URL(window.location.href);
  if (url.searchParams.has('recuperacion')) {
    url.searchParams.delete('recuperacion');
    window.history.replaceState(null, '', url.toString());
  }
  return true;
}

/** La app arrancó bien: se borra el contador tras unos segundos sin cierres. */
export function markBootOk(): void {
  window.setTimeout(() => write(null), BOOT_OK_MS);
}

/** Registra el service worker y programa las comprobaciones de versión. */
export function registerServiceWorker(base: string): void {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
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
