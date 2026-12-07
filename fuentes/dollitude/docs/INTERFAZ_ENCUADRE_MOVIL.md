# Cambio de interfaz: encuadre móvil para peinados altos

Autorizado el 6 de diciembre de 2026. **Aprobado** el mismo día tras la revisión visual. Es un cambio de interfaz independiente de los recursos de arte: no modifica el motor de la muñeca (`src/engine/`), los personajes, las máscaras ni los peinados.

## Problema

En celular, la barra de prendas equipadas del vestidor flota sobre la parte superior del escenario. Los peinados normales empiezan a la altura de la coronilla (y ≈ 60–67 del lienzo de 1000) y apenas la rozan. La coleta alta (y ≈ 3,5) y los space buns (y ≈ 33,5) suben más y quedaban ocultos detrás de la barra.

No se puede bajar la muñeca: los pies ya están en el borde inferior del escenario, junto a los controles «Quitar todo» y «Restablecer».

## Solución

Solo en el vestidor, solo en el diseño móvil (ancho ≤ 860 px) y solo cuando la barra está visible, la muñeca se reduce ligeramente **con el origen en los pies**:

1. `useHairTop` mide el punto más alto del peinado premium leyendo el canal alfa de sus capas sobre una copia reducida (80 × 200). El resultado se guarda en caché por archivo. Los peinados nuevos se miden solos, sin tablas que mantener.
2. `useDollFit` calcula el factor de escala con la geometría real del escenario. Solo cuentan los botones de la barra que quedan encima de la cabeza (en pantallas estrechas la barra pasa a dos filas y la segunda queda a un lado).
3. El escenario recibe `--doll-fit` y `--doll-origin`, y `.stage-doll` aplica `transform: scale(var(--doll-fit, 1))` con una transición de 0,25 s (sin transición si el jugador pidió reducir el movimiento).

Reglas:

- Peinados normales (punto más alto en y ≥ 55): **sin cambios de tamaño**.
- Peinados altos: el punto más alto queda 4 px por debajo de la barra.
- La reducción nunca baja del 85 % (`MIN_FIT`). La muñeca nunca se amplía.
- Los pies no se mueven, así que el calzado, el catálogo, los controles y la ausencia de desplazamiento vertical se conservan.
- Escritorio, probador de la tienda y estudio de maquillaje: sin cambios.
- Peinados sin capas premium (vectoriales): sin ajuste.

## Archivos

- `src/components/useDollFit.ts` (nuevo): `useHairTop`, `useDollFit`, `fitFactor` y constantes.
- `src/components/Stage.tsx`: acepta `ref` y `style`.
- `src/screens/Wardrobe.tsx`: conecta los dos hooks al escenario.
- `src/styles/game.css`: regla de `.stage-doll` con las variables.
- `tests/doll-fit.test.ts` (nuevo): 4 pruebas del cálculo.

## Medidas (escenario del vestidor con 8 prendas equipadas)

| Pantalla | Peinado | Factor | Punto más alto del cabello | Fondo de la barra sobre la cabeza |
|---|---|---|---|---|
| 390 × 844 | Ondas, lacio, rizos, bob, flequillo | 1 (sin cambio) | — | — |
| 390 × 844 | Coleta alta | 0,89 | 111 px | 108 px |
| 390 × 844 | Space buns | 0,92 | 112 px | 108 px |
| 390 × 844 | Moño alto sleek | 0,90 | 112 px | 108 px |
| 390 × 844 | Semirecogido, trenzas dobles | 1 (sin cambio) | — | — |
| 430 × 932 | Coleta alta / Space buns | 0,91 / 0,93 | por debajo de la barra | 108 px |
| 360 × 640 | Coleta alta / Space buns / Moño alto sleek | 0,85 (mínimo) | por debajo de la primera fila | — |
| 1440 × 900 | Todos | 1 (sin cambio) | — | — |

En todos los casos: sin desplazamiento vertical, con los pies en la misma posición y con los controles visibles.

**Limitación conocida:** en pantallas muy bajas (360 × 640), la coronilla de los peinados normales sigue rozando la primera fila de la barra, como antes del cambio. Para no reducir las muñecas con peinados normales, no se ajusta.

Capturas: `docs/capturas/interfaz-encuadre-movil/`.
