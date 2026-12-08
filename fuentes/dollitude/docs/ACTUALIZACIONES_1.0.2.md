# DOLLITUDE 1.0.2 — Actualizaciones fiables del service worker

Rama `hotfix/dollitude-v1.0.2-sw`, creada desde la 1.0.1 (`7a8c75f`). Aprobada el 7 dic 2026 y fusionada en el PR #18. Respaldos: `respaldo/dollitude-v1.0.1` (estable) y `respaldo/dollitude-v1.0.2`. **Aprobación definitiva pendiente de la prueba en el iPhone físico.**

Sin cambios de interfaz, personajes, recursos gráficos ni mecánicas: solo cambian el service worker, su registro y el script de publicación.

## 1. Problema

En el iPhone físico, la 1.0.1 abrió bien en Safari, en la PWA y en Chrome en incógnito. En Chrome normal, en cambio, siguió cargándose la **1.0.0 guardada**, que se cerraba al arrancar, hasta borrar a mano la caché de Chrome.

## 2. Causas encontradas

1. **La página salía de la precaché.** El service worker de 1.0.0 y 1.0.1 (`navigateFallback`) servía el `index.html` precacheado de la versión instalada, aunque hubiera una nueva publicada. La versión nueva solo llegaba cuando el service worker nuevo terminaba de descargar toda la precaché (unos 42 MB) y se activaba.
2. **Bucle de cierre.** Si la versión guardada se cierra al arrancar, como la 1.0.0 en iPhone, la descarga del service worker nuevo se interrumpe cada vez. El usuario queda atrapado hasta borrar la caché.
3. **Ninguna recuperación.** La 1.0.0 no recargaba al cambiar de versión ni detectaba que no lograba arrancar.
4. **Caché HTTP de 10 minutos.** GitHub Pages envía `Cache-Control: max-age=600` a todo, incluidos `index.html` y `sw.js`. Un navegador sin service worker activo puede usar un `index.html` de hasta 10 minutos. Si mientras tanto se publicó otra versión, ese index pide scripts que ya no existen y la página se queda en blanco.
5. **Otros proyectos del dominio.** `bertilm11.github.io` también tiene el service worker de Casino del Caos (`/casino-del-caos/`, caché `casino-del-caos-v8`). Cualquier limpieza debe dejarlo intacto.

## 3. Cambios

| Cambio | Archivo | Efecto |
|---|---|---|
| Service worker propio, con la página «red primero» (`NetworkFirst`, sin caché HTTP, 4 s de espera) y copia precacheada si no hay red | `sw/sw.js` | Cada visita con conexión recibe el `index.html` de la última versión, aunque el service worker nuevo aún se esté instalando. Sin conexión sigue funcionando |
| Registro con `updateViaCache: 'none'` | `src/pwa.ts` | La comprobación de versión nunca usa la caché HTTP de 10 minutos |
| Búsqueda de actualizaciones al abrir, al volver a la app (con al menos 10 min entre comprobaciones) y cada hora | `src/pwa.ts` | La PWA de iOS que queda abierta días también se actualiza |
| Recarga única cuando la versión nueva toma el control | `src/pwa.ts` | No se mezclan archivos de versiones distintas |
| **Recuperación automática de arranque**: si la app empieza a cargar 3 veces seguidas (en menos de 5 min) sin llegar a 8 s funcionando, quita **solo** su service worker y sus cachés y recarga desde la red | `src/pwa.ts`, `src/main.tsx` | El usuario no queda atrapado en una versión que se cierra |
| La publicación conserva los archivos de la versión inmediatamente anterior | `scripts/publish-site.mjs` | Un `index.html` viejo en caché (hasta 10 min) sigue funcionando |

**Protecciones añadidas en la revisión previa a la fusión:**
- **Sin conexión no se borra nada.** Antes de limpiar, la recuperación comprueba que hay red: `navigator.onLine` y una petición real del index sin caché, con 4 s de límite. Sin red, el juego arranca normalmente desde la caché.
- **Sin ciclos de recarga:**
  - como mucho una recuperación cada 30 minutos;
  - como mucho una recarga por cambio de versión cada 30 segundos (marca en `sessionStorage`);
  - si la app sigue sin arrancar tras recuperarse, deja de recargar.

**Qué no se toca nunca:**
- IndexedDB: partida, inventario y favoritos.
- `localStorage` de otros proyectos.
- El service worker, las cachés y las bases de datos de Casino del Caos o de cualquier otro proyecto del dominio.

La recuperación solo borra las cachés cuyo nombre contiene el ámbito `/dollitude/` o empieza por `dollitude-` (`isOwnCache`).

**Limitación:** el código nuevo solo actúa desde la 1.0.2. Un dispositivo que todavía tenga guardada la 1.0.0 depende del mecanismo de esa versión. La página «red primero» ayuda desde la primera visita en que esté instalado el service worker de la 1.0.2.

## 4. Pruebas ejecutadas

Navegador Chromium con emulación de iPhone y servidor local, cambiando la versión publicada entre pasos:

| Escenario | Resultado |
|---|---|
| Datos de otro proyecto en el dominio (caché, IndexedDB y `localStorage` de Casino del Caos) | Intactos en todos los pasos |
| 1.0.1 con partida (Vera, look y favorito) → se publica la 1.0.2 | Llega con 1 recarga. Se conservan la muñeca, el look y el favorito |
| 1.0.2 → se publica 1.0.2b | **La primera carga normal ya trae la versión nueva** (antes hacían falta dos) |
| Simulación de bloqueo (dos arranques fallidos guardados) | Recuperación automática: se borran solo las cachés de DOLLITUDE (3 → 2) y se mantienen la partida, los favoritos y los datos de Casino del Caos. El service worker se reinstala y la URL queda limpia |
| Sin conexión tras la actualización | El juego abre y el vestidor carga sus 22 de 22 capas |
| Publicación | Se conservó el script de la 1.0.1 (`index-C2qnBS1S.js`) junto a los de la 1.0.2 |
| Bloqueo simulado **sin conexión** | No se borra ninguna caché (2 → 2) y hay una sola carga. El juego abre desde la caché y el vestidor carga sus 22 de 22 capas |
| Bloqueos repetidos justo después de una recuperación | Ninguna recarga adicional (una sola carga en cada intento) |
| Pruebas automáticas | 57/57 (50 anteriores + 7 de recuperación: conteo, ventana de tiempo, cachés propias, enfriamiento, sin red, red caída y limpieza exclusiva); lint y TypeScript correctos |
| WebKit (GitHub Actions; iPhone 13, iPad Pro 11 y Safari) | Correcto, sin errores |
| iPhone, iPad y Android físicos | Pendiente |

## 5. Cómo comprobarlo en el iPhone

1. Abre el juego como siempre (Safari, Chrome o la PWA). En Configuración debe aparecer **v1.0.2**. Viniendo de la 1.0.1 puede hacer falta una recarga, porque esa transición la decide el código de la 1.0.1.
2. A partir de ahí, cada versión nueva debería aparecer en la primera apertura con conexión, sin borrar nada.
