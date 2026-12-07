# DOLLITUDE V2 — Recursos gráficos requeridos

> Archivo generado por `npm run assets:inventory` a partir del motor (`src/engine/inventory.ts`). No lo edites a mano: si cambia el catálogo, vuelve a generarlo.

**Total: 155 recursos obligatorios** y 129 opcionales (1 no aplicable).

| Grupo | Obligatorios | Opcionales | No aplica |
|---|---:|---:|---:|
| Personajes | 16 | 0 | 1 |
| Máscaras de maquillaje | 48 | 0 | 0 |
| Peinados | 19 | 10 | 0 |
| Prendas y accesorios | 58 | 10 | 0 |
| Diseños de uñas | 6 | 0 | 0 |
| Escenarios | 8 | 1 | 0 |
| Miniaturas | 0 | 108 | 0 |

### Estado de entrega

**155 de 155 obligatorios entregados** (1 de 129 opcionales). No aplica: `assets-premium/characters/base/underwear.webp` (lo cubren los cuerpos premium).

| Grupo | Entregados | Obligatorios | Pendientes |
|---|---:|---:|---:|
| Personajes | 16 | 16 | 0 |
| Máscaras de maquillaje | 48 | 48 | 0 |
| Peinados | 19 | 19 | 0 |
| Prendas y accesorios | 58 | 58 | 0 |
| Diseños de uñas | 6 | 6 | 0 |
| Escenarios | 8 | 8 | 0 |

Mientras un recurso no exista, el juego usa el **arte vectorial provisional** (no es arte final). En Configuración → *Recursos gráficos* se ve cuántos están cargados.

## 1. Cómo se incorporan (sin reprogramar)

1. Guarda el archivo en `fuentes/dollitude/assets-premium/` con la **ruta y el nombre exactos** de las tablas (por ejemplo `assets-premium/items/top-heart-cami.webp`).
2. Ejecuta `npm run build` (o `npm run publish:site`). Vite detecta el archivo y el motor lo usa automáticamente en lugar del dibujo provisional.
3. Formatos aceptados: `.webp`, `.png` o `.avif` (si hay varios, gana AVIF > WebP > PNG).
4. **Variante por personaje**: si una prenda o peinado necesita un ajuste para una muñeca concreta, agrega `<nombre>@<personaje>.webp` (p. ej. `items/jacket-moto@sofi.webp`). Se usa solo para esa muñeca; las demás usan el genérico.
5. **Caja recortada (opcional)**: para ahorrar peso puedes exportar solo el área ocupada y crear un `.json` con el mismo nombre: `{ "box": { "x": 0.25, "y": 0.36, "w": 0.5, "h": 0.17 } }` (valores normalizados 0–1 respecto al lienzo completo).

## 2. Lienzo, postura y perspectiva (todas las capas de la muñeca)

- **Lienzo**: 1600 × 4000 px (lienzo completo 2:5). Proporción **2:5** obligatoria. Cualquier tamaño con esa proporción funciona; se recomienda 1600 × 4000 px para que el rostro se vea nítido en el estudio de maquillaje (zoom ≈ 4×).
- **Fondo**: transparente (canal alfa), salvo las máscaras (ver §4).
- **Todas las capas se exportan alineadas sobre el mismo lienzo completo**, como un papel de muñeca: si se superponen en un editor deben encajar sin moverlas.
- **Estilo**: render 2.5D / 3D prerenderizado de muñeca fashion Y2K, luz principal suave desde arriba a la izquierda, luz de contorno rosa tenue a la derecha, sin sombra proyectada en el suelo (el juego la añade).
- **Postura estándar única** para las 4 muñecas: frente a cámara, cámara a la altura del pecho con lente larga (casi ortográfica), cabeza recta, brazos relajados a los costados ligeramente separados del torso, manos abiertas con los dedos juntos, piernas juntas, pies en punta hacia abajo.
- **Proporciones**: cabeza grande (≈ 25 % de la altura total), cuello fino, torso y piernas estilizados. Las 4 muñecas comparten **exactamente la misma silueta corporal** para que toda la ropa sea compatible; cambian piel, rostro y pelo.
- **Rostro**: ojos grandes **almendrados** con la esquina exterior elevada (no redondos), párpado superior pesado que cubre parte del iris, labios voluminosos, nariz pequeña. La cabeza se entrega **sin maquillaje** (el juego lo aplica) y **sin pelo** (el pelo es otra capa).

### Coordenadas de anclaje normalizadas (x, y en 0–1 sobre el lienzo)

| Punto | x | y |
|---|---:|---:|
| headCenter | 0.5000 | 0.2100 |
| eyeL | 0.3950 | 0.2240 |
| eyeR | 0.6050 | 0.2240 |
| mouth | 0.5000 | 0.2960 |
| earL | 0.2525 | 0.2380 |
| earR | 0.7475 | 0.2380 |
| neck | 0.5000 | 0.3720 |
| shoulderL | 0.3500 | 0.3960 |
| shoulderR | 0.6500 | 0.3960 |
| waist | 0.5000 | 0.5100 |
| hips | 0.5000 | 0.5850 |
| handL | 0.2800 | 0.6480 |
| handR | 0.7200 | 0.6480 |
| ankleL | 0.4425 | 0.9050 |
| ankleR | 0.5575 | 0.9050 |

