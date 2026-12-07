# Peinados premium

**Estado: los diez peinados del catálogo inicial están aprobados (6 de diciembre de 2026) y forman parte de la base oficial**, junto con los personajes, las máscaras y el encuadre móvil.

Rama de trabajo: `premium-art-hair` (PR #11, fusionado), creada desde `main` después de fusionar el PR #10. Se mantiene abierta hasta completar los diez peinados del catálogo inicial (completo desde el 6 de diciembre de 2026); cada peinado se añade como commit propio.

**Aretes:** se conserva el orden de capas actual (aretes debajo del cabello delantero). No es necesario que todos los aretes se vean con todos los peinados.

Todos los peinados premium son capas en escala de grises de 1600 × 4000 px, compartidas por las cuatro muñecas de la [base oficial de personajes](BASE_PERSONAJES.md). El motor las tiñe con los 8 colores del catálogo.

| Peinado | Capas | SHA-256 (16) | Estado |
|---|---|---|---|
| `waves-long` (ondas largas de lado) | `back.webp`, `front.webp` | `0e61d0e97cdeb50a`, `4c53d784797f6d50` | Aprobado (PR #8) |
| `ponytail-high` (coleta alta voluminosa) | `back.webp`, `front.webp` | `9e34fc007a660e69`, `ea6fb0080a97576f` | Aprobado (6 dic 2026) |
| `straight-long` (lacio largo raya al medio) | `back.webp`, `front.webp` | `416282eee510a233`, `e8acc6bc7837bfd7` | Aprobado (6 dic 2026) |
| `curls-long` (rizos largos con trencitas) | `back.webp`, `front.webp` (refinada) | `32a4af891c44cb60`, `c880bf60ec7c0347` | Aprobado con la capa delantera refinada (6 dic 2026) |
| `bob` (bob pulido) | `back.webp`, `front.webp` | `3637bc41a0b8b8f2`, `0d173c03bf2fb7be` | Aprobado (6 dic 2026) |
| `bangs-long` (flequillo recto largo) | `back.webp`, `front.webp` | `43a27ffcd02f9add`, `22a2767e024f7343` | Aprobado (6 dic 2026) |
| `space-buns` (space buns), refinamiento 1 | `back.webp`, `front.webp` | `fcf3520c90d9f447`, `4661b2c6352cf379` | Aprobado (6 dic 2026) |
| `braids-twin` (trenzas dobles) | `back.webp`, `front.webp` | `b1b3225ca92071a8`, `25bf42da4cb358dc` | Aprobado (6 dic 2026) |
| `half-up` (semirecogido ondulado) | `back.webp`, `front.webp` | `f32b61685a4c1377`, `023777af8fba9e22` | Aprobado (6 dic 2026) |
| `sleek-bun` (moño alto sleek) | `front.webp` (sin capa trasera, según el inventario) | `c19750810f6ba87c` | Aprobado (6 dic 2026) |

## ponytail-high

**Estado:** aprobado el 6 de diciembre de 2026.

**Origen:** paquete `DOLLITUDE_PEINADO_LIA.zip`. Las huellas SHA-256 completas coinciden con su `validacion.json`. Recuadros útiles: trasera x 265–1335, y 5–2670; delantera x 235–1365, y 75–1450.

**Verificado:**
- Coronilla: la capa delantera termina debajo del moño de la trasera sin bordes duros ni zonas con doble opacidad.
- Alineación con los cuatro rostros de la revisión 1: la línea del cabello sigue la frente y no deja huecos en las sienes.
- Ocho tintes: castaño, rubio, negro, espresso, rosa, lila, platinado y cereza mantienen luces y sombras.
- Accesorios: lentes en la cabeza, diadema, pasadores y pinza estrella quedan por encima del cabello; los lentes de corazón no se ven afectados.
- Zonas táctiles: 40 de 40 productos por muñeca en celular (390 × 844) y escritorio (1440 × 900); sin errores en la consola.
- Encuadre: sin desplazamiento vertical en celular ni en escritorio.

**Observaciones (no bloquean):**
- Aretes de estrella: los mechones delanteros los tapan casi por completo (con `waves-long` quedan ocultos del todo). Los aros y las gotas se ven bien.
- Celular: la punta de la coleta pasa por debajo de la barra de prendas equipadas, igual que con la coleta vectorial anterior (captura 09). No se cambió el diseño de la pantalla.

## straight-long

**Estado:** aprobado el 6 de diciembre de 2026.

**Origen:** paquete `DOLLITUDE_PEINADO_VERA.zip`. Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el canal alfa y la escala de grises coinciden con su `validacion.json`. Recuadros útiles: trasera x 190–1410, y 255–2805; delantera x 115–1485, y 263–2520. Es el peinado inicial de Vera. Las capas de `waves-long` y `ponytail-high` no cambiaron (verificado con SHA-256).

**Verificado:**
- Coronilla: la raya al medio es continua y la capa delantera se funde con la trasera sin bordes ni doble opacidad.
- Sienes: el cabello cubre las sienes y la línea del cabello sigue la frente en los cuatro rostros de la revisión 1, sin huecos.
- Ocho tintes: castaño, rubio, negro, espresso, rosa, lila, platinado y cereza mantienen luces y sombras.
- Accesorios: lentes en la cabeza, diadema, pasadores, pinza estrella y lentes de corazón quedan por encima del cabello.
- Zonas táctiles: 40 de 40 productos por muñeca en celular y escritorio, sin errores en la consola.
- Encuadre: sin desplazamiento vertical; la parte superior del cabello queda debajo de la barra de prendas en celular.

**Observaciones (no bloquean):**
- Aretes: con este peinado, los aros dorados y plateados solo muestran el arco delantero sobre la mejilla; las estrellas y las gotas quedan ocultas por completo bajo los mechones (como con `waves-long`). El orden de capas es del motor y no se cambió (captura 05).

## curls-long

**Estado:** dirección artística aprobada el 6 de diciembre de 2026. La capa delantera se refinó después (ver «Refinamiento de la capa delantera»).

**Origen:** paquete `DOLLITUDE_PEINADO_SOFI.zip`. Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el canal alfa y la escala de grises coinciden con su `validacion.json`. Recuadros útiles: trasera x 69–1530, y 238–2786; delantera x 55–1543, y 249–2653. Es el peinado inicial de Sofi. Los peinados anteriores no cambiaron (verificado con SHA-256).

**Verificado:**
- Coronilla y sienes: la raya lateral es limpia y el cabello cubre las sienes en los cuatro rostros, sin huecos.
- Trencitas: las dos caen rectas y simétricas por fuera del rostro, continuas desde la sien hasta la cintura, en las cuatro muñecas.
- Ojos y cejas: el mechón izquierdo no toca la ceja ni el ojo, también con delineado, pestañas y sombras aplicados.
- Ocho tintes: castaño, rubio, negro, espresso, rosa, lila, platinado y cereza mantienen luces, sombras y el trenzado.
- Accesorios: lentes en la cabeza, diadema, pasadores, pinza estrella y lentes de corazón quedan por encima del cabello.
- Zonas táctiles: 40 de 40 productos por muñeca en celular y escritorio, sin errores en la consola.
- Encuadre: el volumen cabe dentro del lienzo (x 14–386 de 400) y no hay desplazamiento vertical en celular ni en escritorio.

**Observaciones (no bloquean):**
- Ropa: por el volumen, la melena tapa las mangas de las chaquetas (se ven como chalecos) y casi todo el bolso. Es el orden de capas actual; no se cambió.
- Aretes: los aros se ven completos por delante; las estrellas y las gotas quedan casi ocultas (orden de capas conservado, según lo acordado).

### Refinamiento de la capa delantera (paquete `DOLLITUDE_PEINADOS_BOB_Y_RIZOS.zip`)

- Solo cambia `front.webp`: SHA-256 anterior `c88da5b04b511f7f…`, nuevo `c880bf60ec7c0347…`; ambos coinciden con `validacion.json`. `back.webp` no cambió.
- La capa delantera es idéntica por encima de y = 1170 (coronilla, raya, sienes y rostro). Desde ahí se estrecha hacia los lados; su cobertura a la altura del torso baja alrededor de la mitad.
- Verificado: las mangas de las chaquetas, los brazos, los brazaletes y los bolsos ahora se ven completos con las cuatro muñecas y los ocho tintes. El paso a la zona ajustada no deja cortes ni bandas a la altura de los hombros. Los ojos y las cejas no cambian. Maquillaje: 40 de 40 productos por muñeca en celular y escritorio.
- Las trencitas siguen siendo continuas desde la sien; por debajo de los hombros quedan más finas y menos marcadas que en la versión anterior (captura `03_trencitas_antes_despues`).
- **Decisión (6 dic 2026):** aprobado así. Se conservan las trencitas actuales y se prioriza la visibilidad de la ropa y los accesorios.

## bob

**Estado:** aprobado el 6 de diciembre de 2026.

**Origen:** paquete `DOLLITUDE_PEINADOS_BOB_Y_RIZOS.zip`. Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el canal alfa y la escala de grises coinciden con su `validacion.json`. Recuadros útiles: trasera x 160–1440, y 245–1650; delantera x 150–1450, y 245–1580. Los peinados anteriores no cambiaron (verificado con SHA-256).

**Verificado:**
- Encaje con las cuatro cabezas: la raya central y la línea del cabello siguen la frente; las puntas curvadas terminan a la altura de los hombros, sin huecos en las sienes.
- Ojos y cejas: completamente visibles en las cuatro muñecas, también con maquillaje aplicado.
- Ocho tintes: mantienen el brillo y las luces del acabado pulido.
- Accesorios: lentes en la cabeza, diadema, pasadores, pinza estrella y lentes de corazón quedan por encima del cabello. Ropa y bolsos se ven completos.
- Aretes: los aros se ven parcialmente; las estrellas y las gotas quedan ocultas (orden de capas conservado, según lo acordado).
- Zonas táctiles: 40 de 40 productos por muñeca en celular y escritorio, sin errores en la consola. Sin desplazamiento vertical.

## bangs-long

**Estado:** aprobado el 6 de diciembre de 2026.

**Origen:** paquete `DOLLITUDE_PEINADO_FLEQUILLO.zip`. Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el canal alfa y la escala de grises coinciden con su `validacion.json`. Recuadros útiles: trasera x 119–1481, y 253–2670; delantera x 121–1481, y 251–2521. Los cinco peinados aprobados no cambiaron (verificado con SHA-256).

**Verificado:**
- Coronilla: la raya central es limpia y el flequillo nace de ella sin bordes ni zonas con doble opacidad.
- Ojos y cejas: el flequillo termina justo encima de las cejas; las puntas laterales rozan apenas el extremo de la ceja. Los ojos se ven completos en las cuatro muñecas, también con sombra, delineado y pestañas aplicados.
- Sienes: la oreja queda por delante de la cortina lateral, sin huecos que dejen ver el fondo.
- Mechones: continuos desde el flequillo hasta las puntas, sin cortes ni bandas.
- Prendas y bolsos: el torso, las mangas, los brazos y los bolsos quedan visibles con seis conjuntos distintos.
- Ocho tintes: castaño, rubio, negro, espresso, rosa, lila, platinado y cereza mantienen luces y sombras.
- Accesorios: lentes en la cabeza, diadema, pasadores y lentes de corazón quedan por encima del cabello. Con este peinado se ven los cuatro tipos de aretes (aros dorados, aros plateados, estrellas y gotas).
- Zonas táctiles: 40 de 40 productos por muñeca en celular y escritorio, sin errores en la consola. Sin desplazamiento vertical.

## space-buns

**Estado:** aprobado el 6 de diciembre de 2026 con el refinamiento 1.

**Origen:** paquete `DOLLITUDE_PEINADO_SPACE_BUNS.zip`. Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el canal alfa y la escala de grises coinciden con su `validacion.json`. Recuadros útiles: trasera x 122–1479, y 130–1326; delantera x 122–1479, y 130–873. Los seis peinados aprobados no cambiaron (verificado con SHA-256).

**Verificado:**
- Moños: simétricos y continuos. El reflejo horizontal del alfa coincide en un 99,7 % (trasera) y 99,2 % (delantera); a y = 200 ocupan x 224–539 y 1061–1377.
- Coronilla: la raya central es limpia y los moños nacen de ella sin cortes.
- Orejas: quedan despejadas y sin restos de la ilustración fuente; el cuello y los hombros quedan libres.
- Aretes: los cuatro tipos (aros dorados, aros plateados, estrellas y gotas) se ven completos en las cuatro muñecas.
- Accesorios de cabeza: diadema, pinza estrella, pasadores, lentes en la cabeza y lentes de corazón quedan por encima del cabello sin chocar con los moños.
- Ocho tintes: mantienen luces y sombras en los moños y en el cabello recogido.
- Zonas táctiles: 40 de 40 productos por muñeca en celular y escritorio, sin errores en la consola. Sin desplazamiento vertical; los moños quedan por debajo de la barra superior en celular.

**Defecto (contorno inferior de las sienes, detrás de las orejas):** visible en los primeros planos de maquillaje; en la vista de cuerpo completo apenas se nota. Coordenadas en el lienzo de 1600 × 4000 (captura `05_defecto_sienes`):
- A. Borde inferior de `front.webp`: x 270–390 y 1180–1330, y 822–858. Termina en línea casi horizontal sobre la capa trasera y se ve como una banda.
- B. Borde exterior recto: x ≈255–285 y 1315–1345, y 585–907.
- C. Corte diagonal de `back.webp`: x 300–390 y 1180–1300, y 906–1024. Contorno recto a 45°.
Corrección sugerida: difuminar el borde inferior de la capa delantera y redondear el contorno trasero alrededor de la oreja, sin tocar los moños ni la coronilla.

### Refinamiento 1 (paquete `DOLLITUDE_SPACE_BUNS_REFINADO.zip`)

| Capa | SHA-256 original (verificado en la rama) | SHA-256 nuevo (verificado en el paquete) |
|---|---|---|
| `back.webp` | `f0c6d63d6c528c5e8f3c7b11603d0042a48edf67fd3ce9c484729c20a18525a0` | `fcf3520c90d9f447a269979ca4eb53d1508362b223ed877d620d72a2083dd92b` |
| `front.webp` | `aec25bf0efdfd06ce909fa684d37adedb55b12649e810d2df7528c29d187648d` | `4661b2c6352cf3797b63cb94f27991637e22112fb81233a2ec75c636494566a0` |

- Ambas capas son idénticas por encima de y = 675: coronilla y moños sin cambios. Cambios visibles solo en x 265–1335, y 676–1145 (trasera) y x 262–1339, y 758–872 (delantera).
- Verificado: la banda horizontal (A) desapareció; el borde exterior (B) y el corte diagonal (C) ahora son un contorno redondeado alrededor de la oreja. La transición entre las capas es continua.
- Sin huecos ni transparencias artificiales: los únicos píxeles sueltos son los mismos 15 (trasera) y 4 (delantera) que ya había fuera de la zona reparada.
- Se ven los cuatro tipos de aretes en las cuatro muñecas; los ocho tintes, diademas, lentes y pasadores siguen bien.
- Zonas táctiles: 40 de 40 productos por muñeca en celular y escritorio, sin errores en la consola.

## braids-twin

**Estado:** aprobado el 6 de diciembre de 2026.

**Origen:** paquete `DOLLITUDE_PEINADO_TRENZAS.zip`. Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el canal alfa y la escala de grises coinciden con su `validacion.json`. Recuadros útiles: trasera x 230–1370, y 260–1260 (casquete corto); delantera x 210–1390, y 260–2130 (trenzas y mechones). Los siete peinados aprobados no cambiaron (verificado con SHA-256).

**Verificado:**
- Trenzas: simétricas (el reflejo del alfa coincide en un 98,4 % en la trasera y un 95,2 % en la delantera) y continuas desde la nuca hasta las puntas, con las ligas a la misma altura.
- Coronilla y raya central limpias. Las sienes y las orejas quedan cubiertas por el cabello lateral, sin huecos.
- Textura sin bandas: los únicos saltos marcados entre filas (y 1823–1851) son las ligas de las trenzas, un detalle del dibujo.
- Ojos y cejas visibles en las cuatro muñecas, también con maquillaje; el cabello lateral roza apenas el extremo de la ceja.
- Prendas y bolsos visibles con seis conjuntos; las trenzas caen sobre los hombros de las chaquetas.
- Ocho tintes: mantienen luces, sombras y el trenzado.
- Accesorios de cabeza: diadema, pinza estrella, pasadores, lentes en la cabeza y lentes de corazón quedan por encima del cabello.
- Aretes: los aros se ven en parte; las estrellas y las gotas quedan ocultas bajo el cabello lateral (orden de capas conservado, según lo acordado).
- Encuadre móvil: el punto más alto (y ≈ 65) es de un peinado normal, así que el ajuste dinámico no reduce la muñeca. Sin desplazamiento vertical.
- Zonas táctiles: 40 de 40 productos por muñeca en celular y escritorio, sin errores en la consola.

## half-up y sleek-bun (paquete `DOLLITUDE_PEINADOS_FINALES.zip`)

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el canal alfa y la escala de grises de las tres capas coinciden con su `validacion.json`. Los ocho peinados aprobados no cambiaron (verificado con SHA-256).

| Capa | SHA-256 | Recuadro útil |
|---|---|---|
| `half-up/back.webp` | `f32b61685a4c1377ef957a9206eabdbc7ccbbebad1ee298ce28d8030aeb3d409` | x 138–1458, y 267–2650 |
| `half-up/front.webp` | `023777af8fba9e223c749fabb2f47369e030ff995899f1405bea6c7a48a6b177` | x 160–1438, y 263–1530 |
| `sleek-bun/front.webp` | `c19750810f6ba87c205c42776131abb8d09263962650b3b477ac23aa71fbacaf` | x 201–1398, y 44–1096 |

El moño alto no tiene capa trasera: el inventario no la pide y el peinado vectorial equivalente tampoco dibuja parte trasera, así que no aparece ninguna pieza provisional.

### half-up (semirecogido ondulado)

**Estado:** aprobado el 6 de diciembre de 2026.

**Verificado:**
- Coronilla y raya central limpias; las sienes y las orejas quedan cubiertas por las ondas, sin huecos.
- Continuidad entre capas: los mechones cortos de la capa delantera se funden con las ondas de la trasera sin cortes ni bandas. El salto máximo entre filas es de 3,0 niveles en la trasera y 6,4 en la delantera, por debajo de los peinados aprobados.
- El extremo inferior de la trasera termina con un fundido corto (y ≈ 2600–2650) sin corte recto.
- Ojos, cejas, prendas, bolsos y accesorios de cabeza visibles en las cuatro muñecas. Ocho tintes correctos.
- Aretes: los aros se ven; las estrellas y las gotas quedan bajo las ondas (orden de capas conservado, según lo acordado).

**Observación (no bloquea):** la capa trasera tiene cuatro aberturas cerradas entre ondas, transparentes y de borde suave, que dejan ver el fondo como el hueco de un rizo (captura `05_semirecogido_aberturas_entre_ondas`):
- x 275–296, y 1253–1341 (760 px)
- x 1368–1406, y 2192–2320 (3392 px)
- x 184–210, y 2227–2312 (1428 px)
- x 1258–1270, y 2422–2445 (230 px)
**Decisión (6 dic 2026):** se conservan como aberturas naturales entre las ondas.

### sleek-bun (moño alto sleek)

**Estado:** aprobado el 6 de diciembre de 2026.

**Verificado:**
- Moño y coronilla: simétricos (reflejo del alfa 97,4 %) y continuos, con la raya central limpia.
- Orejas: quedan por delante; los extremos laterales terminan en punta detrás de ellas, sin piel fuera de lugar ni huecos.
- Aretes: los cuatro tipos (aros dorados, aros plateados, estrellas y gotas) se ven completos en las cuatro muñecas.
- Ojos, cejas, prendas, bolsos y accesorios de cabeza visibles. Ocho tintes correctos. Sin bandas (salto máximo 4,9) ni huecos.
- Encuadre dinámico móvil: el moño sube hasta y ≈ 11 del lienzo y activa el ajuste (ver `INTERFAZ_ENCUADRE_MOVIL.md`), por lo que queda debajo de la barra de prendas.

## Revisión general de los diez peinados (6 dic 2026)

- Diez peinados premium, 19 capas: todas de 1600 × 4000, RGBA y en escala de grises; las huellas coinciden con este registro.
- Comparativa de los diez peinados en las cuatro muñecas: `docs/capturas/peinados-finales/00_comparativa_diez_peinados_4_munecas`.
- Encuadre móvil: solo la coleta alta, los space buns y el moño alto activan el ajuste; los otros siete mantienen el tamaño normal.
- Aretes: los cuatro tipos se ven completos con flequillo, space buns y moño alto; con los demás, los aros se ven completos o en parte y las estrellas y gotas pueden quedar bajo el cabello (orden de capas conservado, según lo acordado).
- Zonas táctiles: 40 de 40 productos por muñeca en celular y escritorio con cada peinado verificado.
