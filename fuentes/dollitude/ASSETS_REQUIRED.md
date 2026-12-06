# Recursos gráficos pendientes

El juego ya es funcional con **arte vectorial propio generado por código** (SVG procedural). Ese arte es provisional: es coherente y usable, pero no alcanza el acabado de ilustración 3D estilizada de las referencias (render de muñeca, pelo con mechones pintados, brillos de vinilo). Este documento lista las ilustraciones finales que hacen falta para sustituirlo sin cambiar el motor.

## Reglas comunes

- **Lienzo**: todas las capas del cuerpo y de la ropa se dibujan sobre el mismo lienzo de **400 × 1000 unidades** (exportar a **800 × 2000 px**, @2x, o **1200 × 3000 px**, @3x).
- **Formato**: **WebP con transparencia** (o PNG‑32). SVG solo para iconos y adornos planos.
- **Pose única**: frente, brazos relajados a los costados, pies en punta (ver `src/engine/geometry.ts`: tablas `TORSO_HALF`, `LEG`, `ARM`). Todas las prendas deben respetar esa silueta.
- **Las 4 muñecas comparten cuerpo y pose**; cambian tono de piel, rostro y pelo. Las prendas sirven para las 4.
- **Cómo se integra**: en `src/data/catalog.ts` se cambia `art` por `{ kind: 'raster', src: 'assets/…/archivo.webp', x, y, w, h }` con la caja indicada abajo (en unidades del lienzo). El orden de capas no cambia.
- Coordenadas de referencia (`ANCHORS`): cabeza (200,210) · ojos (158,224)/(242,224) · boca (200,296) · lóbulos (101,238)/(299,238) · cuello (200,372) · hombros (140,396)/(260,396) · cintura (200,510) · cadera (200,585) · manos (112,648)/(288,648) · tobillos (177,905)/(223,905).

## 1. Personajes (4)

| Recurso | Caja (x, y, w, h) | Capa | Notas |
|---|---|---|---|
| `body_{nina,lia,vera,sofi}.webp` | 60, 300, 280, 680 | 2 | Cuerpo sin cabeza, tono de piel propio, sombreado suave |
| `head_{id}.webp` | 90, 85, 220, 260 | 12 | Rostro **sin** maquillaje aplicado (solo rasgos base y pestaña natural) |
| `hands_{id}.webp` | 90, 600, 220, 90 | 10 | Manos por encima de las mangas; uñas en una capa aparte |
| `underwear.webp` | 140, 405, 120, 245 | 3 | Ropa interior neutra común |

Rasgos que se deben conservar (referencia «02»): cabeza grande, ojos grandes almendrados, labios voluminosos con brillo, nariz pequeña, pestañas marcadas. Nina: castaña, lunar bajo el ojo. Lia: rubia, ojos verdes. Vera: pelo negro, ojos oscuros rasgados. Sofi: piel morena, pecas, rizos.

## 2. Maquillaje — máscaras por zona (para teñir con el color del producto)

Máscaras en escala de grises (blanco = 100 % de aplicación) sobre la caja de la cabeza (90, 85, 220, 260). El motor las colorea con el color e intensidad del producto.

| Máscara | Uso |
|---|---|
| `mask_lips_upper.webp`, `mask_lips_lower.webp` | labial |
| `mask_gloss_highlight.webp` | gloss |
| `mask_eyeshadow_{L,R}.webp` | sombras (párpado móvil hasta la ceja) |
| `mask_liner_{wing,cat,smoky}.webp` | delineados |
| `lashes_{natural,volume,drama}.webp` | pestañas (capa a color, no máscara) |
| `mask_blush.webp` | rubor |
| `mask_highlight.webp` | iluminador (pómulos, nariz, arco de cupido) |
| `mask_brows.webp` | cejas |
| `nails_hand_closeup.webp` (300 × 380 px) + `mask_nail_{1..5}.webp` | vista de manos para uñas |
| `nail_design_{french,glitter,stars,hearts,leopard,chrome}.webp` | calcomanías de diseño de uñas |

## 3. Peinados (meta: 30; hechos en vector: 10)