> El lienzo del motor mide 400 × 1000 unidades; el JSON de recortes usa la misma escala normalizada. En una exportación de 1600 × 4000 px, multiplica x por 1600 e y por 4000 (p. ej. la boca está en 800, 1184 px).

### Orden de profundidad (menor = más atrás)

| Capa | Profundidad |
|---|---:|
| hairBack | 10 |
| itemBack | 15 |
| body | 20 |
| basics | 30 |
| shoesUnder | 40 |
| bottom | 50 |
| shoesOver | 55 |
| top | 60 |
| dress | 62 |
| belt | 70 |
| necklace | 75 |
| jacket | 80 |
| hands | 90 |
| nails | 92 |
| bracelet | 95 |
| bag | 100 |
| head | 110 |
| makeup | 120 |
| earrings | 130 |
| hairFront | 140 |
| hairAccessory | 150 |
| glasses | 160 |

Los zapatos usan `shoesUnder` cuando la prenda inferior es un pantalón ancho, recto o acampanado (el bajo cae sobre el zapato) y `shoesOver` con faldas, vestidos o pantalones ajustados (la bota cubre la pierna). Por eso **los pantalones anchos deben cubrir el empeine** y **las botas deben dibujarse completas** hasta su caña.

## 3. Peinados (capas en gris que se tiñen)

- Exportar en **escala de grises clara** (luces casi blancas, sombras grises medias, sin negro puro): el juego multiplica por el color de cabello elegido (8 colores).
- `back` = todo lo que va detrás de la cabeza y la espalda. `front` = coronilla, raya, flequillo y mechones que caen delante de hombros/pecho.
- `front-shine` (opcional) = solo reflejos blancos sobre transparente; se suma en modo «screen».
- Deben encajar sobre la cabeza estándar (que se entrega calva) de las 4 muñecas.

## 4. Máscaras de maquillaje y uñas

- **Formato**: escala de grises, **fondo negro sólido**, **blanco = 100 % de aplicación**, grises = aplicación parcial (bordes suaves y degradados naturales).
- Mismo lienzo y alineación que la cabeza de cada muñeca (1600 × 4000 px (lienzo completo 2:5)).
- El juego pinta el color del producto a través de la máscara con su intensidad (0–100 %) y un modo de fusión: sombras y rubor en *multiplicar*, iluminador y gloss en *screen*, labial y delineado en *normal*.
- Las **pestañas** se entregan también como máscara (blanco = pestaña) y se pintan del color del producto.
- Zonas táctiles: por defecto se usan las de `DEFAULT_ZONES`; si una cabeza lo necesita, su `characters/<id>/head.json` puede declarar `"zones"` (labios, ojos, mejillas, cejas) en coordenadas normalizadas.

## 5. Escenarios

- **2560 × 1440 px, WebP, fondo sólido** (sin transparencia), perspectiva frontal a la altura de los ojos.
- En celular vertical se recorta al centro (≈ 30 % del ancho): deja el **tercio central despejado** para la muñeca y pon los elementos importantes cerca del centro vertical.
- No incluyas tarima ni sombra de la muñeca: el juego dibuja su propia plataforma iluminada.

## 6. Inventario exacto

### Personajes (16 obligatorios, 1 no aplicable)

