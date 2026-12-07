# Base oficial de personajes (arte premium) — Revisión 1

**Base vigente:** Revisión 1, aprobada y fusionada con el PR #10 (6 de diciembre de 2026). Incluye a las cuatro muñecas premium (Nina, Lia, Vera y Sofi) con las cabezas refinadas: unión oreja-mejilla suavizada y banda horizontal eliminada. Detalle del cambio en [`REVISIONES_ARTE.md`](REVISIONES_ARTE.md).

**Historial:**
- Versión original de Nina: aprobada en el PR #8. Su respaldo inmutable es la rama `base/nina-premium-v1` (commit `2facdcd`), que se conserva sin cambios. Su cabeza original tenía la huella `741ef0198424edee`.
- Revisión 1: sustituye solo las cuatro cabezas. Cuerpos, manos, máscaras, tonos de piel y proporciones no cambiaron.

Nina es la **referencia oficial** de la que derivan Lia, Vera y Sofi, y de la que deben partir los peinados, prendas y accesorios premium. Sus recursos fijan la pose, las proporciones, el lienzo y la alineación que deben respetar todas las muñecas y prendas premium. No se modifican sin una aprobación visual nueva.

## Qué hereda cada muñeca de Nina

- **Lienzo:** 1600 × 4000 px, WebP RGBA, alineado como `characters/nina/body.webp`.
- **Cuerpo:** la misma silueta, pose y posición de manos y pies que Nina, porque las prendas son compartidas. Cambian solo el tono de piel y los rasgos. El sostén va sin tirantes y está integrado en el cuerpo.
- **Cabeza:** el mismo tamaño y posición de cráneo, cuello, orejas, ojos y boca. El delineado y el brillo de labios base vienen incorporados, como en Nina.
- **Manos y uñas:** las mismas posiciones de dedos. `nails-mask.webp` marca 10 uñas en escala de grises sobre negro.
- **Máscaras faciales:** las 12 de `masks/<personaje>/`, trazadas sobre su propia cabeza y con los mismos nombres que las de Nina.
- **Pelo:** gris neutro con luces y sombras (el motor lo tiñe). `hair/waves-long` es compartido y ya está validado en las cuatro muñecas.

## Recursos de referencia de Nina

| Archivo | Tamaño | Modo | SHA-256 (16) |
|---|---|---|---|
| `assets-premium/characters/nina/body.webp` | 1600×4000 | RGBA | `1f4f9357d273875f` |
| `assets-premium/characters/nina/hands.webp` | 1600×4000 | RGBA | `91b117f81457d605` |
| `assets-premium/characters/nina/head.webp` (revisión 1) | 1600×4000 | RGBA | `486d5aecd4ad8424` |
| `assets-premium/characters/nina/nails-mask.webp` | 1600×4000 | RGB | `d7c971dcf7ad4f8d` |
| `assets-premium/hair/waves-long/back.webp` | 1600×4000 | RGBA | `0e61d0e97cdeb50a` |
| `assets-premium/hair/waves-long/front.webp` | 1600×4000 | RGBA | `4c53d784797f6d50` |
| `assets-premium/masks/nina/blush.webp` | 1600×4000 | RGB | `3a0d0173f697f9d4` |
| `assets-premium/masks/nina/brows.webp` | 1600×4000 | RGB | `e0bb7c34f153b83d` |
| `assets-premium/masks/nina/eyeliner-cat.webp` | 1600×4000 | RGB | `e3d10b825f79fb5d` |
| `assets-premium/masks/nina/eyeliner-smoky.webp` | 1600×4000 | RGB | `0125f7845763486e` |
| `assets-premium/masks/nina/eyeliner-wing.webp` | 1600×4000 | RGB | `eee20ba862156b14` |
| `assets-premium/masks/nina/eyeshadow.webp` | 1600×4000 | RGB | `fb9c654d559c0de7` |
| `assets-premium/masks/nina/gloss.webp` | 1600×4000 | RGB | `95758e95295ea46a` |
| `assets-premium/masks/nina/highlighter.webp` | 1600×4000 | RGB | `d7c169812379b8f1` |
| `assets-premium/masks/nina/lashes-drama.webp` | 1600×4000 | RGB | `01a4e79b5c00917f` |
| `assets-premium/masks/nina/lashes-natural.webp` | 1600×4000 | RGB | `acd3285f9cef065a` |
| `assets-premium/masks/nina/lashes-volume.webp` | 1600×4000 | RGB | `a9a7b6a9601330f3` |
| `assets-premium/masks/nina/lips.webp` | 1600×4000 | RGB | `595b95965e7be403` |

## Lia, Vera y Sofi (revisión 1)

Las máscaras faciales (`masks/<personaje>/`) de las tres son las aprobadas en el PR #10 y no cambiaron. La máscara de uñas es la misma de Nina (`d7c971dcf7ad4f8d`).

| Personaje | `body.webp` | `head.webp` (revisión 1) | `hands.webp` |
|---|---|---|---|
| Lia | `f9fe121b93049341` | `e76cdec711e53cb0` | `43fe928560dc0470` |
| Vera | `75dec373875c022f` | `9cb483e50d91bd19` | `1d26722e33683530` |
| Sofi | `9b97c006bcd6ee47` | `9a9f419527d95838` | `6279f6d9068ce353` |

Las huellas son los primeros 16 caracteres del SHA-256. Para comprobarlas: `sha256sum assets-premium/characters/*/*.webp`.

## Peinados y encuadre (aprobados el 6 de diciembre de 2026, PR #11)

Desde el PR #11, la base oficial incluye también:

- **Los diez peinados premium** del catálogo inicial: `waves-long`, `ponytail-high`, `straight-long`, `curls-long` (capa delantera refinada), `bob`, `bangs-long`, `space-buns` (refinamiento 1), `braids-twin`, `half-up` (con sus aberturas naturales entre ondas) y `sleek-bun` (solo capa delantera). Huellas y revisiones: [`PEINADOS_PREMIUM.md`](PEINADOS_PREMIUM.md).
- **El encuadre móvil dinámico** del vestidor para peinados altos: [`INTERFAZ_ENCUADRE_MOVIL.md`](INTERFAZ_ENCUADRE_MOVIL.md).
- **Ropa interior:** la incorporan los cuerpos premium; la capa genérica `characters/base/underwear` figura como «No aplica» en el inventario.
- **Aretes:** se conserva el orden de capas actual (los aretes van debajo del cabello delantero); no todos se ven con todos los peinados.

## Reglas de la base

- No se modifican tonos de piel, proporciones, el motor ni las máscaras de maquillaje sin una aprobación visual nueva.
- Las prendas y accesorios premium se ajustan a esta base y se prueban en las cuatro muñecas y con los diez peinados.
- No se modifican los peinados aprobados ni el encuadre móvil sin una aprobación visual nueva.
- Cualquier cambio futuro de un recurso base se registra como una revisión nueva en `REVISIONES_ARTE.md`, sin tocar `base/nina-premium-v1`.

## Pendiente acordado

- El centro del sostén asoma levemente en los escotes en V de Mini Disco Glitter y Top Chrome Liquid. Se corregirá cuando esas prendas pasen a sus versiones premium.
