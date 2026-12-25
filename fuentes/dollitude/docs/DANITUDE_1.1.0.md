# DANITUDE — Fashion Studio 1.1.0

Rama `feature/danitude-v1.1.0`, a partir de la 1.0.2 estable (`217b0d8`). Identidad y nombres aprobados por Bertil el 25 de diciembre de 2026; fusionada (PR #20) y publicada ese día. Respaldo: rama `respaldo/danitude-v1.1.0`. La corrección del maquillaje de ojos **no se da por cerrada** hasta que Bertil la confirme en su iPhone físico.

## 1. Nueva identidad

| Dónde | 1.0.2 | 1.1.0 |
| --- | --- | --- |
| Logotipo (portada) | Dollitude · Fashion Studio | Danitude · Fashion Studio (misma tipografía, degradado cromado, sombras, swoosh y estrella) |
| Título de la página | DOLLITUDE · Fashion Studio | DANITUDE — Fashion Studio |
| Metadatos (`description`, `apple-mobile-web-app-title`) | DOLLITUDE / Dollitude | DANITUDE — Fashion Studio / Danitude |
| Manifiesto PWA (`name` / `short_name`) | DOLLITUDE Fashion Studio / Dollitude | DANITUDE — Fashion Studio / Danitude |
| Configuración | DOLLITUDE v1.0.2 | DANITUDE — Fashion Studio v1.1.0 |
| README, CHANGELOG | DOLLITUDE | DANITUDE (con nota del nombre anterior) |

**No cambian, a propósito:**

- la dirección `https://bertilm11.github.io/dollitude/`, `start_url` y `scope`;
- el service worker (`/dollitude/sw.js`), su ámbito y sus cachés;
- la clave de guardado de IndexedDB `dollitude:save` y las claves de `localStorage` y `sessionStorage`;
- el nombre del paquete npm y la carpeta `fuentes/dollitude`.

Así, la PWA instalada se actualiza en el mismo lugar y conserva la partida. iOS puede seguir mostrando el nombre antiguo bajo el icono de una PWA ya instalada hasta que se vuelva a añadir a la pantalla de inicio: el nombre del icono lo fija iOS al instalar.

## 2. Nombres de las muñecas

Solo cambia `name` en `src/data/characters.ts` (y la lista de `inventory.ts`):

- `vera` pasa a llamarse **Sophie**;
- `sofi` pasa a llamarse **Darlin**;
- Nina y Lia no cambian.

Identificadores, arte (`assets-premium/characters/vera|sofi`), máscaras, conjuntos por defecto, estilo, frase y descripción no cambian.

## 3. Maquillaje de ojos

**Diagnóstico.** El estado ya guardaba una capa por categoría: aplicar un delineador no borraba `makeup.eyeshadow`. Lo comprobaron las pruebas nuevas, que también pasan con el código de 1.0.2. El fallo estaba en el dibujo:

- la sombra era la única capa de ojos pintada con `mix-blend-mode: multiply`;
- el delineador y las pestañas, que van encima, usan máscaras y opacidad;
- en Chromium y en WebKit de Playwright (Linux, sin composición por GPU) las tres capas se ven bien, también con el código de 1.0.2, así que **el fallo no se pudo reproducir aquí**;
- la causa más probable es la composición por capas de Safari en iOS: un grupo con modo de fusión pierde su fondo cuando aparece encima otro grupo con máscara.

**Corrección.** La sombra se pinta en modo normal con su color ya multiplicado por el tono del párpado de cada muñeca (`LID_SKIN` en `Doll.tsx`, medido en las cabezas premium). Para la piel del párpado, el resultado es el mismo que con «multiplicar». Medido en capturas, la diferencia con 1.0.2 es de 1 a 4 niveles de 255. Ninguna capa de ojos depende ya de los modos de fusión del navegador, y se apilan siempre por orden.

- Orden de dibujo: sombra, rubor, iluminador, cejas, labial, gloss, delineador, pestañas.
- Cada capa tiene su propio grupo (`data-layer="makeup-<tipo>"`), su propia máscara y su opacidad según su intensidad.
- Un producto solo sustituye a otro de su categoría.
- Labial, rubor e iluminador no cambian: siguen con sus modos de fusión.

**Pendiente:** confirmar en el iPhone físico que la sombra se mantiene al añadir delineador y pestañas.

## 4. Verificación

| Comprobación | Resultado |
| --- | --- |
| Pruebas (Vitest) | 72/72 (57 anteriores + 15 nuevas en `tests/makeup-layers.test.tsx`) |
| oxlint, TypeScript, compilación | sin errores |
| Capas de ojos en las 4 muñecas, Chromium móvil y escritorio (`scripts/webkit-eyes.mjs`): sombra, después delineador (ala, cat-eye y ahumado), después pestañas | la sombra se conserva en todas |
| Lo mismo en WebKit (CI: iPhone 13 y Safari de escritorio) | ver el job `webkit` del PR |
| Actualización 1.0.2 → 1.1.0 con partida real (compras, capas de ojos en Sophie, favorito, ajustes, estadísticas) en móvil y escritorio | partida idéntica; los datos de Casino del Caos (IndexedDB, caché, `localStorage`) siguen intactos; sin errores |
| Deshacer, Quitar delineador, Limpiar todo, Comparar y Look original (en la interfaz, tras actualizar) | correctos; la sombra y las pestañas se mantienen al quitar el delineador |
| Recursos: 158 originales y 380 derivados | sin cambios (ningún archivo de `assets-premium/` ni de `assets-derived/` modificado) |
| Otros proyectos del repositorio | sin cambios |
| iPhone físico | pendiente (Bertil) |

Las capturas comparativas están en `docs/capturas-1.1.0/`.
