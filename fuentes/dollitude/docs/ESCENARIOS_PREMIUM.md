# Escenarios premium

Rama: `premium-art-scenes`, creada desde `main` después de fusionar el PR #14 (uñas). Los ocho escenarios llegaron por lotes (09A–09E); con el lote 09E están los ocho. El PR sigue abierto hasta la aprobación visual final. El 7 dic 2026 se actualizó con `main` (PR #16, intensidad de uñas y probador de manos) mediante una fusión normal, sin force push.

## Registro

| Escenario | Archivo | SHA-256 | Formato | Estado |
|---|---|---|---|---|
| Inicio (portada y configuración; respaldo del menú) | `scenes/home.webp` | `9b5978758a4f2448bdc13ce86887e48a2d7a52070df4863a76ed67e44b379afa` | 2560 × 1440, RGB, WebP calidad 80, 270 KB | Aprobado (7 dic 2026) |
| Vestidor | `scenes/wardrobe.webp` | `c9c66ca765f9ad7a17b0a3fa15d41e97e3058d60abf5a957443c8cc61f8bed30` | 2560 × 1440, RGB, WebP calidad 80, 303 KB | Aprobado (7 dic 2026) |
| Maquillaje | `scenes/makeup.webp` | `edf5a0556714728090e524e72da33d79df2acdec9a347efe6c68b3221f7d4286` | 2560 × 1440, RGB, WebP calidad 80, 244 KB | Aprobado (7 dic 2026) |
| Centro comercial | `scenes/mall.webp` | `24f3c9a71d1a94e23c808d0a962c76196c10ced587f950c22aac8beee20be0d4` | 2560 × 1440, RGB, WebP calidad 80, 437 KB | Pendiente de aprobación visual |
| Fashion Boutique | `scenes/store-fashion.webp` | `29841fc30383bfeed1806773fdc0857deb6148ad304378b3e1cbee48af1d03ee` | 2560 × 1440, RGB, WebP calidad 80, 379 KB | Pendiente de aprobación visual |
| Shoe Store | `scenes/store-shoes.webp` | `8e5b03a5eb1a0c903bf1d5b3452e376413b399d5c02f1e8811d6723cb0ef71c8` | 2560 × 1440, RGB, WebP calidad 80, 347 KB | Pendiente de aprobación visual |
| Beauty Studio | `scenes/store-beauty.webp` | `b4bd41215c0ed7bd2cc608248094e033e73a10bbed7ceb2776b9740750d80de1` | 2560 × 1440, RGB, WebP calidad 80, 299 KB | Pendiente de aprobación visual |
| Accessories Store | `scenes/store-accessories.webp` | `07ddd11702391e43c8c6daa0b0ea1235672e8ed830d39ef772b9845fefb2e204` | 2560 × 1440, RGB, WebP calidad 80, 380 KB | Pendiente de aprobación visual |

## Recursos adicionales (opcionales, no cuentan como escenario obligatorio)

| Recurso | Archivo | SHA-256 | Formato | Uso | Estado |
|---|---|---|---|---|---|
| Inicio sin tarima | `scenes/home-menu.webp` | `f4c3ad2fcd74cf2548fc5cd20ee56cacab31904b61ff5c486f6d251865421668` | 2560 × 1440, RGB, WebP calidad 80, 268 KB | Menú principal tras JUGAR; si falta se usa `home.webp` | Aprobado (7 dic 2026) |

## Lote 09A — inicio (paquete `DOLLITUDE_ESCENARIO_INICIO.zip`, 7 dic 2026)

**Verificado:**
- **Archivo:** la huella SHA-256, las dimensiones (2560 × 1440), el modo RGB y el fondo sólido coinciden con `validacion.json`. Los 149 archivos premium anteriores no cambiaron (149 de 149 huellas iguales). Catálogo, motor y mecánicas sin cambios.
- **Composición con las cuatro muñecas (portada):** las cuatro quedan delante del arco y de la tarima del fondo, sin taparse con el maniquí ni con las butacas. En celular vertical el recorte central deja el arco, la lámpara y la tarima detrás del grupo.
- **Botón JUGAR:** visible y sin desplazamiento en las cinco pantallas probadas (celular 390 × 844 y 844 × 390, tablet 768 × 1024 y 1024 × 768, escritorio 1440 × 900). Conserva su píldora rosa con borde claro sobre el suelo brillante.
- **Recorte:** `object-fit: cover` centrado. En vertical se pierden los laterales (butacas, lámpara y planta); en horizontal se ve casi todo el fondo. En la pantalla de inicio la columna de botones queda sobre el arco central.
- **Rendimiento:** el fondo pesa 270 KB. La portada queda lista en 0,9–1,9 s en el servidor de vista previa local y la descarga del fondo tarda unos 350 ms.
- **Sin conexión:** el fondo entra en la precaché del service worker (161 entradas). Sin red, la portada y la pantalla de inicio cargan el fondo premium (2560 px de ancho decodificados).
- **Configuración:** el fondo con el velo al 70 % mantiene legibles los paneles.
- 37 pruebas, lint, TypeScript y compilación correctos.

