# Escenarios premium

Rama: `premium-art-scenes`, creada desde `main` después de fusionar el PR #14 (uñas). Los ocho escenarios llegan por lotes; este PR queda abierto hasta tener los ocho.

## Registro

| Escenario | Archivo | SHA-256 | Formato | Estado |
|---|---|---|---|---|
| Inicio (portada y configuración; respaldo del menú) | `scenes/home.webp` | `9b5978758a4f2448bdc13ce86887e48a2d7a52070df4863a76ed67e44b379afa` | 2560 × 1440, RGB, WebP calidad 80, 270 KB | Aprobado (7 dic 2026) |
| Vestidor | `scenes/wardrobe.webp` | — | — | Pendiente de entrega |
| Maquillaje | `scenes/makeup.webp` | — | — | Pendiente de entrega |
| Centro comercial | `scenes/mall.webp` | — | — | Pendiente de entrega |
| Fashion Boutique | `scenes/store-fashion.webp` | — | — | Pendiente de entrega |
| Shoe Store | `scenes/store-shoes.webp` | — | — | Pendiente de entrega |
| Beauty Studio | `scenes/store-beauty.webp` | — | — | Pendiente de entrega |
| Accessories Store | `scenes/store-accessories.webp` | — | — | Pendiente de entrega |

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
