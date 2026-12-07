# Variantes de cinturón para el Babydoll (aprobadas el 7 de diciembre de 2026)

Rama: `premium-art-belt-babydoll` (PR #13), creada desde `premium-art-clothing` después del lote 07 y llevada después a `main`, una vez fusionado el PR #12. Las variantes y el cambio del motor quedaron aprobados el 7 de diciembre de 2026.

## Problema

Los cinturones premium (`belt-studded`, `belt-brown-gold`) siguen la cadera de la silueta común. Sobre el vuelo del Babydoll (`dress-babydoll`) se ven más estrechos que la falda (x 573–1026 frente a x 520–1082 a la altura del cinturón) y parecen flotar dentro del vestido.

## Recursos

Las dos variantes del paquete `DOLLITUDE_ACCESORIOS_LOTE07.zip` (`variantes-opcionales/babydoll/`) se copiaron sin cambios:

| Archivo | SHA-256 (verificado con `validacion_variantes.json`) | Caja alfa |
|---|---|---|
| `assets-premium/items/variants/dress-babydoll/belt-studded.webp` | `e52c4db5d1675bc7a9382d5454d6cb107b5b323acb8c3d444bce254ddbe05482` | x 525–1076, y 2320–2411 |
| `assets-premium/items/variants/dress-babydoll/belt-brown-gold.webp` | `9b62797c17cc8fcb5df89c9779c1d45d99d349d793d8d39558abcc7b3c552819` | x 525–1076, y 2320–2411 |

Ambas miden 1600 × 4000 y son RGBA. Siguen el contorno del vestido con un margen de 1–2 px (155 px fuera del vestido en total). Los cinturones normales `items/belt-studded.webp` y `items/belt-brown-gold.webp` no se reemplazaron.

## Cambio en el motor (localizado)

1. `src/engine/assets.ts`: nueva clave `K.itemVariant(id, conId)` → `items/variants/<conId>/<id>`.
2. `src/engine/Doll.tsx`: al dibujar la capa del cinturón, si hay un vestido puesto y existe `items/variants/<vestido>/<cinturón>`, se dibuja esa variante; si no, el cinturón normal. Son 6 líneas y un cambio en la línea de la capa `belt`.

No cambian el catálogo, los identificadores, los precios, las categorías, las profundidades (cinturón 70) ni las miniaturas. La tarjeta, el chip de «prendas puestas» y la tienda siguen mostrando el cinturón normal. Como la regla depende de que exista el archivo, hoy solo actúa con `dress-babydoll`.

## Verificación

- 37 pruebas, lint, TypeScript y compilación correctos.
- Con las nueve prendas inferiores y los otros tres vestidos, cada cinturón da un render **idéntico píxel a píxel** al de la rama `premium-art-clothing` (0 px distintos en 12 de 13 combinaciones). Solo cambia la combinación con el Babydoll.
- Con el Babydoll, las dos variantes cubren el ancho de la falda en las cuatro muñecas, con chaqueta y con bolso.
- Juego (celular y escritorio), con Lia:
  - Al ponerle el Babydoll, la muñeca pasa a usar la variante.
  - Al cambiar a Cinturón Café Oro sigue con su variante, y se conserva al recargar.
  - «Restablecer» vuelve a la falda y al cinturón normal.
  - Sin errores en la consola.

Capturas: `docs/capturas/cinturones-babydoll/`.