**Ajuste de interfaz (aprobado el 7 dic 2026):** sombra oscura del logotipo con el fondo premium; documentado por separado en `INTERFAZ_ESCENARIO_INICIO.md`.

**Tarima duplicada en la pantalla de inicio (resuelto con la variante 09B).** El fondo incluye una tarima iluminada (x ≈ 724–1836, y ≈ 836–1000 en el lienzo 2560 × 1440). En la portada coincide con el grupo de muñecas y queda bien. En la pantalla de inicio, la interfaz ya dibuja su propia tarima (`.stage-platform`) bajo la muñeca activa, así que se ven dos:
- En celular y tablet verticales, la del fondo queda a la altura de los muslos de la muñeca y la de la interfaz bajo sus pies.
- En horizontal y escritorio, la del fondo queda detrás del menú central y la de la interfaz bajo la muñeca, a la izquierda.

No se ocultó ninguna para no cambiar el diseño aprobado. Opciones para decidir:
- una versión del fondo sin tarima para la pantalla de inicio;
- ocultar la tarima de la interfaz solo con este fondo, aunque no quedaría alineada con la muñeca.

Capturas: `docs/capturas/escenario-inicio/`.

## Lote 09B — variante del menú sin tarima (paquete `DOLLITUDE_INICIO_SIN_TARIMA.zip`, 7 dic 2026)

**Estado: aprobado el 7 de diciembre de 2026** (variante `home-menu.webp` y ajuste de contraste del logotipo).

Uso de los fondos:
- **Portada:** `home.webp`, con su tarima, sin cambios.
- **Menú principal (tras JUGAR):** `home-menu.webp`, sin tarima fija, con la tarima dinámica de la interfaz bajo la muñeca activa.
- **Configuración:** sigue con `home.webp` (velo al 70 %).

**Cambio de interfaz (localizado):**
- `src/components/Scene.tsx` acepta una `variant` opcional: si existe `scenes/<variante>` premium la usa; si no, la del escenario. El contenedor conserva `data-scene="home"`, así que el ajuste de contraste del logotipo sigue aplicándose, y añade `data-variant`.
- `src/screens/Home.tsx` pasa `variant="home-menu"`.
- `src/engine/inventory.ts` registra `scenes/home-menu` como recurso **opcional** (155 obligatorios sin cambios; 129 opcionales).

**Verificado:**
- **Archivo:** la huella SHA-256, las dimensiones (2560 × 1440) y el modo RGB coinciden con `validacion.json`. Los 149 recursos premium anteriores, incluido `home.webp`, no cambiaron.
- **Composición en los cinco tamaños** (celular 390 × 844 y 844 × 390, tablet 768 × 1024 y 1024 × 768, escritorio 1440 × 900): solo se ve la tarima dinámica bajo los pies de la muñeca. El arco con la cortina granate queda detrás del logotipo y del menú.
- **Pies:** las botas apoyan sobre la tarima dinámica en todos los tamaños, en la misma posición que antes (la interfaz no cambió).
- **Contraste:** el logotipo, con el ajuste aprobado, se lee sobre la cortina oscura y la lámpara. Los botones del menú, las pastillas secundarias y las polaroids conservan su contraste.
- **Controles:** sin desplazamiento vertical; los botones mantienen posición y tamaño.
- **Rendimiento:** 268 KB; la descarga tarda unos 120 ms en local. Portada lista en 0,5–2,0 s según la pantalla.
- **Sin conexión:** `home-menu.webp` entra en la precaché del service worker (162 entradas). Sin red, la portada carga `home.webp` y el menú `home-menu.webp`.
- 37 pruebas, lint, TypeScript y compilación correctos.

Capturas: `docs/capturas/escenario-inicio/variante-menu/`.

## Lote 09C — vestidor (paquete `DOLLITUDE_ESCENARIO_VESTIDOR.zip`, 7 dic 2026)

**Estado: aprobado el 7 de diciembre de 2026.**

El `LEEME.md` del paquete lo llama «lote 09B»; aquí se registra como 09C porque 09B ya es la variante `home-menu`.

