# Ajuste de interfaz: descripciones de las tiendas en el centro comercial

Rama `premium-art-scenes` (PR #15), en un commit separado. Autorizado expresamente el 7 de diciembre de 2026.

## Problema

Con el fondo premium `mall.webp`, la descripción de cada acceso («Blusas, pantalones, faldas…») quedaba en el límite de legibilidad:
- color `var(--muted)` = `#d9b5cf`, 12,5 px;
- **4,3:1** sobre el color mediano del fondo y **3,6:1** sobre las vetas más claras del mármol.

## Cambio (solo CSS, `src/styles/game.css`)

```css
.storefront small {
  color: var(--pink-200);   /* antes var(--muted) */
  font-size: 12.5px;
}
```

`--pink-200` (`#ffd6ec`) ya forma parte de la paleta de la interfaz. Solo cambia el color del texto: no cambian el tamaño, la tipografía, el cristal de los accesos, la posición ni el fondo.

## Verificación

Contraste del texto medido en los cinco tamaños de pantalla (celular 390 × 844 y 844 × 390, tablet 768 × 1024 y 1024 × 768, escritorio 1440 × 900), en las cuatro descripciones. Peor caso de los 20 textos:

| Fondo bajo el texto | Antes | Después |
|---|---|---|
| Color mediano | 4,3:1 | **6,1:1** |
| Zonas más claras del mármol (percentil 95) | 3,6:1 | **4,6:1** |

Capturas: `docs/capturas/interfaz-contraste-final/descripciones_centro_comercial_antes_despues.png`.
