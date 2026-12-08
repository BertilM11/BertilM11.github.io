/**
 * Service worker de DOLLITUDE (1.0.2). Workbox, estrategia «injectManifest».
 *
 * Diferencias con el de 1.0.0–1.0.1 (generado con navigateFallback):
 * - La PÁGINA (navegación) se pide primero a la red, sin la caché HTTP (`no-store`). Así cada
 *   visita con conexión recibe el index.html de la última versión publicada, aunque el
 *   service worker nuevo aún esté descargando. Sin red, o si la red tarda más de 4 s, se usa
 *   el index.html precacheado: el juego sigue funcionando sin conexión.
 * - Imágenes, scripts y estilos siguen en la precaché (nombres con huella: nunca se mezclan).
 * - Solo se borran las cachés antiguas de ESTE service worker (`cleanupOutdatedCaches`); las
 *   de otros proyectos del dominio (p. ej. casino-del-caos) no se tocan.
 */
import { clientsClaim } from 'workbox-core';
import { cleanupOutdatedCaches, matchPrecache, precacheAndRoute } from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { NetworkFirst } from 'workbox-strategies';

self.skipWaiting();
clientsClaim();

const pages = new NetworkFirst({
  cacheName: 'dollitude-paginas',
  networkTimeoutSeconds: 4,
  fetchOptions: { cache: 'no-store' },
});

// se registra ANTES que la precaché: la primera ruta que coincide es la que responde
registerRoute(
  new NavigationRoute(async (options) => {
    try {
      const res = await pages.handle(options);
      if (res && res.ok) return res;
    } catch {
      // sin red: se usa la copia precacheada
    }
    return (await matchPrecache('index.html')) ?? Response.error();
  }),
);

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);