- **Uso:** pantalla Vestidor (`<Scene name="wardrobe" />`), con el velo al 35 % de siempre.
- **Sin cambios en el código:** el componente ya usaba `scenes/wardrobe` si existía. En el inventario solo se actualizó la nota del recurso: sin tarima fija, porque la tarima dinámica la dibuja la interfaz.
- **Inventario:** 149 de 155 recursos obligatorios entregados (antes 148).

**Verificado:**
- **Archivo:** la huella SHA-256 (`c9c66ca7…61f8bed30`), las dimensiones (2560 × 1440), el modo RGB y el formato WebP coinciden con `validacion.json`. Según el paquete, el arte se generó a 1672 × 941 y se escaló con Lanczos.
- **Recursos intactos:** los 149 archivos premium anteriores no cambiaron, y `home.webp` y `home-menu.webp` siguen iguales. Los cambios del PR #16 están en la rama (`nailStrength`, vista de manos en el probador).
- **Composición con las cuatro muñecas** (Nina, Lia, Vera y Sofi), en las cinco pantallas (celular 390 × 844 y 844 × 390, tablet 768 × 1024 y 1024 × 768, escritorio 1440 × 900):
  - En celular y tablet vertical, el recorte central deja el arco del espejo detrás de la muñeca y los apliques de cristal a los lados.
  - En horizontal y escritorio se ven los percheros, las butacas y la lámpara; la muñeca queda delante del perchero izquierdo y el espejo, entre ella y el panel.
- **Tarima dinámica:** se conserva. La posición de la tarima, de la muñeca y del panel es la misma que con el escenario provisional (se midió cada muñeca en cada tamaño). Los pies quedan sobre la tarima.
- **Sin decorados duplicados:** el fondo premium sustituye al provisional por completo. Ya no aparecen la cúpula de cristal, los focos, el corazón de neón ni el perchero provisional. Sobre el fondo solo quedan la tarima dinámica, el foco y los destellos de la interfaz.
- **Contraste:** el panel del catálogo, los botones y las prendas puestas conservan su fondo de cristal oscuro. El texto blanco sobre el color medio del panel tiene un contraste de 13,4:1 (15,9:1 con el provisional); sobre la fila de prendas puestas, 8,1:1.
- **Prendas y peinados:** las prendas oscuras (Vera, Sofi) y claras (Lia) se distinguen sobre la cortina y el mármol. Los diez peinados se probaron con el encuadre dinámico en celular y escritorio: ninguno queda cortado y los pies siguen sobre la tarima.
- **Controles:** sin desplazamiento horizontal ni vertical en ningún tamaño.
  - Tocar «Cami Heart Candy» la pone (`false → true`).
  - Arrastrar «Cami Butterfly Noir» a la muñeca la pone.
  - Guardar el conjunto lo deja en Favoritos.
  - Los diez peinados comprados se pueden elegir.
- **Rendimiento:** 303 KB; se descarga en unos 7 ms desde el servidor local. Desde el toque en «Vestidor» hasta que el fondo está decodificado pasan entre 0,1 y 0,8 s.
- **Sin conexión:** `wardrobe.webp` entra en la precaché del service worker (163 entradas). Sin red, el vestidor carga el fondo premium (2560 px de ancho) con la muñeca.
- **Pruebas:** 39 pruebas, lint, TypeScript y compilación correctos; sin errores en consola.

Capturas comparativas (escenario provisional y `wardrobe.webp`): `docs/capturas/escenario-vestidor/`.

## Lote 09D — estudio de maquillaje (paquete `DOLLITUDE_ESCENARIO_MAQUILLAJE.zip`, 7 dic 2026)

**Estado: aprobado el 7 de diciembre de 2026.**

- **Uso:** pantalla Maquillaje (`<Scene name="makeup" dim={0.45} />`), tanto en la vista de rostro como en la de manos.
- **Sin cambios de código ni de interfaz.**
- **Inventario:** 150 de 155 recursos obligatorios entregados.

**Verificado:**
- **Archivo:** la huella SHA-256 (`edf5a055…3221f7d4286`), las dimensiones (2560 × 1440), el modo RGB y el formato WebP coinciden con `validacion.json`. Según el paquete, el arte se generó a 1672 × 941 y se escaló con Lanczos.
- **Recursos intactos:** los 149 archivos premium anteriores, `home.webp`, `home-menu.webp` y `wardrobe.webp` no cambiaron. Los cambios del PR #16 siguen activos (intensidad lineal del esmalte, vista de manos).
- **Rostros de las cuatro muñecas** en los cinco tamaños (celular 390 × 844 y 844 × 390, tablet 768 × 1024 y 1024 × 768, escritorio 1440 × 900):
  - En celular vertical, la lámpara queda sobre el título y el arco de focos del espejo enmarca la cabeza.
  - En horizontal y escritorio, el espejo con focos queda entre el rostro y el panel, con los tocadores a los lados.
  - La posición del escenario, del panel y de las zonas táctiles es la misma que con el escenario provisional.
