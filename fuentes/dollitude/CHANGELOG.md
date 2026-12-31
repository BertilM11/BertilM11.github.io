# Cambios

## 1.1.3 — Nuevos nombres de las muñecas (rama `feature/danitude-v1.1.3-nombres`)

- Por petición de Bertil (31 dic 2026), solo cambian los nombres visibles:
  - Nina (`nina`) pasa a llamarse **Darlin**;
  - Sophie (`vera`) pasa a llamarse **Daniela**;
  - Darlin (`sofi`) pasa a llamarse **Kattie**;
  - Lia no cambia.
- Los identificadores internos, el arte, los conjuntos y las partidas son los mismos: cada muñeca conserva su ropa, su maquillaje y sus favoritos.

## 1.1.2 — Maquillaje más claro en el celular (rama `fix/danitude-v1.1.2-maquillaje`)

- **Problema (video del iPhone, 30 dic 2026):** el maquillaje «se quitaba».
  - En el video se ve que la sombra, el delineador y las pestañas ya conviven bien.
  - Lo que borraba todo era el botón de la papelera («Limpiar todo»): en el celular solo mostraba un icono y no pedía confirmación.
  - Después, al elegir sombras, rubor o gloss no pasaba nada, porque elegir solo seleccionaba el producto: había que tocar la cara.
- **Cambios aprobados por Bertil:**
  - **Limpiar todo pide confirmación** («¿Quitar todo el maquillaje?», con Cancelar y Quitar todo). Se puede deshacer, y el aviso lo recuerda.
  - **Elegir un producto lo aplica al momento** en su zona, como en la tienda. Si ya había uno de la misma categoría, se sustituye conservando su intensidad. Tocar o deslizar sobre la cara sigue intensificando.
  - **En el celular los botones muestran su nombre** bajo el icono: Deshacer, Quitar, Limpiar y Original.
- **Pruebas:** la prueba de la app cubre la confirmación (Cancelar no borra nada), elegir para aplicar, intensificar tocando, cambiar de producto conservando la intensidad y deshacer cada paso. Son 78 pruebas.
- Sin cambios en recursos, capas de maquillaje, partidas ni portada.

## 1.1.1 — Portada: las cuatro muñecas siempre visibles (rama `fix/danitude-v1.1.1-portada`)

- **Problema (video del iPhone, 25 dic 2026):** en la portada, a veces se veían las cuatro muñecas, a veces solo algunas y a veces ninguna. Ya pasaba antes de 1.1.0: la portada no cambió en esa versión.
- **Causa principal (reproducida en WebKit y Chromium):** la recuperación automática de 1.0.2 solo daba por bueno un arranque tras 8 s seguidos con la app abierta.
  - Abrir el juego y salir en pocos segundos varias veces seguidas (volver al sitio, cambiar de app) contaba como cierres.
  - Al tercer arranque se activaba la recuperación: borraba la caché y el service worker y recargaba. Las muñecas tenían que descargarse otra vez, mientras se volvían a bajar los 41 MB del modo sin conexión.
  - **Corrección:** salir de la página (`pagehide` o pasar a segundo plano) ya no cuenta como arranque fallido. Un cierre real de WebKit no dispara esos eventos, así que la recuperación sigue actuando cuando de verdad hace falta.
- **Causa secundaria (Safari):** la sombra de cada muñeca (tres `drop-shadow`) estaba en la misma caja cuya imagen se balancea sin parar, y la imagen se decodificaba en segundo plano.
  - **Corrección:** las cuatro imágenes se decodifican antes de mostrarse y aparecen juntas, con la misma animación de entrada. Si una falla, se vuelve a pedir una vez sin la caché. Si tardan más de 4 s, se muestran igualmente.
  - La sombra va ahora en la imagen y el balanceo en la caja. El aspecto es idéntico: la comparación píxel a píxel con 1.1.0 da cero diferencias.
