# DANITUDE — Fashion Studio

> Antes **DOLLITUDE** (hasta 1.0.2). Desde 1.1.0 el juego se llama DANITUDE — Fashion Studio; la dirección (`/dollitude/`), el nombre del paquete y las claves de guardado no cambian, para conservar las instalaciones y las partidas.

Juego personal de moda con estética glam Y2K: **vestidor**, **estudio de maquillaje** y **centro de compras** para cuatro muñecas fashion originales (Darlin, Lia, Daniela y Kattie).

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
node scripts/webkit-eyes.mjs   # capas de maquillaje de ojos en WebKit (tras npm run build; también en la CI)
npm run preview      # sirve dist/ para probarla
```

### Publicar en la página personal (GitHub Pages)

El juego vive en la subcarpeta `/dollitude/` del sitio `BertilM11.github.io`:

```bash
npm run publish:site   # compila con base /dollitude/ y publica en ../../dollitude/ (conserva los archivos de la versión anterior)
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

## Versiones y respaldos

| Versión | Contenido | Respaldo |
|---|---|---|
| 1.0.0 | Primera edición premium completa | rama `respaldo/dollitude-v1.0.0` |
| 1.0.1 | Compatibilidad móvil (recursos derivados); probada en iPhone físico | rama `respaldo/dollitude-v1.0.1` (estable) |
| 1.0.2 | Actualizaciones fiables del service worker y recuperación automática; publicada, a la espera de la prueba en iPhone físico | rama `respaldo/dollitude-v1.0.2` |

## Edición premium 1.0.0 (base oficial)

La versión **1.0.0**, del 7 de diciembre de 2026, es la **primera edición premium completa** y la base oficial de DOLLITUDE. Etiqueta Git: `dollitude-v1.0.0`.

| Contenido | Cantidad |
|---|---|
| Muñecas (Darlin, Lia, Daniela y Kattie) | 4 |
| Artículos de moda: blusas, pantalones y faldas, vestidos, chaquetas, calzado y accesorios | 58 |
| Peinados premium | 10 |
| Tintes de cabello | 8 |
| Productos de maquillaje (32 faciales y 8 esmaltes) | 40 |
| Escenarios premium (inicio, vestidor, maquillaje, centro comercial y cuatro tiendas) | 8 |
| Recursos premium en `assets-premium/` (155 obligatorios y 3 variantes opcionales) | 158 |

Toda la dirección artística está aprobada. Las huellas SHA-256 de los 158 recursos están en [docs/RECURSOS_PREMIUM_SHA256.txt](docs/RECURSOS_PREMIUM_SHA256.txt); para comprobarlas, ejecuta `sha256sum -c docs/RECURSOS_PREMIUM_SHA256.txt` desde esta carpeta. El informe del cierre está en [docs/REVISION_FINAL_1.0.0.md](docs/REVISION_FINAL_1.0.0.md).

El motor dibuja los recursos PNG/WebP de `assets-premium/` por capas. Si falta alguno, usa el arte vectorial provisional como respaldo. Inventario exacto en [ASSETS_REQUIRED.md](ASSETS_REQUIRED.md) (`npm run assets:inventory`). Cambios en [CHANGELOG.md](CHANGELOG.md).

### Móviles (1.0.1): recursos derivados y perfiles de calidad

En iPhone y iPad, WebKit cierra la pestaña si las imágenes decodificadas superan su límite de memoria. Cada capa original de 1600 × 4000 ocupa 24,4 MiB en RGBA. Por eso el juego usa **recursos derivados**, generados a partir de los originales, que no se modifican nunca:

```bash
npm run assets:derive   # recortes, variantes al 40 %, primeros planos y miniaturas → assets-derived/
npm run assets:splash   # muñecas de la portada prerenderizadas (requiere: npx playwright install chromium)
```

- **Perfil «móvil»** (pantallas táctiles): capas ligeras para el cuerpo entero y recortes a resolución original para los primeros planos de rostro y manos.
- **Perfil «escritorio»:** los originales, sin cambios.
- Para probar un perfil concreto: `?perfil=movil` o `?perfil=escritorio`.
- `assets-derived/MANIFEST.json` registra el original y la huella de cada derivado.

Detalles y mediciones en [docs/MOVIL_1.0.1.md](docs/MOVIL_1.0.1.md). Actualizaciones del service worker y recuperación automática (1.0.2): [docs/ACTUALIZACIONES_1.0.2.md](docs/ACTUALIZACIONES_1.0.2.md).

### Documentación del arte y de la interfaz

- Personajes: [docs/BASE_PERSONAJES.md](docs/BASE_PERSONAJES.md), [docs/REVISIONES_ARTE.md](docs/REVISIONES_ARTE.md)
- Peinados: [docs/PEINADOS_PREMIUM.md](docs/PEINADOS_PREMIUM.md)
- Prendas y accesorios: [docs/PRENDAS_PREMIUM.md](docs/PRENDAS_PREMIUM.md), [docs/VARIANTES_CINTURON_BABYDOLL.md](docs/VARIANTES_CINTURON_BABYDOLL.md)
- Uñas: [docs/UNAS_PREMIUM.md](docs/UNAS_PREMIUM.md), [docs/UNAS_INTENSIDAD_PROBADOR.md](docs/UNAS_INTENSIDAD_PROBADOR.md)
- Escenarios: [docs/ESCENARIOS_PREMIUM.md](docs/ESCENARIOS_PREMIUM.md)
- Ajustes de interfaz aprobados:
  - [encuadre móvil](docs/INTERFAZ_ENCUADRE_MOVIL.md)
  - [logotipo de inicio](docs/INTERFAZ_ESCENARIO_INICIO.md)
  - [texto de ayuda del maquillaje](docs/INTERFAZ_ESCENARIO_MAQUILLAJE.md)
  - [descripciones del centro comercial](docs/INTERFAZ_DESCRIPCIONES_CENTRO_COMERCIAL.md)
  - [pestañas activas](docs/INTERFAZ_PESTANAS_ACTIVAS.md)

Más detalles en [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md), [docs/PRUEBAS.md](docs/PRUEBAS.md) y [ASSETS_REQUIRED.md](ASSETS_REQUIRED.md).

## Referencias visuales

Las imágenes de referencia de dirección artística **no** forman parte del repositorio (ver `.gitignore`: carpetas `referencias/` y `references/`). Ninguna imagen de referencia se usa como personaje o interfaz del juego.

## Nombres de las muñecas (desde 1.1.3)

Solo cambian los nombres visibles; los identificadores internos, el arte y los conjuntos son los mismos.

| Identificador interno | Nombre visible |
| --- | --- |
| `nina` | Darlin |
| `lia` | Lia |
| `vera` | Daniela |
| `sofi` | Kattie |

Por eso las carpetas de recursos siguen llamándose `nina/`, `vera/` y `sofi/`. Historial: en 1.1.0 vera pasó a llamarse Sophie y sofi, Darlin; en 1.1.3, nina pasó a Darlin, Sophie a Daniela y Darlin (sofi) a Kattie.
