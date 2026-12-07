# Ajuste de interfaz: texto de ayuda del estudio de maquillaje

Rama `premium-art-scenes` (PR #15), en un commit separado del escenario. Autorizado expresamente y **aprobado el 7 de diciembre de 2026**.

## Problema

El texto «Toca o desliza sobre…» (`.stage-hint`, `MakeupStudio.tsx`) no tenía estilo propio y quedaba sobre el espejo. Solo aparece en tablet horizontal y escritorio; en celular ya estaba oculto. Su contraste era bajo:
- 2,1–2,8:1 con el escenario provisional;
- 1,9–3,4:1 con `makeup.webp` (peor caso: junto a los focos).

## Cambio (solo CSS, `src/styles/game.css`)

```css
.face-stage .stage-hint {
  position: relative;
  z-index: 1;
  padding: 6px 10px;
  margin-inline: -10px;            /* compensa el relleno horizontal */
  transform: translateX(-10px);    /* desplazamiento solo visual */
  border-radius: 14px;
  background: var(--glass-strong); /* rgba(48, 14, 44, 0.78), el cristal oscuro de la interfaz */
  box-shadow: inset 0 0 0 1.2px rgba(255, 200, 230, 0.4); /* borde de los botones píldora */
  backdrop-filter: blur(6px);
  pointer-events: none;
}
```

**Por qué no cambia la maquetación:**
- El texto es un elemento flexible junto al rostro o la mano. El margen negativo anula el relleno horizontal, así que la caja ocupa lo mismo que antes y el reparto de espacio no cambia.
- El relleno vertical no afecta al ancho.
- `transform` solo mueve la píldora en pantalla, 10 px a la izquierda, para que su borde derecho no quede recortado por el escenario.
- `pointer-events: none` evita que la píldora intercepte toques.

## Verificación

- **Geometría:** comparé la versión anterior y la ajustada en los cinco tamaños (celular 390 × 844 y 844 × 390, tablet 768 × 1024 y 1024 × 768, escritorio 1440 × 900), en las vistas de rostro y de manos. El escenario, el rostro o la mano, las 5 zonas táctiles, el panel y sus 20 controles quedan **idénticos, coordenada por coordenada**. Solo cambia la caja del texto de ayuda.
- **Contraste** del texto (rgb 255, 240, 248), medido en las capturas:

| Tamaño y vista | Antes | Después |
|---|---|---|
| Tablet horizontal, rostro | 2,5:1 | 10,8:1 |
| Tablet horizontal, manos | 2,5:1 | 10,9:1 |
| Escritorio, rostro | 2,7:1 | 10,9:1 |
| Escritorio, manos | 2,8:1 | 11,2:1 |

  En el peor caso teórico, con la píldora sobre blanco puro (un foco), el contraste es de 8,2:1. Supera el mínimo de 4,5:1.
- **Pruebas:** 39 pruebas, lint, TypeScript y compilación correctos.
- **Recursos:** ninguno modificado; los 150 recursos obligatorios anteriores mantienen sus huellas.

Capturas: `docs/capturas/interfaz-maquillaje/`.