| Archivo | Entregado | Dimensiones | Formato | Fondo | Tipo | Capa (prof.) | Compatibilidad | Oblig. | Notas |
|---|:-:|---|---|---|---|---|---|:-:|---|
| `assets-premium/characters/nina/body.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | body (20) | Solo Nina | Sí | Cuerpo completo sin cabeza ni manos, pose frontal estándar, piel de Nina. |
| `assets-premium/characters/nina/head.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | head (110) | Solo Nina | Sí | Cabeza y cuello SIN maquillaje, sin pelo (calva bajo el peinado) y con orejas. Ojos almendrados con pestaña natural mínima. |
| `assets-premium/characters/nina/hands.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hands (90) | Solo Nina | Sí | Solo las dos manos (van sobre las mangas), uñas al natural. |
| `assets-premium/characters/nina/nails-mask.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | nails (92) | Solo Nina | Sí | Fondo negro, uñas en blanco. La tiñe el esmalte. |
| `assets-premium/characters/lia/body.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | body (20) | Solo Lia | Sí | Cuerpo completo sin cabeza ni manos, pose frontal estándar, piel de Lia. |
| `assets-premium/characters/lia/head.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | head (110) | Solo Lia | Sí | Cabeza y cuello SIN maquillaje, sin pelo (calva bajo el peinado) y con orejas. Ojos almendrados con pestaña natural mínima. |
| `assets-premium/characters/lia/hands.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hands (90) | Solo Lia | Sí | Solo las dos manos (van sobre las mangas), uñas al natural. |
| `assets-premium/characters/lia/nails-mask.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | nails (92) | Solo Lia | Sí | Fondo negro, uñas en blanco. La tiñe el esmalte. |
| `assets-premium/characters/vera/body.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | body (20) | Solo Vera | Sí | Cuerpo completo sin cabeza ni manos, pose frontal estándar, piel de Vera. |
| `assets-premium/characters/vera/head.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | head (110) | Solo Vera | Sí | Cabeza y cuello SIN maquillaje, sin pelo (calva bajo el peinado) y con orejas. Ojos almendrados con pestaña natural mínima. |
| `assets-premium/characters/vera/hands.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hands (90) | Solo Vera | Sí | Solo las dos manos (van sobre las mangas), uñas al natural. |
| `assets-premium/characters/vera/nails-mask.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | nails (92) | Solo Vera | Sí | Fondo negro, uñas en blanco. La tiñe el esmalte. |
| `assets-premium/characters/sofi/body.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | body (20) | Solo Sofi | Sí | Cuerpo completo sin cabeza ni manos, pose frontal estándar, piel de Sofi. |
| `assets-premium/characters/sofi/head.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | head (110) | Solo Sofi | Sí | Cabeza y cuello SIN maquillaje, sin pelo (calva bajo el peinado) y con orejas. Ojos almendrados con pestaña natural mínima. |
| `assets-premium/characters/sofi/hands.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hands (90) | Solo Sofi | Sí | Solo las dos manos (van sobre las mangas), uñas al natural. |
| `assets-premium/characters/sofi/nails-mask.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | nails (92) | Solo Sofi | Sí | Fondo negro, uñas en blanco. La tiñe el esmalte. |
| `assets-premium/characters/base/underwear.webp` | No aplica | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | basics (30) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No aplica | No aplica: los cuerpos premium aprobados de las cuatro muñecas ya incorporan la ropa interior, y con cuerpo premium el motor no dibuja la provisional. Solo haría falta si se volviera a un cuerpo sin ropa interior integrada. |

### Máscaras de maquillaje (48 obligatorios)

| Archivo | Entregado | Dimensiones | Formato | Fondo | Tipo | Capa (prof.) | Compatibilidad | Oblig. | Notas |
|---|:-:|---|---|---|---|---|---|:-:|---|
| `assets-premium/masks/nina/lips.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Ambos labios; borde suave de 2–3 px. Lo tiñe el labial. |
| `assets-premium/masks/nina/gloss.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Solo los reflejos húmedos del labio inferior y superior. |
| `assets-premium/masks/nina/eyeshadow.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Párpado móvil hasta debajo de la ceja, degradado hacia arriba. |
| `assets-premium/masks/nina/eyeliner-wing.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Línea superior con ala corta. |
| `assets-premium/masks/nina/eyeliner-cat.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Línea superior con ala larga + línea inferior externa. |
| `assets-premium/masks/nina/eyeliner-smoky.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Ahumado difuminado arriba y abajo. |
| `assets-premium/masks/nina/lashes-natural.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Pestañas postizas naturales (blanco = pestaña). |
| `assets-premium/masks/nina/lashes-volume.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Pestañas de volumen. |
| `assets-premium/masks/nina/lashes-drama.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Pestañas largas en mechones hacia la esquina externa. |
| `assets-premium/masks/nina/blush.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Pómulos, degradado radial muy suave. |
| `assets-premium/masks/nina/highlighter.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Pómulos altos, puente nasal, arco de cupido y mentón. |
| `assets-premium/masks/nina/brows.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Nina | Sí | Fondo negro; blanco = 100 % de producto. Forma de las cejas; la tiñe el producto de cejas. |
| `assets-premium/masks/lia/lips.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Ambos labios; borde suave de 2–3 px. Lo tiñe el labial. |
| `assets-premium/masks/lia/gloss.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Solo los reflejos húmedos del labio inferior y superior. |
| `assets-premium/masks/lia/eyeshadow.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Párpado móvil hasta debajo de la ceja, degradado hacia arriba. |
| `assets-premium/masks/lia/eyeliner-wing.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Línea superior con ala corta. |
| `assets-premium/masks/lia/eyeliner-cat.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Línea superior con ala larga + línea inferior externa. |
| `assets-premium/masks/lia/eyeliner-smoky.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Ahumado difuminado arriba y abajo. |
| `assets-premium/masks/lia/lashes-natural.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Pestañas postizas naturales (blanco = pestaña). |
| `assets-premium/masks/lia/lashes-volume.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Pestañas de volumen. |
| `assets-premium/masks/lia/lashes-drama.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Pestañas largas en mechones hacia la esquina externa. |
| `assets-premium/masks/lia/blush.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Pómulos, degradado radial muy suave. |
| `assets-premium/masks/lia/highlighter.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Pómulos altos, puente nasal, arco de cupido y mentón. |
| `assets-premium/masks/lia/brows.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Lia | Sí | Fondo negro; blanco = 100 % de producto. Forma de las cejas; la tiñe el producto de cejas. |
| `assets-premium/masks/vera/lips.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Ambos labios; borde suave de 2–3 px. Lo tiñe el labial. |
| `assets-premium/masks/vera/gloss.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Solo los reflejos húmedos del labio inferior y superior. |
| `assets-premium/masks/vera/eyeshadow.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Párpado móvil hasta debajo de la ceja, degradado hacia arriba. |
| `assets-premium/masks/vera/eyeliner-wing.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Línea superior con ala corta. |
| `assets-premium/masks/vera/eyeliner-cat.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Línea superior con ala larga + línea inferior externa. |
| `assets-premium/masks/vera/eyeliner-smoky.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Ahumado difuminado arriba y abajo. |
| `assets-premium/masks/vera/lashes-natural.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Pestañas postizas naturales (blanco = pestaña). |
| `assets-premium/masks/vera/lashes-volume.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Pestañas de volumen. |
| `assets-premium/masks/vera/lashes-drama.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Pestañas largas en mechones hacia la esquina externa. |
| `assets-premium/masks/vera/blush.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Pómulos, degradado radial muy suave. |
| `assets-premium/masks/vera/highlighter.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Pómulos altos, puente nasal, arco de cupido y mentón. |
| `assets-premium/masks/vera/brows.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Vera | Sí | Fondo negro; blanco = 100 % de producto. Forma de las cejas; la tiñe el producto de cejas. |
| `assets-premium/masks/sofi/lips.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Ambos labios; borde suave de 2–3 px. Lo tiñe el labial. |
| `assets-premium/masks/sofi/gloss.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Solo los reflejos húmedos del labio inferior y superior. |
| `assets-premium/masks/sofi/eyeshadow.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Párpado móvil hasta debajo de la ceja, degradado hacia arriba. |
| `assets-premium/masks/sofi/eyeliner-wing.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Línea superior con ala corta. |
| `assets-premium/masks/sofi/eyeliner-cat.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Línea superior con ala larga + línea inferior externa. |
| `assets-premium/masks/sofi/eyeliner-smoky.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Ahumado difuminado arriba y abajo. |
| `assets-premium/masks/sofi/lashes-natural.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Pestañas postizas naturales (blanco = pestaña). |
| `assets-premium/masks/sofi/lashes-volume.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Pestañas de volumen. |
| `assets-premium/masks/sofi/lashes-drama.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Pestañas largas en mechones hacia la esquina externa. |
| `assets-premium/masks/sofi/blush.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Pómulos, degradado radial muy suave. |
| `assets-premium/masks/sofi/highlighter.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Pómulos altos, puente nasal, arco de cupido y mentón. |
| `assets-premium/masks/sofi/brows.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP o PNG en escala de grises | Sólido | máscara en gris | makeup (120) | Solo Sofi | Sí | Fondo negro; blanco = 100 % de producto. Forma de las cejas; la tiñe el producto de cejas. |

