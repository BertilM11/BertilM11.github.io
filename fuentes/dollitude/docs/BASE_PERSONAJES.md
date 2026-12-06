# Personaje base oficial: Nina (arte premium)

Aprobado y fusionado en el PR #8 (diciembre de 2026). Respaldo inmutable en la rama `base/nina-premium-v1`.

Nina es la **referencia oficial** para producir a Lia, Vera y Sofi. Sus recursos fijan la pose, las proporciones, el lienzo y la alineación que deben respetar todas las muñecas y prendas premium. No se modifican sin una aprobación visual nueva.

## Qué deben heredar Lia, Vera y Sofi

- **Lienzo:** 1600 × 4000 px, WebP RGBA, alineado como `characters/nina/body.webp`.
- **Cuerpo:** la misma silueta, pose y posición de manos y pies que Nina, porque las prendas son compartidas. Cambian solo el tono de piel y los rasgos. El sostén va sin tirantes y está integrado en el cuerpo.
- **Cabeza:** el mismo tamaño y posición de cráneo, cuello, orejas, ojos y boca. El delineado y el brillo de labios base vienen incorporados, como en Nina.
- **Manos y uñas:** las mismas posiciones de dedos. `nails-mask.webp` marca 10 uñas en escala de grises sobre negro.
- **Máscaras faciales:** las 12 de `masks/<personaje>/`, trazadas sobre su propia cabeza y con los mismos nombres que las de Nina.
- **Pelo:** gris neutro con luces y sombras (el motor lo tiñe). `hair/waves-long` es compartido y ya está validado en las cuatro muñecas.

## Recursos de referencia

| Archivo | Tamaño | Modo | SHA-256 (16) |
|---|---|---|---|
| `assets-premium/characters/nina/body.webp` | 1600×4000 | RGBA | `1f4f9357d273875f` |
| `assets-premium/characters/nina/hands.webp` | 1600×4000 | RGBA | `91b117f81457d605` |
| `assets-premium/characters/nina/head.webp` | 1600×4000 | RGBA | `741ef0198424edee` |
| `assets-premium/characters/nina/nails-mask.webp` | 1600×4000 | RGB | `d7c971dcf7ad4f8d` |
| `assets-premium/hair/waves-long/back.webp` | 1600×4000 | RGBA | `0e61d0e97cdeb50a` |
| `assets-premium/hair/waves-long/front.webp` | 1600×4000 | RGBA | `4c53d784797f6d50` |
| `assets-premium/masks/nina/blush.webp` | 1600×4000 | RGB | `3a0d0173f697f9d4` |
| `assets-premium/masks/nina/brows.webp` | 1600×4000 | RGB | `e0bb7c34f153b83d` |
| `assets-premium/masks/nina/eyeliner-cat.webp` | 1600×4000 | RGB | `e3d10b825f79fb5d` |
| `assets-premium/masks/nina/eyeliner-smoky.webp` | 1600×4000 | RGB | `0125f7845763486e` |
| `assets-premium/masks/nina/eyeliner-wing.webp` | 1600×4000 | RGB | `eee20ba862156b14` |
| `assets-premium/masks/nina/eyeshadow.webp` | 1600×4000 | RGB | `fb9c654d559c0de7` |
| `assets-premium/masks/nina/gloss.webp` | 1600×4000 | RGB | `95758e95295ea46a` |
| `assets-premium/masks/nina/highlighter.webp` | 1600×4000 | RGB | `d7c169812379b8f1` |
| `assets-premium/masks/nina/lashes-drama.webp` | 1600×4000 | RGB | `01a4e79b5c00917f` |
| `assets-premium/masks/nina/lashes-natural.webp` | 1600×4000 | RGB | `acd3285f9cef065a` |
| `assets-premium/masks/nina/lashes-volume.webp` | 1600×4000 | RGB | `a9a7b6a9601330f3` |
| `assets-premium/masks/nina/lips.webp` | 1600×4000 | RGB | `595b95965e7be403` |

## Pendiente acordado

- El centro del sostén asoma levemente en los escotes en V de Mini Disco Glitter y Top Chrome Liquid. Se corregirá cuando esas prendas pasen a sus versiones premium.
