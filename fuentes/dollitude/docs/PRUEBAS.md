# Pruebas y verificación

## Automáticas

```bash
npm test          # 24 pruebas (Vitest + Testing Library + fake-indexeddb)
npm run lint      # oxlint
npm run typecheck # tsc -b
npm run build     # compilación de producción + service worker
```

| Archivo | Qué comprueba |
|---|---|
| `tests/game.test.ts` | Poner y quitar prendas; vestido excluyente con blusa/pantalón; bloqueo de lo no comprado; quitar todo / restablecer; looks independientes por muñeca; peinado y color; maquillaje (aplicar, intensidad, deshacer, quitar, limpiar, restaurar); carrito sin duplicados; compra y uso inmediato; favoritos (guardar, renombrar, aplicar, eliminar); migración de partidas corruptas |
| `tests/persistence.test.ts` | Guardado y recuperación en IndexedDB de compras, looks, favoritos y ajustes |
| `tests/doll.test.tsx` | Orden de capas; zapatos bajo pantalón ancho y sobre la falda; render de todas las prendas en las 4 muñecas y de todos los peinados; ids de SVG únicos con varias muñecas en pantalla |
| `tests/app.test.tsx` | Accesos de la pantalla principal; vestidor por toque + guardar favorito; flujo completo de compra hasta el vestidor; maquillaje por toque en la zona, intensidad y deshacer |

## Comprobación en navegador real (Chromium, compilación de producción en `/dollitude/`)

Hecha con Playwright sobre `npm run preview`:

- Compra de «Botas Altas Rosa Charol» → aparece en el vestidor y se puede poner.
- Arrastrar «Mini Plisada Glam» hasta la muñeca → queda puesta.
- Labial aplicado deslizando sobre los labios → la intensidad sube (55 % → 85 %).
- Uñas: tocar una uña aplica el esmalte; comparación antes/después visible.
- Recargar la página → la compra y el conjunto se conservan (IndexedDB).
- Sin conexión → la app vuelve a abrir desde el service worker.
- Sin errores en la consola.
- Revisado en 1440 × 900 (escritorio) y 390 × 844 (móvil).

## Pendiente de probar en dispositivo físico

- Instalación como app en iPhone/iPad (Safari) y en Android (Chrome).
- Sensación del arrastre táctil y del pincel de maquillaje en pantallas pequeñas.
