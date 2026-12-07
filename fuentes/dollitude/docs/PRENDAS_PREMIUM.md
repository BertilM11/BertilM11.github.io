# Prendas y accesorios premium

Rama de trabajo: `premium-art-clothing`, creada desde `main` después de fusionar el PR #11 (cabello) y el PR #9 (base oficial). Se mantiene abierta para incorporar las prendas y accesorios restantes; cada entrega se añade como commit propio.

## Base y reglas

- Las prendas se dibujan sobre la [base oficial de personajes](BASE_PERSONAJES.md): cuatro cuerpos premium con la ropa interior integrada, los diez peinados aprobados ([PEINADOS_PREMIUM.md](PEINADOS_PREMIUM.md)) y el encuadre móvil ([INTERFAZ_ENCUADRE_MOVIL.md](INTERFAZ_ENCUADRE_MOVIL.md)).
- Cada prenda es una capa a color RGBA de 1600 × 4000 px en la ruta `assets-premium/items/<id>.webp`, compartida por las cuatro muñecas (silueta común). Se conservan sus identificadores, nombres, precios, categorías, ranura y orden de profundidad del catálogo.
- No se genera arte provisional nuevo ni se modifican personajes, peinados, máscaras, motor o mecánicas.
- Pendiente acordado desde la base: el centro del sostén asoma en los escotes en V profundos de Mini Disco Glitter y Top Chrome Liquid; se revisará cuando lleguen sus versiones premium.

## Registro

| Prenda | Archivo | SHA-256 | Recuadro útil | Estado |
|---|---|---|---|---|
| Cami Butterfly Noir (`top-butterfly-cami`, Blusas, 120, capa `top`) | `items/top-butterfly-cami.webp` (refinamiento 1) | `ec87a63eba210b71e685b4223f7da5438a2ea9c20759c2c6996fab2fdfa6d6ae` | x 535–1066, y 1545–1919 | Pendiente de aprobación visual |
| Cami Heart Candy (`top-heart-cami`, Blusas, 110, capa `top`) | `items/top-heart-cami.webp` (refinamiento 1) | `f9c84504a5e7c7ac6c019e1705bcf19feafbe992cb26c2bc5132680fa4a1de1f` | x 533–1067, y 1545–1906 | Pendiente de aprobación visual |

## Piloto 01 — blusas (paquete `DOLLITUDE_ROPA_PILOTO.zip`, 6 dic 2026)

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA y los recuadros coinciden con su `validacion.json`. Personajes, peinados y máscaras sin cambios (verificado con SHA-256). Catálogo sin cambios: mismos identificadores, precios, categoría y profundidad.

**Verificado:**
- Ajuste: ambas blusas siguen el busto y la cintura de los cuerpos premium de las cuatro muñecas; los motivos (mariposa y corazón) quedan centrados.
- Ropa interior: no asoma en ninguna muñeca; el escote cubre por completo el sostén integrado.
- Escote y tirantes: escote corazón con borde limpio y tirantes dobles finos, sin cortes ni bordes duros.
- Compatibilidad: chaquetas (las cinco), pantalones, faldas, bolsos y cinturones se superponen en el orden correcto; la blusa queda bajo la chaqueta y sobre la cintura del pantalón o la falda.
- Diez peinados: sin choques; los peinados largos caen por detrás o por delante según su capa.
- Miniaturas: la tienda y el vestidor usan la capa premium recortada.
- Tienda y probador: ambas aparecen como «Tuyo» y el probador muestra la versión premium con «Ya está en tu inventario» (son las prendas iniciales de Nina y Lia, así que no se pueden volver a comprar). El flujo de compra se verificó comprando otra prenda con las blusas puestas.
- Vestidor: inventario, selección por toque y arrastre al escenario funcionan con las cuatro muñecas; el conjunto se conserva al recargar.
- Encuadre: sin desplazamiento vertical en celular (390 × 844) ni en escritorio (1440 × 900).

**Defecto menor (corregido en el refinamiento 1):** los costados de la prenda sobresalen entre 12 y 17 px más allá del contorno del torso. En las esquinas superiores, la prenda cubre la cara interna del brazo junto a la axila; más abajo asoma ligeramente sobre la cintura. Coordenadas en el lienzo de 1600 × 4000 (captura `03_defecto_costados`):
- `top-butterfly-cami.webp`: izquierda x 545–620, derecha x 978–1054, y 1678–1903 (6446 px).
- `top-heart-cami.webp`: izquierda x 543–617, derecha x 982–1055, y 1678–1894 (6825 px).
- Corrección sugerida: recortar los costados al contorno del torso del cuerpo premium (el borde del hueco entre brazo y torso), sin tocar el escote, los tirantes ni el motivo.
- En el juego, el exceso equivale a ≈ 1 px en un celular; se nota sobre todo en primeros planos.

Capturas: `docs/capturas/prendas-piloto-01/`.

### Refinamiento 1 — costados ajustados al torso (paquete `DOLLITUDE_BLUSAS_REFINADAS.zip`)

| Archivo | SHA-256 original (verificado en la rama) | SHA-256 nuevo (verificado en el paquete) |
|---|---|---|
| `top-butterfly-cami.webp` | `f7fc15026462baf3ad3f5ad1bf54ca497667f7d86b2d21a3aed35028b7a8d6dc` | `ec87a63eba210b71e685b4223f7da5438a2ea9c20759c2c6996fab2fdfa6d6ae` |
| `top-heart-cami.webp` | `78cefd125544f2696e3f89c45696598e85c26d1ce59e7df2556576d23db1b81d` | `f9c84504a5e7c7ac6c019e1705bcf19feafbe992cb26c2bc5132680fa4a1de1f` |

- Solo cambian los paneles laterales: los cambios visibles empiezan en y = 1660 (x 535–1065 / 533–1066). Tirantes, escote y bordados quedan iguales.
- Píxeles fuera del torso (alfa > 128, mismo método de la revisión anterior, válido para las cuatro muñecas porque sus cuerpos tienen el mismo alfa): butterfly 6446 → **0**; heart 6825 → **0**. A y = 1680 la prenda ocupa x 558–1041 y a y = 1880, x 612–987, dentro del torso.
- Sin huecos nuevos: las únicas zonas cerradas transparentes son el espacio entre los dos hilos de cada tirante doble, iguales a la versión anterior.
- Verificado en el juego: axilas despejadas y cintura ajustada en las cuatro muñecas; costuras y textura continuas hasta el borde; la ropa interior no asoma; compatibles con las cinco chaquetas, bolsos y cinturones; miniaturas, probador, vestidor (toque, arrastre, inventario, recarga) y compra correctos en celular y escritorio, sin desplazamiento vertical ni errores en la consola.

Capturas: `docs/capturas/prendas-piloto-01/refinamiento-1/`.