### Peinados (19 obligatorios, 10 opcionales)

| Archivo | Entregado | Dimensiones | Formato | Fondo | Tipo | Capa (prof.) | Compatibilidad | Oblig. | Notas |
|---|:-:|---|---|---|---|---|---|:-:|---|
| `assets-premium/hair/waves-long/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Ondas largas de lado: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/waves-long/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Ondas largas de lado: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/waves-long/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/ponytail-high/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Coleta alta voluminosa: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/ponytail-high/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Coleta alta voluminosa: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/ponytail-high/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/straight-long/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Lacio largo raya al medio: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/straight-long/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Lacio largo raya al medio: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/straight-long/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/curls-long/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Rizos largos con trencitas: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/curls-long/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Rizos largos con trencitas: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/curls-long/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/bob/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Bob pulido: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/bob/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Bob pulido: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/bob/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/bangs-long/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Flequillo recto largo: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/bangs-long/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Flequillo recto largo: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/bangs-long/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/space-buns/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Space buns: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/space-buns/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Space buns: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/space-buns/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/braids-twin/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Trenzas dobles: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/braids-twin/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Trenzas dobles: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/braids-twin/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/half-up/back.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairBack (10) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Semirecogido ondulado: parte que cae detrás de la cabeza y la espalda. Gris neutro con luces y sombras. |
| `assets-premium/hair/half-up/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Semirecogido ondulado: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/half-up/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |
| `assets-premium/hair/sleek-bun/front.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa en gris (se tiñe) | hairFront (140) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Moño alto sleek: coronilla, raya, flequillo y mechones delanteros. Gris neutro. |
| `assets-premium/hair/sleek-bun/front-shine.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairFront (141) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: solo brillos blancos (se suman en modo «screen»). |

### Prendas y accesorios (58 obligatorios, 10 opcionales)

