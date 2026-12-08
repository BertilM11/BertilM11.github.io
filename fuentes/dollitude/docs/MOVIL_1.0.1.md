# DOLLITUDE 1.0.1 — Compatibilidad con dispositivos móviles

Rama `hotfix/dollitude-v1.0.1-mobile`, creada desde la base oficial 1.0.0 (`1b83ea2`), que no se modifica. Fusionada en el PR #17 (`7a8c75f`) y publicada el 7 dic 2026. Respaldo: rama `respaldo/dollitude-v1.0.1`.

## 1. Síntoma

En un iPhone físico (Safari, Chrome para iOS y la PWA instalada):
1. la portada carga a medias y las muñecas no aparecen;
2. aparece «Can't open this page» o «A problem repeatedly occurred»;
3. al reintentar, se queda en «Cargando…».

Es la secuencia típica de iOS cuando el sistema cierra el proceso de contenido de WebKit (*WebContent*) por exceso de memoria. Las pruebas anteriores, con Chromium en tamaños de celular, no lo detectaban porque Chromium en Linux no aplica ese límite.

## 2. Diagnóstico

Se midió qué imágenes necesita cada pantalla y cuánta memoria ocupan decodificadas en RGBA (ancho × alto × 4), independientemente del navegador. Compilación de producción, perfil de iPhone (390 × 844, densidad 3):

| Pantalla | Capas de 1600 × 4000 (1.0.0) | MiB decodificados 1.0.0 | MiB decodificados 1.0.1 |
|---|---|---|---|
| **Portada** | **76** | **1 870** | **39** |
| Menú | 76 | 1 870 | 43 |
| Personajes | 76 | 1 870 | 43 |
| Vestidor (blusas) | 23 | 576 | 26 |
| Vestidor (peinados) | 26 | 649 | 35 |
| Maquillaje (rostro) | 20 | 502 | 39 |
| Maquillaje (manos) | 20 | 502 | 24 |
| Centro comercial | 0 | 14 | 14 |
| Tienda Fashion | 43 | 1 064 | 31 |
| Tienda Accessories | 39 | 966 | 30 |

**Causa identificada:** presión de memoria por la decodificación de imágenes. Cada capa original ocupa 24,4 MiB aunque se vea a unos 300 px de alto. La portada dibujaba las cuatro muñecas con todas sus capas, más las máscaras de maquillaje, a la vez: unos 1,87 GB solo en imágenes. El límite habitual de un proceso de WebKit en iPhone es de 1–1,5 GB, así que la pestaña se cerraba al abrir la portada, como en la grabación. Las tiendas también lo superaban: cada miniatura de prenda decodificaba la capa completa.

Otras causas revisadas:
- **Filtros SVG, máscaras y mezclas:** su coste depende del tamaño en pantalla, no del archivo. No eran la causa principal y no se cambiaron.
- **JavaScript:** sin errores. El montón de JavaScript se mantuvo entre 3 y 7 MiB.
- **IndexedDB:** se cubrió el caso en que no responde tras un cierre (apartado 3).
- **Service worker:** existía el riesgo de mezclar versiones tras una actualización (apartado 3).

**WebKit:** este entorno no puede descargar WebKit para Playwright (el proxy bloquea `cdn.playwright.dev`). Por eso se añadió una prueba de humo en WebKit que se ejecuta en GitHub Actions (`scripts/webkit-smoke.mjs`, flujo `DOLLITUDE · WebKit`). Ni esa prueba ni Chromium sustituyen a un iPhone físico: ninguno aplica el límite de memoria de iOS.

## 3. Cambios

**Recursos derivados** (`assets-derived/`, 380 archivos, 9,7 MiB). Los 158 originales no se tocan; cada derivado registra en `assets-derived/MANIFEST.json` el original y la huella SHA-256 de la que sale.

| Variante | Qué es | Archivos | MiB decodificados (todos) |
|---|---|---|---|
| `m/` | capa recortada a su contenido (con su caja y anclaje) y escalada al 40 % (1,6 px por unidad) | 149 | 54 |
| `face/` | región de la cabeza a resolución original, para el primer plano del rostro | 111 | 202 |
| `hands/` | región de la mano a resolución original, para el primer plano de las uñas | 58 | 63 |
| `thumbs/items/` | miniatura de cada prenda con el mismo encuadre que antes (320 px) | 58 | 23 |
| `splash/` | las cuatro muñecas de la portada prerenderizadas (800 × 2060) | 4 | 25 |

Como referencia, las 149 capas originales ocupan 3 638 MiB decodificadas.

**Perfiles de calidad** (`src/engine/premium.ts`):
- **Móvil** (pantallas táctiles: iPhone, iPad y Android):
  - el cuerpo entero, los retratos, el menú, los personajes y los favoritos usan `m/`;
  - los primeros planos del maquillaje y del probador de Beauty Studio usan `face/` y `hands/`, a la misma resolución que el original.
- **Escritorio:** los originales, sin ningún cambio de calidad.
- **Todos los perfiles:** las miniaturas de prendas y peinados y la portada usan derivados.
- Para forzar un perfil: `?perfil=movil` o `?perfil=escritorio`.

