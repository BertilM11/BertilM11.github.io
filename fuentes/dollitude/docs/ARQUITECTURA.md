# Arquitectura técnica

## Visión general

```
main.tsx → GameProvider (estado + IndexedDB) → App (navegación entre pantallas)
                                   │
                  ┌────────────────┼──────────────────┐
              Vestidor        Maquillaje           Compras
                  └──────── <Doll/> (motor SVG por capas) ────────┘
```

- **Estado** (`src/state/game.ts`): un reductor puro (`reducer`) con todas las acciones del juego: equipar, quitar, restablecer, peinado, maquillaje con historial de deshacer, carrito, compra, favoritos, ajustes y migración de partidas. Al ser puro, se prueba sin interfaz.
- **Persistencia** (`src/state/store.tsx`): `GameProvider` carga la partida desde IndexedDB (`idb-keyval`, clave `dollitude:save`) y la guarda automáticamente 350 ms después de cada cambio. `migrate()` tolera partidas antiguas o corruptas y descarta identificadores desconocidos. El historial de deshacer es de la sesión y no se guarda.
- **PWA** (`vite.config.ts`): `vite-plugin-pwa` genera el manifiesto y un service worker que precachea HTML, JS, CSS, fuentes e iconos, así que el juego abre sin conexión después de la primera visita. `BASE_PATH` permite publicarlo en una subcarpeta.

## Motor gráfico por capas

Todo se dibuja en un lienzo común de **400 × 1000 unidades** (`src/engine/geometry.ts`). Las tablas de perfil del cuerpo (`TORSO_HALF`, `LEG`, `ARM`) describen el lado izquierdo; el derecho se refleja. Las prendas se **generan a partir de esas mismas tablas**, por eso siempre se ajustan al cuerpo, a cualquier escala y en cualquier pantalla.

### Orden de superposición (de atrás hacia delante)

| # | Capa | Notas |
|---|------|-------|
| 1 | `hairBack` | masa trasera del peinado |
| 2 | `body` | piernas, pies, brazos, cuello, torso |
| 3 | `basics` | ropa interior neutra (la muñeca nunca queda sin ropa) |
| 4 | `shoes` | aquí si el pantalón es ancho, recto o acampanado (el bajo cae sobre el zapato) |
| 5 | `bottom` | pantalón o falda |
| 6 | `shoes` | aquí con falda, vestido o pantalón ajustado (la bota cubre la pierna) |
| 7 | `top` / `dress` | blusa o vestido (son excluyentes) |
| 8 | `belt`, `necklace` | |
| 9 | `jacket` | mangas sobre los brazos |
| 10 | manos + uñas | por encima de las mangas |
| 11 | `bracelet`, `bag` | |
| 12 | cabeza, rostro y maquillaje | |
| 13 | `earrings` | |
| 14 | `hairFront` | casquete y mechones delanteros |
| 15 | `hairAccessory`, `glasses` | |

`LAYER_ORDER` en `src/engine/Doll.tsx` documenta lo mismo en código y `tests/doll.test.tsx` lo verifica.

### Anclajes

`ANCHORS` en `geometry.ts` fija los puntos de referencia (centro de la cabeza, ojos, boca, orejas, cuello, hombros, cintura, cadera, manos y tobillos). Las miniaturas de la tienda usan recortes (`viewBox`) por tipo de prenda sobre el mismo lienzo.

### Arte vectorial y arte final en mapa de bits

Cada objeto del catálogo tiene un campo `art`:

- `{ kind: 'vector', shape, params }`: lo dibuja un generador procedural (`src/engine/clothes.tsx`, `hair.tsx`).
- `{ kind: 'raster', src, x, y, w, h }`: una capa PNG/WebP transparente colocada en el lienzo de 400 × 1000. Así, cuando existan ilustraciones finales, se sustituyen **sin tocar el motor**. Ver [ASSETS_REQUIRED.md](../ASSETS_REQUIRED.md).

Texturas disponibles (`Fabric`): `solid`, `denim`, `glitter`, `leopard`, `satin`, `leather`, `fur`, `stars`, `plaid`, `knit`, `chrome`. Los metales de herrajes usan degradados `gold` y `chrome`.

### Rostro y maquillaje

`Face.tsx` dibuja ojos almendrados, pestañas en mechones, cejas, nariz y labios con volumen, y aplica 9 capas de maquillaje: labial, gloss, sombras, delineador (ala, cat-eye, ahumado), pestañas (natural, volumen, drama), rubor, iluminador, cejas y uñas. Cada capa guarda producto, color, variante e intensidad (0–1). Las zonas táctiles se marcan con `data-zone` (`lips`, `eyes`, `cheeks`, `brows`, `nails`); el estudio aplica el producto solo en su zona y aumenta la intensidad al deslizar.

## Interacción

- **Vestidor**: tocar o hacer clic pone/quita; arrastrar una prenda hasta la muñeca (`[data-dropzone]`) la pone. En pantallas táctiles el arrastre empieza con movimiento horizontal o tras sostener, para no bloquear el desplazamiento vertical (`useDragDrop.ts`).
- **Maquillaje**: toque o deslizamiento sobre la zona; control de intensidad; deshacer (30 pasos); quitar una capa; limpiar todo; restaurar el look original; comparación antes/después con divisor deslizable.
- **Compras**: 4 tiendas con categorías, precios virtuales, probador (vista previa sobre la muñeca), carrito, confirmación y alta inmediata en el inventario.
- **Sonido**: `audio/sfx.ts` sintetiza los efectos con Web Audio (sin archivos), respetando el interruptor y el volumen de Configuración.

## Seguridad y privacidad

- Sin red en tiempo de ejecución: no hay API, cuentas, analítica ni anuncios.
- Todo se guarda solo en el dispositivo (IndexedDB). Configuración → «Borrar progreso» lo reinicia.
- El único texto que escribe el usuario (nombres de looks) se renderiza con React, que lo escapa, y se limita a 40 caracteres.
- Las dependencias de producción son mínimas: `react`, `react-dom`, `idb-keyval` y las fuentes `@fontsource` (licencia SIL OFL).