| Archivo | Entregado | Dimensiones | Formato | Fondo | Tipo | Capa (prof.) | Compatibilidad | Oblig. | Notas |
|---|:-:|---|---|---|---|---|---|:-:|---|
| `assets-premium/items/top-butterfly-cami.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | top (60) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Cami Butterfly Noir (Blusas). |
| `assets-premium/items/top-heart-cami.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | top (60) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Cami Heart Candy (Blusas). |
| `assets-premium/items/top-star-tank.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | top (60) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Tank Rock Star (Blusas). |
| `assets-premium/items/top-leopard-corset.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | top (60) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Corset Leopardo (Blusas). |
| `assets-premium/items/top-baby-tee.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | top (60) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Baby Tee Glitter (Blusas). |
| `assets-premium/items/top-lilac-puff.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | top (60) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Top Lila Puff (Blusas). |
| `assets-premium/items/top-chrome-halter.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | top (60) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Top Chrome Liquid (Blusas). |
| `assets-premium/items/top-knit-long.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | top (60) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Crop Tejido Rosé (Blusas). |
| `assets-premium/items/pants-cargo-denim.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Cargo Denim Y2K (Pantalones). |
| `assets-premium/items/pants-cargo-black.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Cargo Rock Chains (Pantalones). |
| `assets-premium/items/pants-flare-pink.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Flare Rosa Satín (Pantalones). |
| `assets-premium/items/pants-skinny-leather.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Skinny Leather (Pantalones). |
| `assets-premium/items/pants-straight-light.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Jeans Ice Wash (Pantalones). |
| `assets-premium/items/skirt-pleated-pink.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Mini Plisada Glam (Faldas). |
| `assets-premium/items/skirt-olive-utility.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Mini Utility Oliva (Faldas). |
| `assets-premium/items/skirt-plaid.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Mini Tartán Mora (Faldas). |
| `assets-premium/items/skirt-denim-mini.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bottom (50) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Mini Denim (Faldas). |
| `assets-premium/items/dress-slip-satin.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | dress (62) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Slip Dress Champagne (Vestidos). |
| `assets-premium/items/dress-star-bodycon.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | dress (62) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Bodycon Star Night (Vestidos). |
| `assets-premium/items/dress-babydoll.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | dress (62) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Babydoll Bubblegum (Vestidos). |
| `assets-premium/items/dress-glitter-mini.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | dress (62) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Mini Disco Glitter (Vestidos). |
| `assets-premium/items/jacket-fur-pink.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | jacket (80) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Fur Crop Rosa (Chaquetas). |
| `assets-premium/items/jacket-fur-pink-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Fur Crop Rosa (interior del cuello, correa por la espalda). |
| `assets-premium/items/jacket-fur-black.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | jacket (80) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Fur Crop Noir (Chaquetas). |
| `assets-premium/items/jacket-fur-black-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Fur Crop Noir (interior del cuello, correa por la espalda). |
| `assets-premium/items/jacket-moto.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | jacket (80) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Moto Leather (Chaquetas). |
| `assets-premium/items/jacket-moto-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Moto Leather (interior del cuello, correa por la espalda). |
| `assets-premium/items/jacket-denim.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | jacket (80) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Denim Crop (Chaquetas). |
| `assets-premium/items/jacket-denim-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Denim Crop (interior del cuello, correa por la espalda). |
| `assets-premium/items/jacket-bomber-lilac.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | jacket (80) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Bomber Satín Lila (Chaquetas). |
| `assets-premium/items/jacket-bomber-lilac-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Bomber Satín Lila (interior del cuello, correa por la espalda). |
| `assets-premium/items/shoes-platform-black.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Plataformas Noir (Plataformas). |
| `assets-premium/items/shoes-boots-white.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Botas Buckle Blancas (Botas). |
| `assets-premium/items/shoes-boots-black-warm.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Botas Noir + Calentadores (Botas). |
| `assets-premium/items/shoes-knee-pink.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Botas Altas Rosa Charol (Botas). |
| `assets-premium/items/shoes-sneaker-chunky.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Sneakers Chunky (Tenis). |
| `assets-premium/items/shoes-sneaker-lilac.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Sneakers Lila Glow (Tenis). |
| `assets-premium/items/shoes-heels-chrome.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Tacones Chrome (Tacones). |
| `assets-premium/items/shoes-heels-pink.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Tacones Strappy Rosa (Tacones). |
| `assets-premium/items/shoes-maryjane.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | shoes (55) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Mary Jane Plataforma (Plataformas). |
| `assets-premium/items/bag-baguette-pink.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bag (100) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Baguette Rosa (Bolsos). |
| `assets-premium/items/bag-baguette-pink-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Baguette Rosa (interior del cuello, correa por la espalda). |
| `assets-premium/items/bag-baguette-cream.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bag (100) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Baguette Crema (Bolsos). |
| `assets-premium/items/bag-baguette-cream-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Baguette Crema (interior del cuello, correa por la espalda). |
| `assets-premium/items/bag-baguette-black.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bag (100) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Baguette Noir (Bolsos). |
| `assets-premium/items/bag-baguette-black-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Baguette Noir (interior del cuello, correa por la espalda). |
| `assets-premium/items/bag-heart-chrome.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bag (100) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Bolso Corazón Chrome (Bolsos). |
| `assets-premium/items/bag-heart-chrome-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Bolso Corazón Chrome (interior del cuello, correa por la espalda). |
| `assets-premium/items/bag-tote-glitter.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bag (100) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Tote Glitter (Bolsos). |
| `assets-premium/items/bag-tote-glitter-back.webp` | — | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | itemBack (15) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | No | Opcional: parte trasera de Tote Glitter (interior del cuello, correa por la espalda). |
| `assets-premium/items/glasses-cat-pink.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | glasses (160) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Cat-Eye Rosa (Lentes). |
| `assets-premium/items/glasses-cat-pink-head.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | glasses (160) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Cat-Eye Rosa (en la cabeza) (Lentes). |
| `assets-premium/items/glasses-heart.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | glasses (160) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Lentes Corazón (Lentes). |
| `assets-premium/items/glasses-round-chrome.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | glasses (160) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Redondos Chrome (Lentes). |
| `assets-premium/items/earrings-hoops-gold.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | earrings (130) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Aros Dorados XL (Joyería). |
| `assets-premium/items/earrings-hoops-silver.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | earrings (130) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Aros Plateados XL (Joyería). |
| `assets-premium/items/earrings-stars.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | earrings (130) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Estrellas Chrome (Joyería). |
| `assets-premium/items/earrings-drops.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | earrings (130) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Gotas Rosé (Joyería). |
| `assets-premium/items/necklace-heart.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | necklace (75) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Collar Corazón (Joyería). |
| `assets-premium/items/necklace-choker.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | necklace (75) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Choker Terciopelo (Joyería). |
| `assets-premium/items/necklace-pearls.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | necklace (75) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Perlas Clásicas (Joyería). |
| `assets-premium/items/bracelet-bangles.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bracelet (95) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Pulseras Doradas (Joyería). |
| `assets-premium/items/bracelet-studded.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | bracelet (95) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Brazaletes Rock (Joyería). |
| `assets-premium/items/hair-clips-gold.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairAccessory (150) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Pasadores Dorados (Accesorios). |
| `assets-premium/items/hair-star-clip.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairAccessory (150) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Pinza Estrella (Accesorios). |
| `assets-premium/items/hair-headband-pink.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | hairAccessory (150) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Diadema Rosa (Accesorios). |
| `assets-premium/items/belt-studded.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | belt (70) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Cinturón Tachas (Accesorios). |
| `assets-premium/items/belt-brown-gold.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | belt (70) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Cinturón Café Oro (Accesorios). |

### Diseños de uñas (6 obligatorios)

| Archivo | Entregado | Dimensiones | Formato | Fondo | Tipo | Capa (prof.) | Compatibilidad | Oblig. | Notas |
|---|:-:|---|---|---|---|---|---|:-:|---|
| `assets-premium/nail-designs/french.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | nails (93) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Decoración «french» colocada exactamente sobre las 10 uñas de la pose estándar. |
| `assets-premium/nail-designs/glitter.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | nails (93) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Decoración «glitter» colocada exactamente sobre las 10 uñas de la pose estándar. |
| `assets-premium/nail-designs/stars.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | nails (93) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Decoración «stars» colocada exactamente sobre las 10 uñas de la pose estándar. |
| `assets-premium/nail-designs/hearts.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | nails (93) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Decoración «hearts» colocada exactamente sobre las 10 uñas de la pose estándar. |
| `assets-premium/nail-designs/leopard.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | nails (93) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Decoración «leopard» colocada exactamente sobre las 10 uñas de la pose estándar. |
| `assets-premium/nail-designs/chrome.webp` | ✔ | 1600 × 4000 px (lienzo completo 2:5) | WebP (o PNG-32) | Transparente | capa a color | nails (93) | Las 4 muñecas (Nina, Lia, Vera, Sofi) | Sí | Decoración «chrome» colocada exactamente sobre las 10 uñas de la pose estándar. |

