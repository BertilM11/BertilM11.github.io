# assets-premium

Aquí van los recursos gráficos finales (PNG/WebP/AVIF). El motor los detecta al compilar y reemplazan automáticamente al arte vectorial provisional.

- Usa exactamente las rutas y nombres de [`../ASSETS_REQUIRED.md`](../ASSETS_REQUIRED.md) (p. ej. `characters/nina/head.webp`, `hair/bob/front.webp`, `items/top-heart-cami.webp`, `masks/lia/lips.webp`, `scenes/wardrobe.webp`).
- Variante para una sola muñeca: `<nombre>@<personaje>.webp` (p. ej. `items/jacket-moto@sofi.webp`).
- Recorte opcional: `<nombre>.json` con `{ "box": { "x": 0, "y": 0, "w": 1, "h": 1 } }` en coordenadas normalizadas.
- Después de agregar archivos: `npm run build` (o `npm run publish:site`). En el juego, Configuración → Recursos gráficos muestra cuántos están cargados.

Este README no es un recurso: el motor solo lee `.webp`, `.png`, `.avif` y `.json`.
