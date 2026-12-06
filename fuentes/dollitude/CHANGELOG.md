# Cambios

## 0.2.0 — V2: rediseño visual (rama `visual-overhaul-v2`)

### Motor gráfico
- Registro de recursos premium (`src/engine/assets.ts`, `premium.ts`): los PNG/WebP/AVIF de `assets-premium/` se detectan al compilar y sustituyen capa por capa al arte vectorial provisional, sin cambiar código.
- Lienzo normalizado 2:5 con cajas opcionales por `.json`, variantes por personaje (`@nina`, `@lia`…) y prioridad AVIF > WebP > PNG.
- Tabla única de profundidad de capas (`src/engine/depth.ts`), compartida por el arte premium y el vectorial.
- Peinados en gris teñidos por color (filtro de multiplicación) + capa opcional de brillos.
- Maquillaje por máscaras en escala de grises con intensidad y modo de fusión por producto (multiplicar, screen, normal); uñas por máscara + calcomanías de diseño.
- Zonas táctiles normalizadas para maquillar sobre cabezas premium (configurables por `.json`).
- Iluminación de contorno, respiración suave de la muñeca y ráfaga de destellos al cambiar de prenda.
- Inventario exacto de recursos (`src/engine/inventory.ts`) y generador de `ASSETS_REQUIRED.md` (`npm run assets:inventory`).

### Interfaz
- Pantallas a pantalla completa, sin desplazamiento vertical de la página.
- Escenarios de fondo para inicio, vestidor, maquillaje, centro comercial y las 4 tiendas (vectoriales provisionales, sustituibles por ilustraciones premium).
- Vestidor, maquillaje y tiendas con la muñeca siempre visible: escenario con tarima iluminada + panel lateral (escritorio) o panel inferior expandible con categorías compactas y carruseles horizontales (celular).
- Barra superior tipo videojuego, botones cromados, centro comercial con 4 vitrinas, probador sobre el escenario.
- Personajes y favoritos en carrusel horizontal.
- Configuración → Recursos gráficos: progreso del arte premium cargado.

### Arte provisional (no definitivo)
- Ojos más almendrados con párpado pesado, volumen facial (sienes, pómulos, mandíbula, puente nasal) y textura de mechones en el pelo. Sigue siendo arte provisional hasta recibir los recursos premium.

## 0.1.0 — Primera versión
- Vestidor, estudio de maquillaje, 4 tiendas, favoritos, configuración, PWA sin conexión y guardado en IndexedDB.
- Respaldo de esta versión: rama `respaldo/dollitude-v1`.