### Escenarios (8 obligatorios, 1 opcionales)

| Archivo | Entregado | Dimensiones | Formato | Fondo | Tipo | Capa (prof.) | Compatibilidad | Oblig. | Notas |
|---|:-:|---|---|---|---|---|---|:-:|---|
| `assets-premium/scenes/home.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Pantalla completa (se recorta al centro en móvil) | Sí | Estudio/pasarela con luces rosas; centro despejado para la muñeca. Perspectiva frontal a la altura de los ojos; deja libre el tercio central. |
| `assets-premium/scenes/wardrobe.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Pantalla completa (se recorta al centro en móvil) | Sí | Vestidor de lujo: espejo con focos, percheros, cortinas, sin tarima fija (la tarima dinámica la dibuja la interfaz bajo la muñeca). Perspectiva frontal a la altura de los ojos; deja libre el tercio central. |
| `assets-premium/scenes/makeup.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Pantalla completa (se recorta al centro en móvil) | Sí | Tocador estilo camerino con espejo y focos, productos en repisas. Perspectiva frontal a la altura de los ojos; deja libre el tercio central. |
| `assets-premium/scenes/mall.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Pantalla completa (se recorta al centro en móvil) | Sí | Pasillo de centro comercial decorativo (vitrinas y escaleras mecánicas); los cuatro accesos a las tiendas los dibuja la interfaz. Perspectiva frontal a la altura de los ojos; deja libre el tercio central. |
| `assets-premium/scenes/store-fashion.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Pantalla completa (se recorta al centro en móvil) | Sí | Interior de Fashion Boutique: percheros, maniquíes, letrero neón. Perspectiva frontal a la altura de los ojos; deja libre el tercio central. |
| `assets-premium/scenes/store-shoes.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Pantalla completa (se recorta al centro en móvil) | Sí | Interior de Shoe Store: repisas de zapatos, puf, alfombra. Perspectiva frontal a la altura de los ojos; deja libre el tercio central. |
| `assets-premium/scenes/store-beauty.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Pantalla completa (se recorta al centro en móvil) | Sí | Interior de Beauty Studio: estantes de cosméticos, espejo de tocador. Perspectiva frontal a la altura de los ojos; deja libre el tercio central. |
| `assets-premium/scenes/store-accessories.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Pantalla completa (se recorta al centro en móvil) | Sí | Interior de Accessories Store: vitrinas de joyería, bolsos en exhibidores. Perspectiva frontal a la altura de los ojos; deja libre el tercio central. |
| `assets-premium/scenes/home-menu.webp` | ✔ | 2560 × 1440 px (16:9) | WebP (calidad 80) | Sólido | fondo | escena | Menú principal (si falta se usa scenes/home) | No | Opcional: variante del salón de inicio sin tarima fija para el menú principal; la tarima la dibuja la interfaz bajo la muñeca. |

