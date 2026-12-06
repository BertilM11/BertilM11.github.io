# Peinados premium

Rama de trabajo: `premium-art-hair`, creada desde `main` después de fusionar el PR #10. Se mantiene abierta para incorporar los demás peinados premium; cada peinado se añade como commit propio.

Todos los peinados premium son capas en escala de grises de 1600 × 4000 px, compartidas por las cuatro muñecas de la [base oficial de personajes](BASE_PERSONAJES.md). El motor las tiñe con los 8 colores del catálogo.

| Peinado | Capas | SHA-256 (16) | Estado |
|---|---|---|---|
| `waves-long` (ondas largas de lado) | `back.webp`, `front.webp` | `0e61d0e97cdeb50a`, `4c53d784797f6d50` | Aprobado (PR #8) |
| `ponytail-high` (coleta alta voluminosa) | `back.webp`, `front.webp` | `9e34fc007a660e69`, `ea6fb0080a97576f` | Pendiente de aprobación visual |
| `straight-long` (lacio largo raya al medio) | `back.webp`, `front.webp` | `416282eee510a233`, `e8acc6bc7837bfd7` | Pendiente de aprobación visual |

## ponytail-high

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
