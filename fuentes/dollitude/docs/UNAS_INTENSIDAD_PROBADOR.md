# Uñas: intensidad del diseño y probador de manos

Rama `premium-nails-intensity` (desde `main`). Cambio funcional autorizado expresamente el 7 de diciembre de 2026. **Aprobado el 7 de diciembre de 2026 y fusionado (PR #16).**

No se modificó ningún recurso gráfico: los 149 archivos de `assets-premium/` tienen las mismas huellas SHA-256 que en `main`.

## 1. La intensidad afecta al color base y al diseño

| Intensidad | Color base | Diseño (french, chrome, glitter, stars, hearts, leopard) |
|---|---|---|
| 0 % | invisible: uña natural | invisible |
| 50 % | opacidad 0,5 | opacidad 0,5: parcialmente visible |
| 100 % | opacidad 1 | opacidad 1: diseño completo |

- Antes, el color base usaba `0,55 + 0,45 × intensidad` (nunca bajaba del 55 %) y el diseño tenía opacidad fija.
- Ahora ambas capas usan la misma función lineal `nailStrength(intensidad)` (`src/engine/nails.ts`), en:
  - `src/engine/Doll.tsx`: manos premium (máscara + capa `nail-designs/<variante>`).
  - `src/engine/Body.tsx`: manos vectoriales de respaldo.
  - `src/screens/MakeupStudio.tsx`: mano de respaldo del estudio, que ahora dibuja debajo la uña natural.
- Las aplicaciones nuevas conservan su intensidad inicial (55 % en el estudio y 75 % en el probador). Tocar o deslizar sobre la uña la sube como antes.

## 2. Probador del Beauty Studio

`src/screens/Shop.tsx`:
- Al tocar un **esmalte**, el probador cambia solo a la vista de **manos** (la misma del estudio de maquillaje).
- Al tocar **maquillaje facial**, peinado o color de cabello, vuelve al **rostro**.
- Las prendas siguen en cuerpo completo.
- Si una muñeca no tuviera manos premium, el esmalte se prueba en cuerpo completo.

## Verificación

- **Pruebas automáticas:** 39 en total; dos nuevas:
  - intensidad 0 / 50 / 100 % en el color base y en el diseño;
  - probador manos → rostro → manos.
- **Lint, TypeScript y compilación:** correctos.
- **Navegador (celular 390 × 844 y escritorio 1440 × 900), compilación de producción:**
  - **Ocho esmaltes × cuatro muñecas (Nina, Lia, Vera, Sofi) × 0 / 50 / 100 %:** la opacidad del color base y del diseño coincide con la intensidad en los 96 casos de cada tamaño. Los sólidos no tienen capa de diseño; los seis con diseño tienen exactamente una.
  - **Probador:** los ocho esmaltes muestran las manos; los dos labiales muestran el rostro; al volver a un esmalte, regresa a las manos.
  - **Compras:** carrito, compra y confirmación funcionan; los ocho esmaltes quedan como «Tuyo».
  - **Controles de maquillaje:**
    - Deshacer, Quitar, Deshacer después de Quitar, Limpiar todo y Look original funcionan.
    - El labial se aplica en su zona y su control de intensidad responde.
    - No hay desplazamiento vertical.
  - **Persistencia:** después de recargar, Sofi conserva Corazones al 50 % (color base y diseño a 0,5).
  - **Consola:** sin errores.

Capturas: `docs/capturas/unas-intensidad-probador/`.
