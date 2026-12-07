# Prendas y accesorios premium

Rama de trabajo: `premium-art-clothing`, creada desde `main` después de fusionar el PR #11 (cabello) y el PR #9 (base oficial). Se mantiene abierta para incorporar las prendas y accesorios restantes; cada entrega se añade como commit propio.

## Base y reglas

- Las prendas se dibujan sobre la [base oficial de personajes](BASE_PERSONAJES.md): cuatro cuerpos premium con la ropa interior integrada, los diez peinados aprobados ([PEINADOS_PREMIUM.md](PEINADOS_PREMIUM.md)) y el encuadre móvil ([INTERFAZ_ENCUADRE_MOVIL.md](INTERFAZ_ENCUADRE_MOVIL.md)).
- Cada prenda es una capa a color RGBA de 1600 × 4000 px en la ruta `assets-premium/items/<id>.webp`, compartida por las cuatro muñecas (silueta común). Se conservan sus identificadores, nombres, precios, categorías, ranura y orden de profundidad del catálogo.
- No se genera arte provisional nuevo ni se modifican personajes, peinados, máscaras, motor o mecánicas.
- Pendiente acordado desde la base: el centro del sostén asomaba en los escotes en V profundos de Mini Disco Glitter y Top Chrome Liquid. **Top Chrome Liquid: resuelto en su versión premium (lote 02).** Mini Disco Glitter sigue pendiente.

## Registro

| Prenda | Archivo | SHA-256 | Recuadro útil | Estado |
|---|---|---|---|---|
| Cami Butterfly Noir (`top-butterfly-cami`, Blusas, 120, capa `top`) | `items/top-butterfly-cami.webp` (refinamiento 1) | `ec87a63eba210b71e685b4223f7da5438a2ea9c20759c2c6996fab2fdfa6d6ae` | x 535–1066, y 1545–1919 | Aprobado (6 dic 2026) |
| Cami Heart Candy (`top-heart-cami`, Blusas, 110, capa `top`) | `items/top-heart-cami.webp` (refinamiento 1) | `f9c84504a5e7c7ac6c019e1705bcf19feafbe992cb26c2bc5132680fa4a1de1f` | x 533–1067, y 1545–1906 | Aprobado (6 dic 2026) |
| Tank Rock Star (`top-star-tank`, Blusas, 100) | `items/top-star-tank.webp` (refinamiento 1) | `bf312ede27b1435289df1b6b7bb29250c058368d4509bfe89fd8df6894ec0921` | x 559–1041, y 1542–1966 | Pendiente de aprobación visual |
| Corset Leopardo (`top-leopard-corset`, Blusas, 160) | `items/top-leopard-corset.webp` (refinamiento 1) | `507302719417252d216d27046d7ccc00656eec8d3687a07fd91a470e2f82c1ff` | x 559–1041, y 1550–2011 | Pendiente de aprobación visual |
| Baby Tee Glitter (`top-baby-tee`, Blusas, 90) | `items/top-baby-tee.webp` | `d3e7b7a3d6a4836250c2173ac63e6400b682f1815d058afd78f85ec8a8c091fa` | x 464–1137, y 1505–1976 | Aprobado (6 dic 2026) |
| Top Lila Puff (`top-lilac-puff`, Blusas, 130) | `items/top-lilac-puff.webp` | `922eb9b3588eb946b8bfaef8e7277a6a72c693a3106568bcb6f6b500ebd8ca02` | x 450–1151, y 1550–1971 | Aprobado (6 dic 2026) |
| Top Chrome Liquid (`top-chrome-halter`, Blusas, 180) | `items/top-chrome-halter.webp` (refinamiento 1) | `4b1df01987437e96cd6a47bef636a806bf636d039cfa964a0392df6fdc4e2714` | x 558–1043, y 1425–1971 | Pendiente de aprobación visual |
| Crop Tejido Rosé (`top-knit-long`, Blusas, 140) | `items/top-knit-long.webp` | `b3794bb18ce4a62e13e6643f622d2a5585ede7aecf95875bfb1ea06ab002c064` | x 410–1190, y 1530–2501 | Aprobado (6 dic 2026) |

## Piloto 01 — blusas (paquete `DOLLITUDE_ROPA_PILOTO.zip`, 6 dic 2026)

**Estado:** Cami Butterfly Noir y Cami Heart Candy aprobadas el 6 de diciembre de 2026 con el refinamiento 1.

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

## Lote 02 — seis blusas (paquete `DOLLITUDE_BLUSAS_LOTE_02.zip`, 6 dic 2026)

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA y las cajas alfa de las seis capas coinciden con su `validacion.json`. Las dos camis aprobadas, los personajes, los peinados y las máscaras no cambiaron (85 de 85 huellas iguales). Catálogo sin cambios.

