# Revisión final — DOLLITUDE 1.0.0, primera edición premium completa

Fecha: 7 de diciembre de 2026. Rama `premium-art-scenes` (PR #15). Esta versión es la base oficial de DOLLITUDE. Etiqueta Git: `dollitude-v1.0.0`.

Durante el cierre no se generaron recursos nuevos, no se cambiaron personajes y no se añadieron mecánicas. Los únicos cambios de código son los dos ajustes de contraste autorizados (solo CSS) y el número de versión.

## Resultados

Las pruebas en navegador se hicieron con Playwright y Chromium sobre la compilación de producción servida en `/dollitude/`, en celular (390 × 844) y escritorio (1440 × 900). El encuadre y el contraste se midieron además en 844 × 390, 768 × 1024 y 1024 × 768.

| Comprobación | Resultado |
|---|---|
| Cuatro muñecas (Nina, Lia, Vera, Sofi) | Verificado |
| 58 artículos de moda × 4 muñecas, en el vestidor | 58/58 en cada muñeca y tamaño: la tarjeta queda marcada y la capa premium aparece en la muñeca |
| 10 peinados × 4 muñecas | 10/10: cada peinado usa su propia capa premium |
| 8 tintes × 4 muñecas | 8/8: el degradado del cabello usa el color del tinte |
| 40 productos de maquillaje (32 faciales y 8 esmaltes) × 4 muñecas | 40/40 en celular y escritorio; cada producto pinta su zona y los esmaltes, su diseño |
| Intensidad, toque, deslizamiento, comparar, deshacer y aviso de zona | Verificado: 55 % → 70 % → 100 %; el control al 30 % da opacidad 0,41 |
| Compras y carrito | 51 productos al carrito → compra → carrito vacío → 116/116 productos «Tuyo» (26 + 9 + 58 + 23) |
| Probadores | Fashion, Shoes y Accessories en cuerpo completo; Beauty Studio en rostro con el labial y en manos con el esmalte; las 4 muñecas |
| Favoritos | Guardar, ver, renombrar, usar y eliminar |
| Persistencia (después de recargar) | Se conservan la muñeca activa, el conjunto (22 capas), el peinado, el tinte, el maquillaje, el esmalte, los favoritos, el inventario y el carrito vacío |
| Navegación | Centro comercial ↔ cuatro tiendas en los cinco tamaños; el centro comercial es solo decorativo |
| Encuadre en 5 tamaños | Sin desplazamiento horizontal ni vertical. El escenario, la muñeca, la tarima, las zonas, el panel y los controles quedan en la misma posición que con los escenarios provisionales |
| PWA instalable | Manifiesto con nombre, `start_url` y `scope` relativos, `display: standalone`, color de tema e iconos de 192, 512 y 512 *maskable* (todos responden 200). El service worker se activa y controla la página |
| Actualización de caché | Al publicar una compilación nueva, el service worker (`autoUpdate`) se instala, se activa y sirve el paquete nuevo tras recargar. La precaché se reemplaza (una sola caché, 169 entradas) |
| Sin conexión | Portada, menú, vestidor (21 capas), maquillaje, centro comercial, las cuatro tiendas y configuración cargan sus fondos premium de 2560 px |
| 158 recursos premium | 158/158 coinciden con las huellas de entrega (`docs/RECURSOS_PREMIUM_SHA256.txt`) |
| Pruebas automáticas | 39/39 (Vitest), lint (oxlint) sin avisos, TypeScript sin errores, compilación correcta |
| CodeQL y analizar | Correctos en GitHub (ver el PR #15) |
| Errores en consola | Ninguno en todos los recorridos |

## Contraste (texto sobre el color mediano del fondo, peor caso entre los cinco tamaños)

| Elemento | Resultado |
|---|---|
| Descripciones de las tiendas en el centro comercial (ajuste final) | 6,1:1 (4,6:1 sobre las zonas más claras del mármol) |
| Pestaña activa (ajuste final) | 6,7:1; entre 5,05:1 y 10:1 sobre el degradado |
| Pestañas inactivas, nombres de productos, precios | ≥ 4,7:1, ≥ 5,8:1 y ≥ 5,4:1 |
| Texto de ayuda del maquillaje | 10,8–11,2:1 |
| Títulos y fichas del probador | ≥ 5,8:1 y ≥ 8,6:1 |

## Limitaciones conocidas

- **Escenarios escalados:** los ocho escenarios se generaron a 1672 × 941 y se escalaron a 2560 × 1440. En pantallas grandes o de alta densidad pueden verse algo menos nítidos que los personajes.
- **Recorte en celular:** en vertical, el recorte central del centro comercial y de las tiendas oculta parte de la mercancía lateral. Es intencional y no afecta a los controles.
- **Probador de calzado en celular:** la ficha del probador tapa parcialmente los pies de la muñeca. Es el diseño aprobado de la interfaz, que no cambió.
- **Deshacer en el maquillaje:** registra un punto por cada toque o deslizamiento sobre la cara. Mover el control de intensidad con el teclado no crea un punto propio. Es el comportamiento aprobado.
- **Arte vectorial de respaldo:** el arte vectorial sigue en el código como respaldo si falta un recurso premium; con la edición completa no se usa.
- **Navegadores probados:** las pruebas de navegador usan Chromium. Safari en iOS se verificó en etapas anteriores, pero no se repitió en este cierre.

## Posibles mejoras futuras (requieren autorización)

- Escenarios generados de forma nativa a 2560 × 1440 o en WebP con varias resoluciones (`srcset`), para más nitidez y menos peso en celular.
- Encuadre del fondo por pantalla (`object-position`) para mostrar más mercancía en celulares en vertical.
- Pruebas automáticas de extremo a extremo con Playwright en la integración continua, para repetir esta revisión en cada pull request.
- Comprobación automática de huellas de `assets-premium/` en la integración continua.
- Aviso «Nueva versión disponible» al actualizar la PWA (hoy se actualiza sola al recargar).
- Revisión de accesibilidad con lector de pantalla y de movimiento reducido en las animaciones.

Capturas de la versión 1.0.0 en los cinco tamaños: `docs/capturas/revision-final-1.0.0/`.
