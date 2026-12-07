# Escenarios premium

Rama: `premium-art-scenes`, creada desde `main` después de fusionar el PR #14 (uñas). Los ocho escenarios llegan por lotes; este PR queda abierto hasta tener los ocho.

## Registro

| Escenario | Archivo | SHA-256 | Formato | Estado |
|---|---|---|---|---|
| Inicio (portada, pantalla de inicio y configuración) | `scenes/home.webp` | `9b5978758a4f2448bdc13ce86887e48a2d7a52070df4863a76ed67e44b379afa` | 2560 × 1440, RGB, WebP calidad 80, 270 KB | Pendiente de aprobación visual |
| Vestidor | `scenes/wardrobe.webp` | — | — | Pendiente de entrega |
| Maquillaje | `scenes/makeup.webp` | — | — | Pendiente de entrega |
| Centro comercial | `scenes/mall.webp` | — | — | Pendiente de entrega |
| Fashion Boutique | `scenes/store-fashion.webp` | — | — | Pendiente de entrega |
| Shoe Store | `scenes/store-shoes.webp` | — | — | Pendiente de entrega |
| Beauty Studio | `scenes/store-beauty.webp` | — | — | Pendiente de entrega |
| Accessories Store | `scenes/store-accessories.webp` | — | — | Pendiente de entrega |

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

**Ajuste de interfaz:** sombra oscura del logotipo con el fondo premium; documentado por separado en `INTERFAZ_ESCENARIO_INICIO.md`.

**Pendiente — tarima duplicada en la pantalla de inicio.** El fondo incluye una tarima iluminada (x ≈ 724–1836, y ≈ 836–1000 en el lienzo 2560 × 1440). En la portada coincide con el grupo de muñecas y queda bien. En la pantalla de inicio, la interfaz ya dibuja su propia tarima (`.stage-platform`) bajo la muñeca activa, así que se ven dos:
- En celular y tablet verticales, la del fondo queda a la altura de los muslos de la muñeca y la de la interfaz bajo sus pies.
- En horizontal y escritorio, la del fondo queda detrás del menú central y la de la interfaz bajo la muñeca, a la izquierda.

No se ocultó ninguna para no cambiar el diseño aprobado. Opciones para decidir:
- una versión del fondo sin tarima para la pantalla de inicio;
- ocultar la tarima de la interfaz solo con este fondo, aunque no quedaría alineada con la muñeca.

Capturas: `docs/capturas/escenario-inicio/`.