- **Primer plano de las manos** (las cuatro muñecas, con Estrellitas): la mano se ve completa sobre el fondo rosa y el diseño se distingue.
- **Sin decorados duplicados:** el fondo premium sustituye por completo al provisional. Ya no aparecen el espejo rectangular con focos, los labios de neón, el foco ni las repisas provisionales. En la pantalla solo quedan el foco y los destellos de la interfaz.
- **Contraste:** el panel conserva su cristal oscuro. El texto blanco tiene un contraste de 12,7:1 sobre la fila de intensidad (antes 14,4:1), de 5,5:1 sobre las categorías (antes 6,0:1) y de 5,8:1 en el título.
- **Zonas de aplicación:** labios, ojos, mejillas y cejas tienen su zona táctil en las cuatro muñecas y en los cinco tamaños. Tocar con un producto en la zona equivocada muestra el aviso.
- **40 productos × 4 muñecas** (celular y escritorio): los 32 faciales pintan su capa en la zona correcta y los 8 esmaltes pintan las uñas con su diseño. Los tres gloss pintan su capa de brillo y quedan como «Puesto».
- **Intensidad, toque y deslizamiento** (Labial Bubblegum):
  - El primer toque aplica el 55 %; el segundo, el 70 %; deslizar sube al 100 %.
  - El control fija el 30 % (opacidad 0,41).
  - Comparar y Deshacer funcionan.
- **Persistencia:** después de recargar, Sofi conserva el labial (55 %), sus 10 capas y el esmalte Leopardo (0,55).
- **Recorte:** sin desplazamiento horizontal ni vertical en ningún tamaño.
- **Rendimiento:** 244 KB; se descarga en unos 4 ms desde el servidor local y la pantalla está lista en menos de 50 ms tras el toque, con el recurso en caché.
- **Sin conexión:** `makeup.webp` entra en la precaché del service worker (164 entradas). Sin red, el estudio carga el fondo premium (2560 px de ancho) con el rostro.
- **Pruebas:** 39 pruebas, lint, TypeScript y compilación correctos; sin errores en consola.

**Observación (resuelta con un ajuste de interfaz aprobado el 7 dic 2026; ver `INTERFAZ_ESCENARIO_MAQUILLAJE.md`):** en tablet horizontal y escritorio, el texto «Toca o desliza sobre…» no tiene fondo propio y queda sobre el espejo. Su contraste mejora de 2,1:1 a 3,4:1 con el fondo premium, pero sigue por debajo de 4,5:1. Si se quiere, se le puede dar una píldora oscura con un ajuste de CSS localizado y documentado por separado.

Capturas comparativas de maquillaje facial y de uñas, con las cuatro muñecas en los cinco tamaños: `docs/capturas/escenario-maquillaje/`.

## Lote 09E — escenarios comerciales (paquete `DOLLITUDE_ESCENARIOS_COMERCIALES.zip`, 7 dic 2026)

Cinco fondos: `mall`, `store-fashion`, `store-shoes`, `store-beauty` y `store-accessories`. Se usan en la pantalla Compras: el centro comercial con un velo del 25 % y cada tienda con uno del 40 %.

- **Sin cambios de código ni de interfaz.** El centro comercial es **solo decorativo**: sus vitrinas y escaleras mecánicas no son interactivas, no hay exploración ni controles nuevos, y se conservan los cuatro accesos de la interfaz. Como la composición fue correcta en los cinco tamaños, no hizo falta ajustar la posición del fondo.
- **Inventario:** solo se actualizó la nota del centro comercial (decorativo, los accesos los dibuja la interfaz). **155 de 155 recursos obligatorios entregados.**