### Miniaturas (0 obligatorios, 108 opcionales)

| Archivo | Entregado | Dimensiones | Formato | Fondo | Tipo | Capa (prof.) | Compatibilidad | Oblig. | Notas |
|---|:-:|---|---|---|---|---|---|:-:|---|
| `assets-premium/thumbs/items/top-butterfly-cami.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Cami Butterfly Noir. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/top-heart-cami.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Cami Heart Candy. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/top-star-tank.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Tank Rock Star. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/top-leopard-corset.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Corset Leopardo. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/top-baby-tee.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Baby Tee Glitter. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/top-lilac-puff.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Top Lila Puff. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/top-chrome-halter.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Top Chrome Liquid. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/top-knit-long.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Crop Tejido Rosé. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/pants-cargo-denim.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Cargo Denim Y2K. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/pants-cargo-black.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Cargo Rock Chains. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/pants-flare-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Flare Rosa Satín. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/pants-skinny-leather.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Skinny Leather. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/pants-straight-light.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Jeans Ice Wash. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/skirt-pleated-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Mini Plisada Glam. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/skirt-olive-utility.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Mini Utility Oliva. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/skirt-plaid.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Mini Tartán Mora. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/skirt-denim-mini.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Mini Denim. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/dress-slip-satin.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Slip Dress Champagne. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/dress-star-bodycon.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Bodycon Star Night. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/dress-babydoll.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Babydoll Bubblegum. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/dress-glitter-mini.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Mini Disco Glitter. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/jacket-fur-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Fur Crop Rosa. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/jacket-fur-black.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Fur Crop Noir. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/jacket-moto.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Moto Leather. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/jacket-denim.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Denim Crop. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/jacket-bomber-lilac.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Bomber Satín Lila. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-platform-black.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Plataformas Noir. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-boots-white.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Botas Buckle Blancas. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-boots-black-warm.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Botas Noir + Calentadores. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-knee-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Botas Altas Rosa Charol. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-sneaker-chunky.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Sneakers Chunky. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-sneaker-lilac.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Sneakers Lila Glow. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-heels-chrome.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Tacones Chrome. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-heels-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Tacones Strappy Rosa. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/shoes-maryjane.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Mary Jane Plataforma. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/bag-baguette-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Baguette Rosa. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/bag-baguette-cream.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Baguette Crema. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/bag-baguette-black.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Baguette Noir. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/bag-heart-chrome.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Bolso Corazón Chrome. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/bag-tote-glitter.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Tote Glitter. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/glasses-cat-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Cat-Eye Rosa. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/glasses-cat-pink-head.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Cat-Eye Rosa (en la cabeza). Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/glasses-heart.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Lentes Corazón. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/glasses-round-chrome.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Redondos Chrome. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/earrings-hoops-gold.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Aros Dorados XL. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/earrings-hoops-silver.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Aros Plateados XL. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/earrings-stars.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Estrellas Chrome. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/earrings-drops.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Gotas Rosé. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/necklace-heart.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Collar Corazón. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/necklace-choker.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Choker Terciopelo. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/necklace-pearls.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Perlas Clásicas. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/bracelet-bangles.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Pulseras Doradas. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/bracelet-studded.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Brazaletes Rock. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/hair-clips-gold.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Pasadores Dorados. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/hair-star-clip.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Pinza Estrella. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/hair-headband-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Diadema Rosa. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/belt-studded.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Cinturón Tachas. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/items/belt-brown-gold.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: foto de producto de Cinturón Café Oro. Si falta se recorta la capa premium o el dibujo provisional. |
| `assets-premium/thumbs/hair/waves-long.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Ondas largas de lado. |
| `assets-premium/thumbs/hair/ponytail-high.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Coleta alta voluminosa. |
| `assets-premium/thumbs/hair/straight-long.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Lacio largo raya al medio. |
| `assets-premium/thumbs/hair/curls-long.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Rizos largos con trencitas. |
| `assets-premium/thumbs/hair/bob.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Bob pulido. |
| `assets-premium/thumbs/hair/bangs-long.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Flequillo recto largo. |
| `assets-premium/thumbs/hair/space-buns.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Space buns. |
| `assets-premium/thumbs/hair/braids-twin.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Trenzas dobles. |
| `assets-premium/thumbs/hair/half-up.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Semirecogido ondulado. |
| `assets-premium/thumbs/hair/sleek-bun.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: Moño alto sleek. |
| `assets-premium/thumbs/makeup/lip-bubblegum.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Labial Bubblegum. |
| `assets-premium/thumbs/makeup/lip-mauve.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Labial Mauve Doll. |
| `assets-premium/thumbs/makeup/lip-nude.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Labial Nude Glam. |
| `assets-premium/thumbs/makeup/lip-berry.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Labial Berry Rock. |
| `assets-premium/thumbs/makeup/lip-cherry.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Labial Cereza. |
| `assets-premium/thumbs/makeup/lip-lilac.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Labial Lila Y2K. |
| `assets-premium/thumbs/makeup/gloss-clear.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Gloss Cristal. |
| `assets-premium/thumbs/makeup/gloss-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Gloss Rosa Holo. |
| `assets-premium/thumbs/makeup/gloss-gold.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Gloss Champagne. |
| `assets-premium/thumbs/makeup/shadow-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Sombra Rosa Glitter. |
| `assets-premium/thumbs/makeup/shadow-lilac.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Sombra Lila. |
| `assets-premium/thumbs/makeup/shadow-bronze.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Sombra Bronce. |
| `assets-premium/thumbs/makeup/shadow-smoky.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Sombra Smoky. |
| `assets-premium/thumbs/makeup/shadow-gold.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Sombra Oro. |
| `assets-premium/thumbs/makeup/shadow-teal.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Sombra Aqua. |
| `assets-premium/thumbs/makeup/liner-wing.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Delineado Ala Clásica. |
| `assets-premium/thumbs/makeup/liner-cat.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Delineado Cat-Eye. |
| `assets-premium/thumbs/makeup/liner-smoky.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Delineado Ahumado. |
| `assets-premium/thumbs/makeup/liner-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Delineado Rosa Neón. |
| `assets-premium/thumbs/makeup/lash-natural.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Pestañas Naturales. |
| `assets-premium/thumbs/makeup/lash-volume.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Pestañas Volumen. |
| `assets-premium/thumbs/makeup/lash-drama.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Pestañas Drama Doll. |
| `assets-premium/thumbs/makeup/blush-pink.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Rubor Rosa. |
| `assets-premium/thumbs/makeup/blush-peach.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Rubor Durazno. |
| `assets-premium/thumbs/makeup/blush-berry.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Rubor Berry. |
| `assets-premium/thumbs/makeup/blush-coral.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Rubor Coral. |
| `assets-premium/thumbs/makeup/hl-pearl.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Iluminador Perla. |
| `assets-premium/thumbs/makeup/hl-gold.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Iluminador Dorado. |
| `assets-premium/thumbs/makeup/hl-rose.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Iluminador Rosé. |
| `assets-premium/thumbs/makeup/brow-brown.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Cejas Castaño. |
| `assets-premium/thumbs/makeup/brow-black.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Cejas Negro. |
| `assets-premium/thumbs/makeup/brow-blonde.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Cejas Rubio. |
| `assets-premium/thumbs/makeup/nail-pink-solid.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Esmalte Rosa Barbie. |
| `assets-premium/thumbs/makeup/nail-black-solid.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Esmalte Noir. |
| `assets-premium/thumbs/makeup/nail-french.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Francesa Clásica. |
| `assets-premium/thumbs/makeup/nail-chrome.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Chrome Espejo. |
| `assets-premium/thumbs/makeup/nail-glitter.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Glitter Lila. |
| `assets-premium/thumbs/makeup/nail-stars.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Estrellitas. |
| `assets-premium/thumbs/makeup/nail-hearts.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Corazones. |
| `assets-premium/thumbs/makeup/nail-leopard.webp` | — | 512 × 512 px | WebP | Transparente | miniatura | interfaz | Interfaz | No | Opcional: empaque de Leopardo. |

## 7. Metas de contenido aún no cubiertas por el catálogo

Estas no son recursos del inventario actual (el catálogo todavía no los incluye). Cuando se agreguen al catálogo, este archivo se regenera con sus nombres exactos.

- Prendas: el catálogo tiene 35 (26 de ropa + 9 de calzado) de la meta de **100**.
- Peinados: 10 de **30**.
- Accesorios: 23 de **50**.
- Maquillaje: 40 de **40** (completo).