**Otros cambios:**
- **Portada:** muestra cuatro imágenes con la misma caja, sombra y animación de reposo, en lugar de cuatro muñecas SVG dinámicas. El look inicial es fijo, así que el resultado es el mismo.
- **Carga diferida:** las miniaturas usan `loading="lazy"` y `decoding="async"`.
- **IndexedDB:** si no responde en 6 s, el juego arranca **sin guardar**, para no pisar la partida. Cuando IndexedDB contesta, recupera la partida real y vuelve a guardar.
- **Service worker:** al activarse una versión nueva, la página se recarga una sola vez. Así la versión antigua no pide imágenes que ya no existen.
- **Sin cambios** de interfaz, funciones, personajes, prendas ni mecánicas. Los efectos visuales (filtros, máscaras, sombras y animaciones) se conservan.

## 4. Comparativas visuales

Capturas de 1.0.0 y 1.0.1 en las mismas pantallas (`docs/capturas/movil-1.0.1/`):

| Pantalla | Escritorio (PSNR) | Celular (PSNR) | Tablet (PSNR) |
|---|---|---|---|
| Portada | 29 dB (suavizado de bordes, 2 % de píxeles) | 32 dB | 35 dB |
| Menú, personajes, maquillaje | idéntico (∞) | 45–50 dB | 46–52 dB |
| Vestidor, peinados, Fashion | 53–56 dB (solo miniaturas) | 46–47 dB | 47–48 dB |

Por encima de 40 dB la diferencia no se ve. En todos los casos, menos del 0,03 % de los píxeles cambia en más de 24 niveles. La portada difiere solo en el suavizado de los bordes de la imagen prerenderizada: la composición, los colores y la posición son iguales. En celular, el rostro y las manos se ven con el mismo detalle que en 1.0.0.

## 5. Pruebas ejecutadas

| Prueba | Resultado |
|---|---|
| 39 pruebas existentes + 11 nuevas de regresión móvil (memoria, derivados, huellas, IndexedDB lento) | 50/50 |
| Lint, TypeScript, compilación | Correctos |
| Revisión funcional en perfil móvil (Chromium, 390 × 844): 4 muñecas × 58 artículos, 10 peinados y 8 tintes | 58/58, 10/10, 8/8 en cada muñeca |
| Ídem en perfil de escritorio (1440 × 900), con compras, carrito, probadores, favoritos y persistencia | 58/58, 10/10, 8/8 en cada muñeca; todo correcto |
| 40 productos de maquillaje × 4 muñecas, en móvil y escritorio; intensidad, toque, deslizamiento, comparar y deshacer | 40/40 |
| Compras (51 productos), carrito, inventario, favoritos y persistencia (móvil) | Correctos |
| Probadores de las cuatro tiendas con las 4 muñecas (móvil); rostro y manos en Beauty Studio | Correctos |
| Actualización de la PWA de 1.0.0 a 1.0.1 con progreso guardado | Se conserva el progreso; precaché de 420 entradas |
| Actualización con la 1.0.1 abierta | Recarga automática una vez |
| Sin conexión tras actualizar | El vestidor carga sus 22 de 22 capas |
| Sesión prolongada (Chromium, 6 vueltas por todas las pantallas) | Sin errores ni cierres. Proceso de la página en la portada: 755 MiB (1.0.0) → 240 MiB (1.0.1); tras varias vueltas, ambos se estabilizan cerca de 860–930 MiB por las cachés de Chromium |
| WebKit (Playwright en GitHub Actions; iPhone 13, iPad Pro 11 y Safari de escritorio) | **Correcto**: todas las pantallas y 15 vueltas sin errores ni cierres. En iPhone y iPad, ninguna capa original: entre 14 y 46 MiB por pantalla |
| **iPhone físico: Safari, Chrome y PWA instalada** | **Verificado por Bertil (7 dic 2026)**: abre correctamente en los tres. En Chrome normal seguía fallando la versión antigua guardada; funcionó en incógnito y después de borrar solo la caché de Chrome (ver apartado 7) |
| iPad y Android físicos | Pendiente |

## 6. Cómo probar en el iPhone

1. Abre `https://bertilm11.github.io/dollitude/` solo después de fusionar y publicar. Antes, el sitio sigue sirviendo la 1.0.0.
2. Si la 1.0.0 quedó instalada, el primer arranque puede abrir aún la versión vieja mientras el service worker descarga la nueva. Cierra la pestaña o la PWA y vuelve a abrirla.
3. Si el cierre se repite, en Ajustes → Safari → Avanzado → Datos de sitios web, borra solo `bertilm11.github.io`. Esto borra también la partida guardada en ese navegador.

## 7. Resultado en el iPhone físico (7 dic 2026)

Prueba de Bertil con la 1.0.1 publicada:

| Navegador | Resultado |
|---|---|
| Safari | Abre correctamente |
| PWA instalada | Abre correctamente |
| Chrome (incógnito) | Abre correctamente |
| Chrome (sesión normal) | Fallaba hasta borrar **solo la caché** de Chrome; después abre correctamente |

**Lectura:** la 1.0.1 funciona en iPhone. El fallo de Chrome normal no lo produce la 1.0.1, sino la copia **antigua (1.0.0)** que el navegador seguía sirviendo desde su caché: el service worker y la caché HTTP. Esa copia se cerraba al arrancar, antes de que el service worker terminara de descargar la 1.0.1, así que no podía actualizarse sola. Eso se investiga y se corrige en la 1.0.2 (`docs/ACTUALIZACIONES_1.0.2.md`).
