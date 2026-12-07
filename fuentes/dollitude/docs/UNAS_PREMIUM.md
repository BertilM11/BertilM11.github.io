# Diseños de uñas premium

Rama: `premium-art-nails`, creada desde `main` después de fusionar los PR #12 (prendas y accesorios) y #13 (cinturones del Babydoll). Paquete: `DOLLITUDE_UNAS_LOTE08.zip` (7 dic 2026). **Aprobados el 7 de diciembre de 2026.**

## Registro

| Esmalte (catálogo) | Archivo | SHA-256 | Recuadro útil | Estado |
|---|---|---|---|---|
| Francesa Clásica (`nail-french`, 45) | `nail-designs/french.webp` | `e90ea2a78aed06a5ad96c3e06035ce6bfb88bb62a4d85259d237c2368ea7a4d8` | x 403–1196, y 2622–2714 | Aprobado (7 dic 2026) |
| Glitter Lila (`nail-glitter`, 50) | `nail-designs/glitter.webp` | `7176b88b82ca33eaedba132d3ef7e60ef740f8a248c2d723b9e350af15acb324` | x 403–1196, y 2622–2714 | Aprobado (7 dic 2026) |
| Estrellitas (`nail-stars`, 55) | `nail-designs/stars.webp` | `d32ce82dc3b879c05e4c790d96513f862e341eb704d65a67960d2a9190c88991` | x 403–1196, y 2622–2714 | Aprobado (7 dic 2026) |
| Corazones (`nail-hearts`, 55) | `nail-designs/hearts.webp` | `ebda19c78705f67277b4c660819833386cab6430823c4e9758d7994dc374cd7d` | x 403–1196, y 2622–2714 | Aprobado (7 dic 2026) |
| Leopardo (`nail-leopard`, 55) | `nail-designs/leopard.webp` | `1f640370ca956b8dc5084394b3c048e3fb70af6224e96468fe3315a4a92af935` | x 403–1196, y 2622–2714 | Aprobado (7 dic 2026) |
| Chrome Espejo (`nail-chrome`, 50) | `nail-designs/chrome.webp` | `b7c9e8d18aad107d0d2a784ffe3452696f9b7c1a3f8ca43cc77cac7b302dce83` | x 403–1196, y 2622–2714 | Aprobado (7 dic 2026) |

## Verificación

- **Archivos:** las seis huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA, los recuadros y los píxeles visibles (2044 por diseño) coinciden con `validacion.json`.
- **Recursos anteriores:** los 143 archivos premium anteriores no cambiaron (143 de 143 huellas iguales: los 141 recursos y las dos variantes de cinturón). Máscaras, personajes, prendas, peinados, accesorios, catálogo, motor y mecánicas sin cambios.
- **Capas a color:** las seis traen color propio (saturación media de 8,5 en chrome a 90,7 en corazones). No son máscaras en escala de grises.
- **Alineación:** cada diseño tiene 10 uñas separadas (alfa > 128) que cubren el 100 % de la máscara de uñas aprobada.
- **Sin color fuera de la uña:** 0 píxeles fuera de la máscara y 0 fuera de las manos de las cuatro muñecas (las cuatro máscaras de uñas son idénticas).
- **Primer plano de las manos:** estrellas, corazones, manchas de leopardo, destellos del glitter, reflejo cromado y borde blanco de la francesa se distinguen en la vista de uñas del estudio de maquillaje y en los cuatro tonos de piel. En el cuerpo entero los motivos se ven como un color con textura, por el tamaño de la uña.
- **Esmaltes sólidos:** Rosa Barbie y Noir siguen pintándose con la máscara, sin capa de diseño encima.
- **Juego (celular 390 × 844 y escritorio 1440 × 900):**
  - Beauty Studio: compra de Chrome, Glitter, Estrellitas y Corazones (carrito de 4 líneas); los otros cuatro esmaltes ya eran «Tuyo» (looks iniciales).
  - Estudio de maquillaje, herramienta Uñas, con las cuatro muñecas: los ocho esmaltes se aplican con un toque sobre la mano.
  - Al deslizar sobre la mano sube la intensidad (55 % → 100 %) y el control deslizante la fija (20 %).
  - Deshacer recupera el paso anterior; «Quitar uñas» y «Limpiar todo» borran el esmalte y su diseño.
  - «Look original» recupera el esmalte inicial de cada muñeca (francesa en Lia y leopardo en Sofi, con su diseño premium).
  - El esmalte se conserva al recargar. Sin desplazamiento vertical ni errores en la consola.
- 37 pruebas, lint, TypeScript y compilación correctos.

## Observaciones (sin cambios en el motor)

> Actualización: ambas observaciones se resolvieron en la rama `premium-nails-intensity`, con autorización del 7 dic 2026. Ver `UNAS_INTENSIDAD_PROBADOR.md`.

- **Intensidad con diseño:** el motor dibuja el esmalte base con la opacidad de la intensidad (0,55 + 0,45 × intensidad) y el diseño encima con opacidad fija (su propio alfa, de media 166 de 255). Por eso, con los seis diseños la intensidad solo aclara u oscurece el fondo que se transparenta, y el motivo se ve casi igual de 0 % a 100 %. Si se quiere que el motivo también se atenúe, habría que aplicar la intensidad a la capa del diseño en `Doll.tsx` (cambio localizado; no se hizo sin autorización).
- **Probador del Beauty Studio:** como ya ocurría, al probar un esmalte se muestra la vista del rostro, así que el esmalte no se ve en el probador. Sí se ve en el estudio de maquillaje y en la muñeca.

Capturas: `docs/capturas/unas-lote-08/`.