**Verificado:**
- Ajuste: las seis siguen el torso, las axilas, los hombros y la cintura de las cuatro muñecas (las cuatro comparten el mismo alfa de cuerpo).
- Texturas y costuras continuas, sin bandas ni cortes; sin huecos indebidos: las únicas zonas cerradas transparentes son, en el corset, el espacio entre cada tirante y el borde de la copa (x 584–639 y 961–1017, y 1558–1641) y, en el halter, la abertura entre el collar y el escote (x 648–950, y 1463–1681), ambas propias del diseño.
- Crop Tejido Rosé: las mangas largas se unen a los hombros sin costura visible y terminan en puños limpios a la altura de la muñeca. Bajo las chaquetas, las mangas quedan ocultas sin solaparse.
- Top Lila Puff: mangas abullonadas con volumen y frunce, simétricas, sin cortes en el hombro.
- Top Chrome Liquid: el escote en V con collar halter cubre por completo el sostén en las cuatro muñecas (resuelve el pendiente acordado para esta prenda). El collar rodea el cuello por diseño.
- Baby Tee Glitter: mangas cortas y cuello redondo limpios. Es algo más rosa que el color del catálogo, como indica el paquete.
- Compatibilidad: chaquetas, pantalones, faldas, bolsos, cinturones y los diez peinados, sin choques.
- Juego (celular y escritorio): miniaturas premium en tienda y vestidor; probador con la versión premium; compra de las cuatro blusas que no vienen en el kit inicial; inventario, toque y arrastre en las cuatro muñecas; el conjunto se conserva al recargar; sin desplazamiento vertical ni errores en la consola.

**Estado:** Baby Tee Glitter, Top Lila Puff y Crop Tejido Rosé aprobadas el 6 de diciembre de 2026, con sus diseños y colores actuales.

**Defectos (corregidos en el refinamiento 1; captura `lote-02/03_defectos`), coordenadas en el lienzo de 1600 × 4000:**
- **Tank Rock Star — tirantes:** la parte superior de los dos tirantes termina en un corte recto que sobresale del hombro y se ve sobre el cabello o el fondo: x 584–609 (izquierdo) y x 988–1017 (derecho), y 1540–1562. Corrección sugerida: redondear la punta del tirante siguiendo la curva del hombro o prolongarla por detrás del hombro.
- **Tank Rock Star, Corset Leopardo y Top Chrome Liquid — franja derecha:** el costado derecho sobresale 1–2 px del torso en la cintura: x 958–1041, y 1700–1960 (tank 259 px, corset 289 px, chrome 260 px). El costado izquierdo es correcto. Casi imperceptible en el juego.

Capturas: `docs/capturas/prendas-lote-02/` (incluye la comparativa de las ocho blusas premium sobre las cuatro muñecas).

### Refinamiento 1 — tirantes del tank y costados derechos (paquete `DOLLITUDE_BLUSAS_LOTE_02_REFINADAS.zip`)

| Archivo | SHA-256 original (verificado en la rama) | SHA-256 nuevo (verificado en el paquete) |
|---|---|---|
| `top-star-tank.webp` | `18505d59d1bbcdc52aea229a090def56d9494b589244dab9b95f580c24176c0d` | `bf312ede27b1435289df1b6b7bb29250c058368d4509bfe89fd8df6894ec0921` |
| `top-leopard-corset.webp` | `e00497f4c556c202a7b4ead9f1b25ff7fe80cb378f3865e106998c45347ce7be` | `507302719417252d216d27046d7ccc00656eec8d3687a07fd91a470e2f82c1ff` |
| `top-chrome-halter.webp` | `079844c7a02f867791eb10bd6d1a5b09662eff33bbef9845261bb296a7529e77` | `4b1df01987437e96cd6a47bef636a806bf636d039cfa964a0392df6fdc4e2714` |

- Solo se recortó el alfa: ningún píxel que sigue visible cambió de color y ninguno ganó opacidad. Zonas modificadas: tank x 581–1041, y 1540–1964 (2057 px); corset x 942–1041, y 1700–2009 (1186 px); chrome x 956–1041, y 1700–1967 (983 px). Escote, área central, texturas y anclajes sin cambios.
- Píxeles opacos (alfa > 128) fuera del cuerpo: tank 748 → **0**; corset 303 → **0**; chrome 264 → **4** (x 1041, y 1681–1684, a 1 px del contorno, imperceptibles). El collar del halter queda fuera de esta cuenta porque rodea el cuello por diseño.
- Los únicos píxeles con algo de alfa fuera del cuerpo son el antialias del borde, a 1 px como máximo del contorno.
- Tank Rock Star: las puntas de los tirantes ahora son redondeadas y siguen la curva del hombro.
- Verificado en el juego: la ropa interior no asoma; costuras y texturas continuas; compatibles con las cuatro muñecas, los diez peinados, chaquetas y accesorios; tienda, probador, compra, vestidor (inventario, toque, arrastre, recarga) correctos en celular y escritorio, sin desplazamiento vertical ni errores en la consola.

Capturas: `docs/capturas/prendas-lote-02/refinamiento-1/`.
