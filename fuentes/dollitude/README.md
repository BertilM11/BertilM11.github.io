# DOLLITUDE · Fashion Studio

Juego personal de moda con estética glam Y2K: **vestidor**, **estudio de maquillaje** y **centro de compras** para cuatro muñecas fashion originales (Nina, Lia, Vera y Sofi).

- React 19 + TypeScript + Vite, PWA instalable (iOS, Android y escritorio).
- Funciona sin conexión después de la primera carga (service worker de Workbox).
- Partida guardada automáticamente en el dispositivo con IndexedDB.
- Sin cuentas, servidores, anuncios ni compras con dinero real (moneda virtual ilimitada).
- Personajes y gráficos propios: no usa recursos de ninguna marca.

Versión publicada: https://bertilm11.github.io/dollitude/

## Requisitos

- Node.js 20 o superior y npm.

## Cómo ejecutarlo

```bash
npm install          # instala dependencias
npm run dev          # servidor de desarrollo en http://localhost:5173
npm test             # pruebas funcionales (Vitest + Testing Library)
npm run lint         # análisis estático (oxlint)
npm run typecheck    # comprobación de TypeScript
npm run build        # compilación de producción en dist/
npm run preview      # sirve dist/ para probarla
```

### Publicar en la página personal (GitHub Pages)

El juego vive en la subcarpeta `/dollitude/` del sitio `BertilM11.github.io`:

```bash
npm run publish:site   # compila con base /dollitude/ y copia dist/ a ../../dollitude/
```

Luego se sube el cambio del repositorio del sitio con una rama y un pull request.

## Estructura

```
assets-premium/  recursos gráficos finales (PNG/WebP) que activan el arte premium
scripts/         generador del inventario de recursos
src/
  engine/      motor por capas: registro premium, máscaras, teñido, profundidad y respaldo vectorial
  data/        catálogo: personajes, prendas, peinados, maquillaje y tipos
  state/       reductor puro del juego + persistencia en IndexedDB
  screens/     pantallas: portada, inicio, personajes, vestidor, maquillaje, compras, favoritos, configuración
  components/  interfaz reutilizable (iconos, modales, miniaturas, arrastrar y soltar)
  audio/       efectos de sonido sintetizados con Web Audio
tests/         pruebas funcionales
docs/          documentación técnica
```

**V2 (rediseño visual):** el motor ya usa recursos PNG/WebP premium que se colocan en `assets-premium/`; mientras falten, se ve el arte vectorial provisional. Inventario exacto en [ASSETS_REQUIRED.md](ASSETS_REQUIRED.md) (`npm run assets:inventory`). Cambios en [CHANGELOG.md](CHANGELOG.md).

Base oficial de personajes del arte premium (revisión 1, las cuatro muñecas): [docs/BASE_PERSONAJES.md](docs/BASE_PERSONAJES.md).

Más detalles en [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md), [docs/PRUEBAS.md](docs/PRUEBAS.md) y [ASSETS_REQUIRED.md](ASSETS_REQUIRED.md).

## Referencias visuales

Las imágenes de referencia de dirección artística **no** forman parte del repositorio (ver `.gitignore`: carpetas `referencias/` y `references/`). Ninguna imagen de referencia se usa como personaje o interfaz del juego.