- **Pruebas:** 6 pruebas nuevas (78 en total), entre ellas una para abrir y salir varias veces sin que se active la recuperación. La prueba de humo en WebKit recarga la portada 5 veces seguidas y exige las cuatro muñecas en cada carga; con 1.1.0 fallaba en la tercera.
- Sin cambios en recursos, personajes, maquillaje, partidas ni en la recuperación ante cierres reales.

## 1.1.0 — DANITUDE — Fashion Studio (PR #20, aprobada y publicada el 25 de diciembre de 2026; la corrección de los ojos queda pendiente de la prueba en el iPhone físico)

- **Nuevo nombre:** DOLLITUDE pasa a llamarse **DANITUDE — Fashion Studio** en la portada (logotipo con la misma tipografía, colores y efectos), Ajustes, título de la página, metadatos, manifiesto de la PWA y documentación.
  - Se conservan la dirección `/dollitude/`, el ámbito y las cachés del service worker y las claves de guardado (`dollitude:save` y las de `localStorage`), así que las instalaciones y partidas de 1.0.2 siguen funcionando.
- **Nombres de las muñecas:** Vera → **Sophie** y Sofi → **Darlin** (Nina y Lia no cambian). Solo el nombre visible: identificadores (`vera`, `sofi`), arte y conjuntos iguales.
- **Maquillaje de ojos en capas:** sombra, delineador y pestañas se pueden usar a la vez.
  - El estado ya guardaba cada categoría por separado; el fallo estaba en el dibujo. La sombra usaba `mix-blend-mode: multiply`, y en el iPhone dejaba de verse al añadir el delineador.
  - Ahora se pinta en modo normal con su color ya multiplicado por el tono del párpado de cada muñeca. En pantalla da el mismo color que antes (diferencia de 1 a 4 niveles de 255) y no depende de cómo el navegador combine los modos de fusión.
  - Orden de dibujo: sombra, rubor, iluminador, cejas, labial, gloss, delineador, pestañas. Cada capa tiene su propia máscara e intensidad.
  - Comparar, Deshacer, Quitar, Limpiar todo, Look original, guardado y favoritos conservan todas las capas.
- **Pruebas:** 15 pruebas de regresión nuevas (72 en total) y `scripts/webkit-eyes.mjs` en la CI. Este script aplica sombra, delineador (ala, cat-eye y ahumado) y pestañas en las cuatro muñecas, en iPhone 13 y Safari de escritorio, y mide en capturas que la sombra se siga viendo.
- Sin cambios en el arte premium, las proporciones, el diseño de las muñecas, las optimizaciones móviles ni el sistema de actualización de 1.0.2.

## 1.0.2 — Actualizaciones fiables del service worker (PR #18, publicada el 7 de diciembre de 2026; pendiente de la prueba en el iPhone físico)

- La página (`index.html`) se pide primero a la red, sin la caché HTTP; sin conexión se usa la copia precacheada. Las versiones nuevas llegan en la primera visita.
- El service worker se registra con `updateViaCache: 'none'` y busca actualizaciones al abrir, al volver a la app y cada hora.
- **Recuperación automática:** si la app no logra arrancar 3 veces seguidas, quita solo su service worker y sus cachés y recarga desde la red. Solo actúa **con conexión** y como mucho una vez cada 30 minutos, así que nunca entra en un ciclo de recargas. No toca la partida, el inventario, los favoritos ni los datos de otros proyectos del dominio.
- La publicación conserva los archivos de la versión anterior para los `index.html` en caché (GitHub Pages: hasta 10 min).
- 7 pruebas nuevas (57 en total). Sin cambios de interfaz, personajes, recursos gráficos ni mecánicas. Detalle en `docs/ACTUALIZACIONES_1.0.2.md`.

## 1.0.1 — Compatibilidad con dispositivos móviles (PR #17, publicada el 7 de diciembre de 2026)

- **Prueba en iPhone físico (Bertil, 7 dic 2026):** abre en Safari, en Chrome y en la PWA instalada. Chrome normal necesitó borrar la caché, porque seguía sirviendo la 1.0.0 guardada.