Cada peinado = **dos capas**: `hair_{id}_back.webp` (capa 1) y `hair_{id}_front.webp` (capa 14), caja 30, 0, 340, 720. Se exportan en **gris neutro** y el motor aplica el color (8 colores: castaño, rubio, negro, espresso, rosa, lila, platinado, cereza).

Hechos: ondas largas de lado, coleta alta, lacio largo, rizos con trencitas, bob, flequillo recto, space buns, trenzas dobles, semirecogido, moño sleek.
Pendientes (20): ondas al medio, rizos cortos, coleta baja, media cola con flequillo, chongo despeinado, lacio corto, mullet Y2K, trenzas box largas, ondas con flequillo cortina, coletas altas dobles, pixie, rizos con diadema, ondas «crimped», cola de lado, moño bajo, afro alto, ondas glam años 2000, trenza de lado, mechones de color, peinado con mariposas.

## 4. Prendas (meta: 100; hechas: 26 prendas + 9 calzados)

Cajas por categoría (unidades del lienzo):

| Categoría | Caja (x, y, w, h) | Capa |
|---|---|---|
| Blusas | 110, 360, 180, 160 | 7 |
| Pantalones | 90, 560, 220, 400 | 5 |
| Faldas | 110, 560, 180, 130 | 5 |
| Vestidos | 100, 380, 200, 360 | 7 |
| Chaquetas | 60, 355, 280, 290 | 9 (incluye mangas) |
| Zapatos / botas | 140, 760, 120, 240 | 4 o 6 |

Hechas en vector: 8 blusas, 5 pantalones, 4 faldas, 4 vestidos, 5 chaquetas, 9 zapatos (2 plataformas, 3 botas, 2 tenis, 2 tacones).
Pendientes para llegar a 100: unas 65 prendas más (por ejemplo: corsés, tops de red, mini shorts, jeans de tiro bajo con brillos, faldas cargo largas, vestidos de lentejuelas, chaquetas de vinilo, abrigos largos de pelo, sudaderas cropped, chalecos, tenis de plataforma alta, sandalias de cristal, botas de vinilo a la rodilla).

## 5. Accesorios (meta: 50; hechos: 23)

| Tipo | Caja | Hechos | Ideas pendientes |
|---|---|---|---|
| Bolsos | 78, 380, 100, 220 | 5 | mini bolso de peluche, bolso de cadena, mochila mini |
| Lentes | 84, 90, 232, 180 | 4 | estrella, escudo, tornasol |
| Aretes | 60, 230, 70, 90 (se refleja) | 4 | mariposa, nombre, cruz de cristal |
| Collares | 160, 335, 80, 90 | 3 | gargantilla con nombre, cadena gruesa |
| Pulseras | 90, 590, 44, 32 (se refleja) | 2 | charms, perlas |
| Accesorios de pelo | 110, 90, 180, 70 | 3 | bandana, scrunchies, clips de mariposa |
| Cinturones | 135, 565, 130, 45 | 2 | cadena, hebilla de corazón |

## 6. Interfaz

| Recurso | Tamaño | Formato | Uso |
|---|---|---|---|
| Logotipo «Dollitude» cromado | 1200 × 360 px | WebP/SVG | portada e inicio (ahora es texto con degradado) |
| Fondo de boutique | 1600 × 900 px | WebP | pantalla de compras (ahora es una ilustración SVG simple) |
| Fondos de las 4 tiendas | 1600 × 900 px | WebP | cabecera de cada tienda |
| Icono de app con muñeca | 1024 × 1024 px | PNG | iconos PWA (ahora: monograma «D») |
| Sonidos propios (opcional) | — | OGG/M4A, < 30 KB | tap, poner, quitar, compra, pincel (ahora se sintetizan con Web Audio) |

## 7. Maquillaje (meta: 40; hechos: 40)

Los 40 productos existen y funcionan: 6 labiales, 3 gloss, 6 sombras, 4 delineadores, 3 pestañas, 4 rubores, 3 iluminadores, 3 cejas, 8 diseños de uñas. Solo faltan sus fotos/ilustraciones de producto finales para la tienda (ahora son dibujos SVG).