**Verificado:**
- **Archivos:** las cinco huellas SHA-256, las dimensiones (2560 × 1440), el modo RGB, el formato WebP y el tamaño en bytes coinciden con `validacion.json`. Según el paquete, los originales se generaron a 1672 × 941 y se escalaron con Lanczos.
- **Recursos intactos:** los 150 recursos obligatorios anteriores (147 de personajes, prendas, accesorios, uñas y máscaras, más los escenarios `home`, `wardrobe` y `makeup`) y las tres variantes opcionales (`home-menu` y los dos cinturones para el Babydoll) conservan sus huellas. Los cambios del PR #16 siguen activos.
- **Composición en los cinco tamaños** (celular 390 × 844 y 844 × 390, tablet 768 × 1024 y 1024 × 768, escritorio 1440 × 900):
  - **Centro comercial:** la lámpara y la cúpula quedan arriba y el pasillo con la jardinera en el centro; en escritorio se ven también las vitrinas laterales y la escalera mecánica.
  - **Tiendas:** el arco con cortina granate queda detrás de la muñeca en el probador, con las mercancías a los lados.
  - En celular, el recorte central oculta parte de las mercancías laterales, como anticipaba el `LEEME`; la composición sigue siendo correcta.
  - La posición de los cuatro accesos, del probador, de la tarima dinámica, del panel y de sus pestañas, tarjetas y precios es la misma que con los escenarios provisionales.
- **Sin decorados duplicados:** el fondo premium sustituye por completo al provisional. Ya no aparecen las cortinas, los focos, los iconos de neón (bolsa, zapato, labios, estrella) ni las repisas y percheros provisionales. Los maniquíes del fondo son decoración del arte. En las tiendas se conserva la tarima dinámica bajo la muñeca.
- **Contraste** (texto sobre el color mediano del fondo, peor caso entre los cinco tamaños):

| Elemento | Provisional | Premium |
|---|---|---|
| Nombre de la tienda (centro comercial) | 9,4:1 | 6,5:1 |
| Descripción de la tienda (centro comercial) | 4,9:1 | 4,5:1 |
| Título de la pantalla | 8,1:1 | 5,8:1 |
| Pestañas de categoría (inactivas) | 4,8–7,7:1 | 4,7–5,3:1 |
| Nombres de productos | 6,1–6,9:1 | 5,8–6,3:1 |
| Precios | 5,5–6,5:1 | 5,4–5,9:1 |
| Ficha del probador | 8,6–11,5:1 | 8,6–11,5:1 |

  La pestaña activa (texto blanco sobre el degradado rosa) mide 2,5:1 tanto antes como después: es el diseño aprobado y no depende del fondo.
- **Navegación:**
  - Desde el centro comercial se entra y se vuelve de las cuatro tiendas en los cinco tamaños; cada tienda carga su fondo.
  - Las tiendas abren en 0,03–0,44 s. En la primera carga sin caché, la primera tienda en tablet horizontal y escritorio tarda hasta 1,8 s.
- **Probadores con las cuatro muñecas** (celular y escritorio): en Fashion, Shoes y Accessories, el probador muestra a la muñeca de cuerpo completo con la prenda elegida.
- **Beauty Studio:** el labial se prueba en la vista de rostro y el esmalte en la de manos, con las cuatro muñecas.
- **Compras, carrito, inventario y persistencia:**
  - Agregar un producto por tienda deja el carrito en 4 líneas. Comprar y confirmar lo vacían, y los cuatro productos pasan a «Tuyo».
  - Tras recargar siguen siendo «Tuyo» y el carrito sigue vacío.
- **Rendimiento:** los cinco fondos ocupan entre 299 y 437 KB y se descargan en milisegundos desde el servidor local.
- **Sin conexión:** la precaché del service worker tiene 169 entradas, entre ellas los ocho escenarios y `home-menu`. Sin red se cargan el centro comercial y las cuatro tiendas con su fondo premium (2560 px) y su catálogo completo (26, 9, 58 y 23 productos).
- **Pruebas:** 39 pruebas, lint, TypeScript y compilación correctos; sin errores en consola.

**Observación (sin cambios):** en el centro comercial, la descripción de cada tienda (texto `--muted`, 12,5 px) queda en el límite, con 4,5:1 sobre el color mediano. En las zonas más claras del suelo de mármol baja a 3,6–3,9:1. Si se quiere, un ajuste de CSS localizado (un cristal algo más oscuro en los accesos o un texto más claro) lo dejaría por encima de 4,5:1 en todos los casos, documentado por separado.

Capturas comparativas de los cinco escenarios en los cinco tamaños: `docs/capturas/escenarios-comerciales/`. Revisión general de los ocho escenarios premium: `docs/capturas/revision-ocho-escenarios/`.

## Estado final

Ocho de ocho escenarios entregados: `home`, `wardrobe` y `makeup` aprobados; los cinco del lote 09E, pendientes de la aprobación visual final. El PR #15 **no se fusiona** hasta esa aprobación.