**Causa:** en iPhone, WebKit cerraba la pestaña por exceso de memoria de imágenes. La portada dibujaba las cuatro muñecas con 76 capas de 1600 × 4000 a la vez, unos 1 870 MiB decodificados, y las miniaturas de una tienda pedían hasta 1 064 MiB. Detalle en `docs/MOVIL_1.0.1.md`.

- **Recursos derivados** (`assets-derived/`, generados con `npm run assets:derive` y `npm run assets:splash` a partir de los 158 originales, que no cambian):
  - capas recortadas a su contenido y escaladas al 40 % para el cuerpo entero en móviles;
  - recortes de rostro y manos a resolución original para los primeros planos;
  - 58 miniaturas de prendas;
  - las cuatro muñecas de la portada prerenderizadas.
- **Perfiles de calidad:**
  - «móvil» en pantallas táctiles (iPhone, iPad, Android);
  - «escritorio» con las capas originales, sin cambios;
  - se puede forzar uno con `?perfil=`.
- **Arranque y caché:**
  - Carga de la partida con un tiempo de espera de 6 s. Si IndexedDB no responde, el juego arranca sin sobrescribir la partida guardada y la recupera cuando IndexedDB contesta.
  - Cuando el service worker se actualiza, la página se recarga una sola vez para no mezclar versiones.
- **Pruebas:** 11 pruebas de regresión para móviles (presupuestos de memoria, derivados, huellas de los originales e IndexedDB lento) y una prueba de humo en WebKit en la CI.
- Sin cambios de interfaz, funciones, personajes ni mecánicas.

## 1.0.0 — Primera edición premium completa (7 de diciembre de 2026)

Base oficial de DOLLITUDE. Etiqueta `dollitude-v1.0.0`.

- **Dirección artística completa aprobada:**
  - 4 muñecas, 58 artículos de moda, 10 peinados premium, 8 tintes y 40 productos de maquillaje (8 de ellos esmaltes con 6 diseños);
  - 8 escenarios premium y la variante `home-menu`;
  - 158 recursos premium en total (155 obligatorios y 3 variantes opcionales), con sus huellas en `docs/RECURSOS_PREMIUM_SHA256.txt`.
- Incluye los escenarios premium (0.7.0) y los ajustes de contraste finales.
- Versión de la aplicación: 1.0.0 (se muestra en Configuración).
- No incluye recursos nuevos, cambios de personajes ni mecánicas nuevas. Informe del cierre: `docs/REVISION_FINAL_1.0.0.md`.

## 0.7.0 — Escenarios premium (rama `premium-art-scenes`, PR #15, aprobados el 7 de diciembre de 2026)

- Lote 09A: escenario de inicio `scenes/home.webp` (portada y configuración).
- Lote 09B: variante opcional `scenes/home-menu.webp` (sin tarima fija) para el menú principal; `Scene` admite una `variant` opcional con respaldo al escenario.
- Lote 09C: vestidor `scenes/wardrobe.webp`, sin tarima fija (se conserva la tarima dinámica).
- Lote 09D: estudio de maquillaje `scenes/makeup.webp` (rostro y manos).
- Lote 09E: escenarios comerciales `scenes/mall.webp` (solo decorativo) y las cuatro tiendas (`store-fashion`, `store-shoes`, `store-beauty`, `store-accessories`). Con este lote quedan entregados los 155 recursos obligatorios.
- Ajustes de interfaz aprobados, cada uno en su propio commit y documento:
  - sombra del logotipo sobre el escenario de inicio (`docs/INTERFAZ_ESCENARIO_INICIO.md`);
  - píldora oscura para el texto de ayuda del maquillaje (`docs/INTERFAZ_ESCENARIO_MAQUILLAJE.md`);
  - descripciones de las tiendas del centro comercial en `--pink-200` (`docs/INTERFAZ_DESCRIPCIONES_CENTRO_COMERCIAL.md`);
  - texto de la pestaña activa en `--plum-900` (`docs/INTERFAZ_PESTANAS_ACTIVAS.md`).
