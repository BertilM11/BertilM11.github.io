# Ajuste de interfaz: texto de las pestañas activas

Rama `premium-art-scenes` (PR #15), en un commit separado. Autorizado expresamente el 7 de diciembre de 2026.

## Problema

La pestaña de categoría activa de las tiendas (`.tab.on`: Todo, Blusas, Plataformas…) usaba texto blanco (`#fff0f8`) sobre el degradado rosa `#ff9fd0 → #e04b98`. Su contraste era de **1,7:1** en la parte clara y **3,4:1** en la oscura (2,5:1 medido de media), con cualquier fondo de escenario.

## Cambio (solo CSS, `src/styles/global.css`)

```css
.tab.on {
  color: var(--plum-900);  /* #1e0a1b; antes heredaba el blanco */
  background: linear-gradient(180deg, #ff9fd0, #e04b98);  /* sin cambios */
  box-shadow: 0 0 14px rgba(255, 79, 167, 0.5);           /* sin cambios */
}
```

Se conservan el degradado rosa, el brillo exterior y la forma de píldora, que son el estado visual de selección. Solo el texto de la pestaña activa pasa a ciruela oscuro (`--plum-900`, de la paleta existente). Las pestañas inactivas no cambian.

## Verificación

- **Contraste teórico** del texto `#1e0a1b` sobre el degradado: **10,0:1** con `#ff9fd0` y **5,05:1** con `#e04b98`. Supera 4,5:1 en todo el degradado.
- **Contraste medido** en los cinco tamaños, en las cuatro tiendas: **6,7:1** sobre el color mediano de la pestaña (antes 2,5:1) y **8,7:1** en su zona más clara (antes 1,8:1).
- El tamaño, la posición y el orden de las pestañas no cambian.

Capturas: `docs/capturas/interfaz-contraste-final/pestana_activa_antes_despues.png`.