- La rama se actualizó con `main` (PR #16) mediante una fusión normal.

## 0.6.1 — Intensidad de uñas y probador de manos (aprobados el 7 de diciembre de 2026)

- La intensidad del esmalte aplica la misma opacidad al color base y al diseño: 0 % = uña natural, 50 % = parcial, 100 % = completo.
- Probador del Beauty Studio: los esmaltes se prueban en la vista de manos; el maquillaje facial vuelve al rostro.
- Sin cambios en los recursos gráficos. Detalle en `docs/UNAS_INTENSIDAD_PROBADOR.md`.

## 0.6.0 — Uñas premium (aprobadas el 7 de diciembre de 2026)

- Seis diseños premium de uñas a color en `nail-designs/` (`french`, `glitter`, `stars`, `hearts`, `leopard`, `chrome`), construidos sobre la máscara de uñas aprobada. Los dos esmaltes sólidos siguen igual. Aprobados.
- Registro y verificación en `docs/UNAS_PREMIUM.md`.

## 0.5.0 — Prendas y accesorios premium (aprobados el 7 de diciembre de 2026)

- Piloto 01: `items/top-butterfly-cami` y `items/top-heart-cami` (capas premium de las blusas iniciales de Nina y Lia). Refinamiento 1: costados ajustados al contorno del torso. Aprobadas.
- Lote 02: las seis blusas restantes del catálogo inicial (`top-star-tank`, `top-leopard-corset`, `top-baby-tee`, `top-lilac-puff`, `top-chrome-halter`, `top-knit-long`). Baby Tee, Lila Puff y Tejido Rosé aprobadas; refinamiento 1 del tank (tirantes) y de los costados derechos del tank, el corset y el chrome. Sin cambios en el catálogo, los personajes, los peinados, las máscaras ni las mecánicas.
- Las ocho blusas premium quedaron aprobadas.
- Lote 03: cinco pantalones y cuatro faldas (`pants-cargo-denim`, `pants-cargo-black`, `pants-flare-pink`, `pants-skinny-leather`, `pants-straight-light`, `skirt-pleated-pink`, `skirt-olive-utility`, `skirt-plaid`, `skirt-denim-mini`). Faldas aprobadas. Refinamiento 1 de los cinco pantalones: la pretina cubre la ropa interior en las caderas (cambios solo por encima de y 2352); pendientes de aprobación visual.
- Los cinco pantalones refinados quedaron aprobados: 17 prendas premium aprobadas (8 blusas, 5 pantalones y 4 faldas).
- Lote 04: cuatro vestidos (`dress-slip-satin`, `dress-star-bodycon`, `dress-babydoll`, `dress-glitter-mini`). El escote de Mini Disco Glitter ya cubre el sostén. Bodycon Star Night aprobado. Refinamiento 1 (solo alfa) del slip, el babydoll y el glitter: las puntas de los tirantes ya terminan sobre el hombro; pendientes de aprobación visual.
- Los cuatro vestidos quedaron aprobados: 21 prendas premium aprobadas.
- Lote 05: cinco chaquetas (`jacket-fur-pink`, `jacket-fur-black`, `jacket-moto`, `jacket-denim`, `jacket-bomber-lilac`). Refinamiento 1: los puños terminan por encima de la capa de manos (sin píxeles visibles desde y 2468) y se ensancharon los puños de la Bomber y la Denim. Pendientes de aprobación visual.
- Las cinco chaquetas quedaron aprobadas: 26 prendas premium aprobadas.
- Lote 06: nueve pares de calzado premium. Las botas altas ya no asoman con el Flare Rosa Satín y el orden de capas del motor actual funciona sin cambios. Pendientes de aprobación visual.
- Los nueve pares de calzado quedaron aprobados: 35 artículos premium aprobados.
- Lote 07: los 23 accesorios premium obligatorios (bolsos, lentes, aretes, collares, pulseras, accesorios de cabello y cinturones). Aprobados el 7 de diciembre de 2026: los 58 artículos del catálogo inicial tienen arte premium aprobado. Variantes de cinturón para el Babydoll (PR #13): con `dress-babydoll` puesto, Cinturón Tachas y Cinturón Café Oro usan una versión más ancha que sigue el vuelo (`items/variants/dress-babydoll/`). Es un cambio localizado del motor (`K.itemVariant` y la capa del cinturón en `Doll.tsx`).
- Registro de prendas, revisiones y aprobaciones en `docs/PRENDAS_PREMIUM.md`.

## 0.4.0 — Peinados premium (aprobados el 6 de diciembre de 2026)

- `hair/ponytail-high` (coleta alta voluminosa): capas trasera y delantera premium, compartidas por las cuatro muñecas. Es el peinado inicial de Lia. Aprobado.
- `hair/straight-long` (lacio largo raya al medio): capas trasera y delantera premium, compartidas por las cuatro muñecas. Es el peinado inicial de Vera. Aprobado.
- `hair/curls-long` (rizos largos con trencitas): capas trasera y delantera premium, compartidas por las cuatro muñecas. Es el peinado inicial de Sofi. Capa delantera refinada para dejar ver mangas, prendas y bolsos. Aprobado.
- `hair/bob` (bob pulido): capas trasera y delantera premium, compartidas por las cuatro muñecas. Aprobado.
- `hair/bangs-long` (flequillo recto largo): capas trasera y delantera premium, compartidas por las cuatro muñecas. Aprobado.
- `hair/space-buns` (space buns): capas trasera y delantera premium, compartidas por las cuatro muñecas. Contorno de las sienes refinado (refinamiento 1). Aprobado.
- `hair/braids-twin` (trenzas dobles): capas trasera y delantera premium, compartidas por las cuatro muñecas. Aprobado.
- `hair/half-up` (semirecogido ondulado): capas trasera y delantera premium. Aprobado, con las aberturas naturales entre las ondas.
- `hair/sleek-bun` (moño alto sleek): capa delantera premium (sin capa trasera). Aprobado. Con estos dos se completan los diez peinados del catálogo inicial.
- Inventario: `ASSETS_REQUIRED.md` muestra el estado de entrega; la ropa interior genérica queda como «No aplica» porque los cuerpos premium la incorporan.
- Sin cambios en el motor, los personajes aprobados, los tonos de piel ni las máscaras.
- Interfaz (cambio autorizado, documentado aparte en `docs/INTERFAZ_ENCUADRE_MOVIL.md`): en el vestidor móvil, los peinados altos (coleta, moños) reducen ligeramente la muñeca con origen en los pies para no quedar ocultos tras la barra de prendas. Los peinados normales y el escritorio no cambian. Aprobado.
- Registro de peinados y verificación en `docs/PEINADOS_PREMIUM.md`; capturas de cada peinado en `docs/capturas/peinados-<nombre>/`.

## 0.3.0 — Arte premium de Lia, Vera y Sofi (rama `premium-art-characters`)

- Integrados 48 recursos (16 por personaje): cuerpo, cabeza, manos, máscara de uñas y 12 máscaras faciales, derivados de la base aprobada de Nina.
- Sin cambios en el motor ni en los recursos de Nina.
- Verificación y capturas en `docs/capturas/personajes-premium/`.
- Revisión 1 de las cuatro cabezas (Nina incluida): unión oreja-mejilla suavizada y banda horizontal eliminada. Ver `docs/REVISIONES_ARTE.md`.

## 0.2.1 — Piloto de arte premium: Nina (rama `premium-art-nina`)

- Integrados 9 recursos premium de Nina: cuerpo, cabeza, manos, peinado «ondas largas» (trasero y delantero) y máscaras de labial, gloss, sombras y rubor.
- Motor: las capas PNG/WebP ya no capturan toques (antes el pelo premium tapaba las zonas táctiles del maquillaje).
- Motor: teñido del pelo por mapa de degradado (sombra → base → brillo) en lugar de multiplicar; los rubios, platinados y pasteles ya no salen apagados.
- Motor: el labial premium se aplica en dos pasadas (multiplicar + cobertura) para conservar el volumen y el brillo del labio.
- Motor: con cuerpo premium no se dibuja la ropa interior provisional encima (el cuerpo ya la trae integrada).
- Correcciones del piloto: `body.webp` sin rectángulos de estiramiento, `hair/waves-long/front.webp` con abertura curva, 8 máscaras faciales nuevas (delineados, pestañas, cejas, iluminador) y `nails-mask.webp`.
- Motor: cejas en modo normal para que también se vean los tonos claros (rubio).
- Motor: primer plano de la mano (vista `hands`) para aplicar esmalte sobre manos premium, con zona táctil propia; la mano vectorial queda solo para muñecas sin manos premium.
- Capturas, primeros planos y defectos señalados en `docs/capturas/nina-correcciones/`.
- Ajuste final de Nina: `body.webp` con sostén sin tirantes, `hands.webp` sin cortes en los dedos, `nails-mask.webp` para las diez uñas y `hair/waves-long/front.webp` sin líneas horizontales. Verificación en `docs/capturas/nina-ajuste-final/`.
- `hair/waves-long/front.webp`: corregido el zigzag junto a la raya derecha (mismo alfa y contorno). Verificación en `docs/capturas/nina-pelo-final/`.
- Pendiente para la versión premium de las prendas: el centro del sostén asoma levemente en los escotes en V de Mini Disco Glitter y Top Chrome Liquid.

## 0.2.0 — V2: rediseño visual (rama `visual-overhaul-v2`)

### Motor gráfico
- Registro de recursos premium (`src/engine/assets.ts`, `premium.ts`): los PNG/WebP/AVIF de `assets-premium/` se detectan al compilar y sustituyen capa por capa al arte vectorial provisional, sin cambiar código.
- Lienzo normalizado 2:5 con cajas opcionales por `.json`, variantes por personaje (`@nina`, `@lia`…) y prioridad AVIF > WebP > PNG.
- Tabla única de profundidad de capas (`src/engine/depth.ts`), compartida por el arte premium y el vectorial.
- Peinados en gris teñidos por color (filtro de multiplicación) + capa opcional de brillos.
- Maquillaje por máscaras en escala de grises con intensidad y modo de fusión por producto (multiplicar, screen, normal); uñas por máscara + calcomanías de diseño.
- Zonas táctiles normalizadas para maquillar sobre cabezas premium (configurables por `.json`).
- Iluminación de contorno, respiración suave de la muñeca y ráfaga de destellos al cambiar de prenda.
- Inventario exacto de recursos (`src/engine/inventory.ts`) y generador de `ASSETS_REQUIRED.md` (`npm run assets:inventory`).

### Interfaz
- Pantallas a pantalla completa, sin desplazamiento vertical de la página.
- Escenarios de fondo para inicio, vestidor, maquillaje, centro comercial y las 4 tiendas (vectoriales provisionales, sustituibles por ilustraciones premium).
- Vestidor, maquillaje y tiendas con la muñeca siempre visible: escenario con tarima iluminada + panel lateral (escritorio) o panel inferior expandible con categorías compactas y carruseles horizontales (celular).
- Barra superior tipo videojuego, botones cromados, centro comercial con 4 vitrinas, probador sobre el escenario.
- Personajes y favoritos en carrusel horizontal.
- Configuración → Recursos gráficos: progreso del arte premium cargado.

### Arte provisional (no definitivo)
- Ojos más almendrados con párpado pesado, volumen facial (sienes, pómulos, mandíbula, puente nasal) y textura de mechones en el pelo. Sigue siendo arte provisional hasta recibir los recursos premium.

## 0.1.0 — Primera versión
- Vestidor, estudio de maquillaje, 4 tiendas, favoritos, configuración, PWA sin conexión y guardado en IndexedDB.
- Respaldo de esta versión: rama `respaldo/dollitude-v1`.
