# Prendas y accesorios premium

Rama de trabajo: `premium-art-clothing`, creada desde `main` después de fusionar el PR #11 (cabello) y el PR #9 (base oficial). Se mantiene abierta para incorporar las prendas y accesorios restantes; cada entrega se añade como commit propio.

## Base y reglas

- Las prendas se dibujan sobre la [base oficial de personajes](BASE_PERSONAJES.md): cuatro cuerpos premium con la ropa interior integrada, los diez peinados aprobados ([PEINADOS_PREMIUM.md](PEINADOS_PREMIUM.md)) y el encuadre móvil ([INTERFAZ_ENCUADRE_MOVIL.md](INTERFAZ_ENCUADRE_MOVIL.md)).
- Cada prenda es una capa a color RGBA de 1600 × 4000 px en la ruta `assets-premium/items/<id>.webp`, compartida por las cuatro muñecas (silueta común). Se conservan sus identificadores, nombres, precios, categorías, ranura y orden de profundidad del catálogo.
- No se genera arte provisional nuevo ni se modifican personajes, peinados, máscaras, motor o mecánicas.
- Pendiente acordado desde la base: el centro del sostén asomaba en los escotes en V profundos de Mini Disco Glitter y Top Chrome Liquid. **Top Chrome Liquid: resuelto en su versión premium (lote 02).** **Mini Disco Glitter: resuelto en su versión premium (lote 04, escote en V poco profundo).**

## Registro

| Prenda | Archivo | SHA-256 | Recuadro útil | Estado |
|---|---|---|---|---|
| Cami Butterfly Noir (`top-butterfly-cami`, Blusas, 120, capa `top`) | `items/top-butterfly-cami.webp` (refinamiento 1) | `ec87a63eba210b71e685b4223f7da5438a2ea9c20759c2c6996fab2fdfa6d6ae` | x 535–1066, y 1545–1919 | Aprobado (6 dic 2026) |
| Cami Heart Candy (`top-heart-cami`, Blusas, 110, capa `top`) | `items/top-heart-cami.webp` (refinamiento 1) | `f9c84504a5e7c7ac6c019e1705bcf19feafbe992cb26c2bc5132680fa4a1de1f` | x 533–1067, y 1545–1906 | Aprobado (6 dic 2026) |
| Tank Rock Star (`top-star-tank`, Blusas, 100) | `items/top-star-tank.webp` (refinamiento 1) | `bf312ede27b1435289df1b6b7bb29250c058368d4509bfe89fd8df6894ec0921` | x 559–1041, y 1542–1966 | Aprobado (6 dic 2026) |
| Corset Leopardo (`top-leopard-corset`, Blusas, 160) | `items/top-leopard-corset.webp` (refinamiento 1) | `507302719417252d216d27046d7ccc00656eec8d3687a07fd91a470e2f82c1ff` | x 559–1041, y 1550–2011 | Aprobado (6 dic 2026) |
| Baby Tee Glitter (`top-baby-tee`, Blusas, 90) | `items/top-baby-tee.webp` | `d3e7b7a3d6a4836250c2173ac63e6400b682f1815d058afd78f85ec8a8c091fa` | x 464–1137, y 1505–1976 | Aprobado (6 dic 2026) |
| Top Lila Puff (`top-lilac-puff`, Blusas, 130) | `items/top-lilac-puff.webp` | `922eb9b3588eb946b8bfaef8e7277a6a72c693a3106568bcb6f6b500ebd8ca02` | x 450–1151, y 1550–1971 | Aprobado (6 dic 2026) |
| Top Chrome Liquid (`top-chrome-halter`, Blusas, 180) | `items/top-chrome-halter.webp` (refinamiento 1) | `4b1df01987437e96cd6a47bef636a806bf636d039cfa964a0392df6fdc4e2714` | x 558–1043, y 1425–1971 | Aprobado (6 dic 2026) |
| Crop Tejido Rosé (`top-knit-long`, Blusas, 140) | `items/top-knit-long.webp` | `b3794bb18ce4a62e13e6643f622d2a5585ede7aecf95875bfb1ea06ab002c064` | x 410–1190, y 1530–2501 | Aprobado (6 dic 2026) |
| Cargo Denim Y2K (`pants-cargo-denim`, Pantalones, 190, capa `bottom`) | `items/pants-cargo-denim.webp` (refinamiento 1) | `120e734c13bdde4637344f21fce47cc12343a82d1054f845d71c080fff1fa549` | x 492–1108, y 2291–3769 | Aprobado (6 dic 2026) |
| Cargo Rock Chains (`pants-cargo-black`, Pantalones, 210) | `items/pants-cargo-black.webp` (refinamiento 1) | `c56fc8bef4ce301cc4115ee6747db65e6cf3b5bc4c23a73846a945cb39dd38e1` | x 491–1110, y 2291–3769 | Aprobado (6 dic 2026) |
| Flare Rosa Satín (`pants-flare-pink`, Pantalones, 170) | `items/pants-flare-pink.webp` (refinamiento 1) | `8ee7dfd775f70c49c72ed5c963b6433c5addf1a106a6f80e8722bd76d8f6cca9` | x 488–1113, y 2291–3769 | Aprobado (6 dic 2026) |
| Skinny Leather (`pants-skinny-leather`, Pantalones, 200) | `items/pants-skinny-leather.webp` (refinamiento 1) | `6adaa9e8e3c29fbaa22c639c910dfc253abcd2294fc7ad7b03f640ea6acbaf29` | x 569–1032, y 2293–3769 | Aprobado (6 dic 2026) |
| Jeans Ice Wash (`pants-straight-light`, Pantalones, 160) | `items/pants-straight-light.webp` (refinamiento 1) | `36e9d9626b281b757ad32e92c0b845b6b448f46e84849ca1d25d2cd4f97bdb73` | x 555–1046, y 2293–3759 | Aprobado (6 dic 2026) |
| Mini Plisada Glam (`skirt-pleated-pink`, Faldas, 140) | `items/skirt-pleated-pink.webp` | `8231f0238602d49f792f0db08142c6516c948e448d9e13fc450c22abdc116b38` | x 517–1084, y 2292–2619 | Aprobado (6 dic 2026) |
| Mini Utility Oliva (`skirt-olive-utility`, Faldas, 120) | `items/skirt-olive-utility.webp` | `5eede74914a5ae807521637686004aa5d1632e1617bde9af4e78258d9a227eef` | x 541–1060, y 2291–2605 | Aprobado (6 dic 2026) |
| Mini Tartán Mora (`skirt-plaid`, Faldas, 130) | `items/skirt-plaid.webp` | `e35ab243be20a56397a59f9daea78e3baa9af661852a7d5d78f74c0c2382495e` | x 507–1094, y 2291–2629 | Aprobado (6 dic 2026) |
| Mini Denim (`skirt-denim-mini`, Faldas, 110) | `items/skirt-denim-mini.webp` | `73f0e633fb08b97790097427c958f29ffa0f4e6451db9f521aecd3ded0411df5` | x 536–1065, y 2291–2605 | Aprobado (6 dic 2026) |
| Slip Dress Champagne (`dress-slip-satin`, Vestidos, 260, capa `dress`) | `items/dress-slip-satin.webp` (refinamiento 1) | `83cf866e571f225908f8233be554a5558afddbf431a5902eca3521bbc4ad1572` | x 462–1137, y 1529–2850 | Aprobado (6 dic 2026) |
| Bodycon Star Night (`dress-star-bodycon`, Vestidos, 240) | `items/dress-star-bodycon.webp` | `9353b03c67ec72502c9ed48cc62b2ad3fbd4152ea92281afca99e6e7970cfefa` | x 544–1061, y 1610–2710 | Aprobado (6 dic 2026) |
| Babydoll Bubblegum (`dress-babydoll`, Vestidos, 220) | `items/dress-babydoll.webp` (refinamiento 1) | `82956b1aa6ed665fd983e0b4b24cf39342fe1d98fe5b18fd96229be903e60d94` | x 401–1196, y 1532–2860 | Aprobado (6 dic 2026) |
| Mini Disco Glitter (`dress-glitter-mini`, Vestidos, 280) | `items/dress-glitter-mini.webp` (refinamiento 1) | `b545a832f0384b2d99a4f83cc0bb4d6c087f9b1d7b4cb08e2b5992d3aada4edd` | x 422–1179, y 1534–2770 | Aprobado (6 dic 2026) |
| Fur Crop Rosa (`jacket-fur-pink`, Chaquetas, 320, capa `jacket`) | `items/jacket-fur-pink.webp` (refinamiento 1) | `c92171f6d166f1dfe85720ec3f89ac7d0aca6491ccf517cd25762b38cb8ce107` | x 366–1226, y 1456–2467 | Aprobado (6 dic 2026) |
| Fur Crop Noir (`jacket-fur-black`, Chaquetas, 320) | `items/jacket-fur-black.webp` (refinamiento 1) | `68dc83d935070ec658a73242d27db1924d0164d7ad11a84af6f4823c4eabf24b` | x 366–1231, y 1459–2467 | Aprobado (6 dic 2026) |
| Moto Leather (`jacket-moto`, Chaquetas, 300) | `items/jacket-moto.webp` (refinamiento 1) | `b05202c6742525772b966763b892355553e8029c86291e2806fef08dd83c852f` | x 376–1204, y 1466–2467 | Aprobado (6 dic 2026) |
| Denim Crop (`jacket-denim`, Chaquetas, 230) | `items/jacket-denim.webp` (refinamiento 1) | `2ee47101091fab6b331aaa980115823778c1e5369d35ac3aab02ec4392c1b970` | x 383–1201, y 1447–2467 | Aprobado (6 dic 2026) |
| Bomber Satín Lila (`jacket-bomber-lilac`, Chaquetas, 260) | `items/jacket-bomber-lilac.webp` (refinamiento 1) | `713424d9507131a8fe807d9b06a2c4856a13e64f2f3e27a881950c72a46e60c6` | x 350–1238, y 1448–2467 | Aprobado (6 dic 2026) |
| Plataformas Noir (`shoes-platform-black`, Plataformas, 260, capa `shoes`) | `items/shoes-platform-black.webp` | `72c7bbd49e2b2e801245983ac36f58a941764e2b3f09d95d065b495c03cc8d9d` | x 611–988, y 3440–3959 | Aprobado (7 dic 2026) |
| Botas Buckle Blancas (`shoes-boots-white`, Botas, 290) | `items/shoes-boots-white.webp` | `30dc9ebef364cf332e12381f39b6fc4b08d9609f42949846ec87fddf747adbe0` | x 622–977, y 3050–3959 | Aprobado (7 dic 2026) |
| Botas Noir + Calentadores (`shoes-boots-black-warm`, Botas, 290) | `items/shoes-boots-black-warm.webp` | `057dadd25bbbbe4244e87107e5c9e154d64585e976932f78d2627a98ef978320` | x 622–977, y 3100–3959 | Aprobado (7 dic 2026) |
| Botas Altas Rosa Charol (`shoes-knee-pink`, Botas, 310) | `items/shoes-knee-pink.webp` | `0d60acc04760902e87d3291abc358c56b99af4a24eff1497f43b2bb3c638ae5f` | x 617–979, y 3080–3959 | Aprobado (7 dic 2026) |
| Sneakers Chunky (`shoes-sneaker-chunky`, Tenis, 180) | `items/shoes-sneaker-chunky.webp` | `63992d0c4ceed9b141a67c01b1b36696f2ce6b1ec1a7ef74a39fa35910513cfd` | x 610–989, y 3650–3959 | Aprobado (7 dic 2026) |
| Sneakers Lila Glow (`shoes-sneaker-lilac`, Tenis, 190) | `items/shoes-sneaker-lilac.webp` | `ced4045a5f358c27680b02e905efbce779686999e4e90ac98923d7fd9afcbd00` | x 610–989, y 3650–3959 | Aprobado (7 dic 2026) |
| Tacones Chrome (`shoes-heels-chrome`, Tacones, 240) | `items/shoes-heels-chrome.webp` | `59634289ba7f92c4ce18897976e36e6a855c3e03d6baa5903cf61c3d6e67d4eb` | x 613–986, y 3615–3959 | Aprobado (7 dic 2026) |
| Tacones Strappy Rosa (`shoes-heels-pink`, Tacones, 220) | `items/shoes-heels-pink.webp` | `45e743fb8e93153ae394a73999194c59cdf43773bc9a8eac55552f775275e3ce` | x 613–986, y 3615–3959 | Aprobado (7 dic 2026) |
| Mary Jane Plataforma (`shoes-maryjane`, Plataformas, 230) | `items/shoes-maryjane.webp` | `d9be2d878edcf703360cb8610aa91916b0fc3bb1774e382db9b85620df956fd9` | x 611–988, y 3660–3959 | Aprobado (7 dic 2026) |
| Baguette Rosa (`bag-baguette-pink`, Bolsos, 200, capa `bag`) | `items/bag-baguette-pink.webp` | `34cfc85bdc6661c930f7df9cc325a027e6d76eac87817a2d6027aab354c85c80` | x 365–666, y 1555–2338 | Aprobado (7 dic 2026) |
| Baguette Crema (`bag-baguette-cream`, Bolsos, 200) | `items/bag-baguette-cream.webp` | `7b785dacdf7b770a7ee6e2eb7740b8e39d31735ce99ea35f35832870279a617f` | x 365–666, y 1555–2338 | Aprobado (7 dic 2026) |
| Baguette Noir (`bag-baguette-black`, Bolsos, 200) | `items/bag-baguette-black.webp` | `3d455f26888a5d5e409f81ed98c2a85ec0bd17140d178c246363a9e5197ba6a9` | x 365–666, y 1555–2338 | Aprobado (7 dic 2026) |
| Bolso Corazón Chrome (`bag-heart-chrome`, Bolsos, 240) | `items/bag-heart-chrome.webp` | `32bf602a86389b78496e36114d9380ba6e042a920bf02d1932e114e9d068601e` | x 366–667, y 1555–2364 | Aprobado (7 dic 2026) |
| Tote Glitter (`bag-tote-glitter`, Bolsos, 180) | `items/bag-tote-glitter.webp` | `a2ab2000649c62d14ab0864ebeada2e9e3bf3da64ba8365b9b23c3a92c14bf1a` | x 343–680, y 1555–2401 | Aprobado (7 dic 2026) |
| Cat-Eye Rosa (`glasses-cat-pink`, Lentes, 140) | `items/glasses-cat-pink.webp` | `d6fbc70cd1e25b60e7ff163eef04c58b16b920da07cecbc21af6fe41ff0242dd` | x 372–1227, y 796–1005 | Aprobado (7 dic 2026) |
| Cat-Eye Rosa (en la cabeza) (`glasses-cat-pink-head`, Lentes, 140) | `items/glasses-cat-pink-head.webp` | `b0d07170c78c93d3aa0068fc988d07891c41e3afdf73da80899c79803c3783b0` | x 422–1177, y 359–569 | Aprobado (7 dic 2026) |
| Lentes Corazón (`glasses-heart`, Lentes, 150) | `items/glasses-heart.webp` | `78106d8c1b9efdf98a725713b20756ef4bb09118400cbb48eb8f0055ab8ae0c2` | x 372–1227, y 789–1024 | Aprobado (7 dic 2026) |
| Redondos Chrome (`glasses-round-chrome`, Lentes, 160) | `items/glasses-round-chrome.webp` | `8c29e7803e7903876256308c7313364409bf7ea44b7a4605778affa7d4bae26e` | x 372–1227, y 788–1005 | Aprobado (7 dic 2026) |
| Aros Dorados XL (`earrings-hoops-gold`, Joyería, 120) | `items/earrings-hoops-gold.webp` | `d34be76979d25c1dffd7cd389f0d73174413b3408a049db86f458a4c130d3f7e` | x 295–1304, y 991–1200 | Aprobado (7 dic 2026) |
| Aros Plateados XL (`earrings-hoops-silver`, Joyería, 120) | `items/earrings-hoops-silver.webp` | `cc656eb9ecff3e6784f8879d59526294f5f1e92dcb589149aeaf3be119cb259a` | x 295–1304, y 991–1200 | Aprobado (7 dic 2026) |
| Estrellas Chrome (`earrings-stars`, Joyería, 90) | `items/earrings-stars.webp` | `b326bb6d4356441c03cd7129fbb4987e881d28e3b035e9c51ecc4b14b89041b6` | x 346–1253, y 958–1087 | Aprobado (7 dic 2026) |
| Gotas Rosé (`earrings-drops`, Joyería, 110) | `items/earrings-drops.webp` | `ea64ba37b66d7c0729556e3e677fbb85339fa959464a15fb628333e06304c384` | x 359–1240, y 961–1155 | Aprobado (7 dic 2026) |
| Collar Corazón (`necklace-heart`, Joyería, 130) | `items/necklace-heart.webp` | `5393570928f228826506dad236d5de9c9f228b1f5f70efdf0295e706e49f2dae` | x 700–899, y 1472–1628 | Aprobado (7 dic 2026) |
| Choker Terciopelo (`necklace-choker`, Joyería, 80) | `items/necklace-choker.webp` | `8046d213d28ba569aac6111e1e0127ddd9019cec9c4407aa309ec0a1c912fb3a` | x 737–862, y 1386–1440 | Aprobado (7 dic 2026) |
| Perlas Clásicas (`necklace-pearls`, Joyería, 150) | `items/necklace-pearls.webp` | `024d1697a4daa6d72976ec525dd21bbea041d0fdfa83298ddde192bfd9ad7fa8` | x 707–892, y 1455–1556 | Aprobado (7 dic 2026) |
| Pulseras Doradas (`bracelet-bangles`, Joyería, 90) | `items/bracelet-bangles.webp` | `cd59030e4da7b594c2763554217fd58f1ca737d6c7560dcd9ae74f7433bba094` | x 395–1204, y 2398–2469 | Aprobado (7 dic 2026) |
| Brazaletes Rock (`bracelet-studded`, Joyería, 100) | `items/bracelet-studded.webp` | `a45a0e2839812ab05d3df0a933ffc35f18e3acdc3b000e029eec878735b71a9c` | x 389–1210, y 2387–2441 | Aprobado (7 dic 2026) |
| Pasadores Dorados (`hair-clips-gold`, Accesorios, 70) | `items/hair-clips-gold.webp` | `699a6562ed0db753dfc2a11f80505b35cdaf5cbed79f92ad07d816de3b4f18f1` | x 539–678, y 439–573 | Aprobado (7 dic 2026) |
| Pinza Estrella (`hair-star-clip`, Accesorios, 80) | `items/hair-star-clip.webp` | `113415fe3a0f58c871fb1a49088eab2c9ef352d0496189b605663f594e2b6792` | x 939–1076, y 384–514 | Aprobado (7 dic 2026) |
| Diadema Rosa (`hair-headband-pink`, Accesorios, 70) | `items/hair-headband-pink.webp` | `9571989d44babd91136b5791e6c04dbec1fb11528d2512d8c039f1c83c0051dc` | x 369–1230, y 404–697 | Aprobado (7 dic 2026) |
| Cinturón Tachas (`belt-studded`, Accesorios, 110) | `items/belt-studded.webp` | `cf9ec2c4b2bb5f87b2a9fc780a0a90529e55965c430702a485427fb1123d50c3` | x 572–1027, y 2320–2411 | Aprobado (7 dic 2026) |
| Cinturón Café Oro (`belt-brown-gold`, Accesorios, 100) | `items/belt-brown-gold.webp` | `3b2eacd1b034158e117679f178b7a8daefb5c002f6b9ce5045c7c203d4d6b97a` | x 572–1027, y 2320–2411 | Aprobado (7 dic 2026) |

## Piloto 01 — blusas (paquete `DOLLITUDE_ROPA_PILOTO.zip`, 6 dic 2026)

**Estado:** Cami Butterfly Noir y Cami Heart Candy aprobadas el 6 de diciembre de 2026 con el refinamiento 1.

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA y los recuadros coinciden con su `validacion.json`. Personajes, peinados y máscaras sin cambios (verificado con SHA-256). Catálogo sin cambios: mismos identificadores, precios, categoría y profundidad.

**Verificado:**
- Ajuste: ambas blusas siguen el busto y la cintura de los cuerpos premium de las cuatro muñecas; los motivos (mariposa y corazón) quedan centrados.
- Ropa interior: no asoma en ninguna muñeca; el escote cubre por completo el sostén integrado.
- Escote y tirantes: escote corazón con borde limpio y tirantes dobles finos, sin cortes ni bordes duros.
- Compatibilidad: chaquetas (las cinco), pantalones, faldas, bolsos y cinturones se superponen en el orden correcto; la blusa queda bajo la chaqueta y sobre la cintura del pantalón o la falda.
- Diez peinados: sin choques; los peinados largos caen por detrás o por delante según su capa.
- Miniaturas: la tienda y el vestidor usan la capa premium recortada.
- Tienda y probador: ambas aparecen como «Tuyo» y el probador muestra la versión premium con «Ya está en tu inventario» (son las prendas iniciales de Nina y Lia, así que no se pueden volver a comprar). El flujo de compra se verificó comprando otra prenda con las blusas puestas.
- Vestidor: inventario, selección por toque y arrastre al escenario funcionan con las cuatro muñecas; el conjunto se conserva al recargar.
- Encuadre: sin desplazamiento vertical en celular (390 × 844) ni en escritorio (1440 × 900).

**Defecto menor (corregido en el refinamiento 1):** los costados de la prenda sobresalen entre 12 y 17 px más allá del contorno del torso. En las esquinas superiores, la prenda cubre la cara interna del brazo junto a la axila; más abajo asoma ligeramente sobre la cintura. Coordenadas en el lienzo de 1600 × 4000 (captura `03_defecto_costados`):
- `top-butterfly-cami.webp`: izquierda x 545–620, derecha x 978–1054, y 1678–1903 (6446 px).
- `top-heart-cami.webp`: izquierda x 543–617, derecha x 982–1055, y 1678–1894 (6825 px).
- Corrección sugerida: recortar los costados al contorno del torso del cuerpo premium (el borde del hueco entre brazo y torso), sin tocar el escote, los tirantes ni el motivo.
- En el juego, el exceso equivale a ≈ 1 px en un celular; se nota sobre todo en primeros planos.

Capturas: `docs/capturas/prendas-piloto-01/`.

### Refinamiento 1 — costados ajustados al torso (paquete `DOLLITUDE_BLUSAS_REFINADAS.zip`)

| Archivo | SHA-256 original (verificado en la rama) | SHA-256 nuevo (verificado en el paquete) |
|---|---|---|
| `top-butterfly-cami.webp` | `f7fc15026462baf3ad3f5ad1bf54ca497667f7d86b2d21a3aed35028b7a8d6dc` | `ec87a63eba210b71e685b4223f7da5438a2ea9c20759c2c6996fab2fdfa6d6ae` |
| `top-heart-cami.webp` | `78cefd125544f2696e3f89c45696598e85c26d1ce59e7df2556576d23db1b81d` | `f9c84504a5e7c7ac6c019e1705bcf19feafbe992cb26c2bc5132680fa4a1de1f` |

- Solo cambian los paneles laterales: los cambios visibles empiezan en y = 1660 (x 535–1065 / 533–1066). Tirantes, escote y bordados quedan iguales.
- Píxeles fuera del torso (alfa > 128, mismo método de la revisión anterior, válido para las cuatro muñecas porque sus cuerpos tienen el mismo alfa): butterfly 6446 → **0**; heart 6825 → **0**. A y = 1680 la prenda ocupa x 558–1041 y a y = 1880, x 612–987, dentro del torso.
- Sin huecos nuevos: las únicas zonas cerradas transparentes son el espacio entre los dos hilos de cada tirante doble, iguales a la versión anterior.
- Verificado en el juego: axilas despejadas y cintura ajustada en las cuatro muñecas; costuras y textura continuas hasta el borde; la ropa interior no asoma; compatibles con las cinco chaquetas, bolsos y cinturones; miniaturas, probador, vestidor (toque, arrastre, inventario, recarga) y compra correctos en celular y escritorio, sin desplazamiento vertical ni errores en la consola.

Capturas: `docs/capturas/prendas-piloto-01/refinamiento-1/`.

## Lote 02 — seis blusas (paquete `DOLLITUDE_BLUSAS_LOTE_02.zip`, 6 dic 2026)

**Estado:** las seis blusas quedaron aprobadas el 6 de diciembre de 2026: Baby Tee Glitter, Top Lila Puff y Crop Tejido Rosé en su versión original; Tank Rock Star, Corset Leopardo y Top Chrome Liquid con el refinamiento 1. Las ocho blusas premium del catálogo están aprobadas.

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA y las cajas alfa de las seis capas coinciden con su `validacion.json`. Las dos camis aprobadas, los personajes, los peinados y las máscaras no cambiaron (85 de 85 huellas iguales). Catálogo sin cambios.

**Verificado:**
- Ajuste: las seis siguen el torso, las axilas, los hombros y la cintura de las cuatro muñecas (las cuatro comparten el mismo alfa de cuerpo).
- Texturas y costuras continuas, sin bandas ni cortes; sin huecos indebidos: las únicas zonas cerradas transparentes son, en el corset, el espacio entre cada tirante y el borde de la copa (x 584–639 y 961–1017, y 1558–1641) y, en el halter, la abertura entre el collar y el escote (x 648–950, y 1463–1681), ambas propias del diseño.
- Crop Tejido Rosé: las mangas largas se unen a los hombros sin costura visible y terminan en puños limpios a la altura de la muñeca. Bajo las chaquetas, las mangas quedan ocultas sin solaparse.
- Top Lila Puff: mangas abullonadas con volumen y frunce, simétricas, sin cortes en el hombro.
- Top Chrome Liquid: el escote en V con collar halter cubre por completo el sostén en las cuatro muñecas (resuelve el pendiente acordado para esta prenda). El collar rodea el cuello por diseño.
- Baby Tee Glitter: mangas cortas y cuello redondo limpios. Es algo más rosa que el color del catálogo, como indica el paquete.
- Compatibilidad: chaquetas, pantalones, faldas, bolsos, cinturones y los diez peinados, sin choques.
- Juego (celular y escritorio): miniaturas premium en tienda y vestidor; probador con la versión premium; compra de las cuatro blusas que no vienen en el kit inicial; inventario, toque y arrastre en las cuatro muñecas; el conjunto se conserva al recargar; sin desplazamiento vertical ni errores en la consola.

**Estado:** Baby Tee Glitter, Top Lila Puff y Crop Tejido Rosé aprobadas el 6 de diciembre de 2026, con sus diseños y colores actuales.

**Defectos (corregidos en el refinamiento 1; captura `lote-02/03_defectos`), coordenadas en el lienzo de 1600 × 4000:**
- **Tank Rock Star — tirantes:** la parte superior de los dos tirantes termina en un corte recto que sobresale del hombro y se ve sobre el cabello o el fondo: x 584–609 (izquierdo) y x 988–1017 (derecho), y 1540–1562. Corrección sugerida: redondear la punta del tirante siguiendo la curva del hombro o prolongarla por detrás del hombro.
- **Tank Rock Star, Corset Leopardo y Top Chrome Liquid — franja derecha:** el costado derecho sobresale 1–2 px del torso en la cintura: x 958–1041, y 1700–1960 (tank 259 px, corset 289 px, chrome 260 px). El costado izquierdo es correcto. Casi imperceptible en el juego.

Capturas: `docs/capturas/prendas-lote-02/` (incluye la comparativa de las ocho blusas premium sobre las cuatro muñecas).

### Refinamiento 1 — tirantes del tank y costados derechos (paquete `DOLLITUDE_BLUSAS_LOTE_02_REFINADAS.zip`)

| Archivo | SHA-256 original (verificado en la rama) | SHA-256 nuevo (verificado en el paquete) |
|---|---|---|
| `top-star-tank.webp` | `18505d59d1bbcdc52aea229a090def56d9494b589244dab9b95f580c24176c0d` | `bf312ede27b1435289df1b6b7bb29250c058368d4509bfe89fd8df6894ec0921` |
| `top-leopard-corset.webp` | `e00497f4c556c202a7b4ead9f1b25ff7fe80cb378f3865e106998c45347ce7be` | `507302719417252d216d27046d7ccc00656eec8d3687a07fd91a470e2f82c1ff` |
| `top-chrome-halter.webp` | `079844c7a02f867791eb10bd6d1a5b09662eff33bbef9845261bb296a7529e77` | `4b1df01987437e96cd6a47bef636a806bf636d039cfa964a0392df6fdc4e2714` |

- Solo se recortó el alfa: ningún píxel que sigue visible cambió de color y ninguno ganó opacidad. Zonas modificadas: tank x 581–1041, y 1540–1964 (2057 px); corset x 942–1041, y 1700–2009 (1186 px); chrome x 956–1041, y 1700–1967 (983 px). Escote, área central, texturas y anclajes sin cambios.
- Píxeles opacos (alfa > 128) fuera del cuerpo: tank 748 → **0**; corset 303 → **0**; chrome 264 → **4** (x 1041, y 1681–1684, a 1 px del contorno, imperceptibles). El collar del halter queda fuera de esta cuenta porque rodea el cuello por diseño.
- Los únicos píxeles con algo de alfa fuera del cuerpo son el antialias del borde, a 1 px como máximo del contorno.
- Tank Rock Star: las puntas de los tirantes ahora son redondeadas y siguen la curva del hombro.
- Verificado en el juego: la ropa interior no asoma; costuras y texturas continuas; compatibles con las cuatro muñecas, los diez peinados, chaquetas y accesorios; tienda, probador, compra, vestidor (inventario, toque, arrastre, recarga) correctos en celular y escritorio, sin desplazamiento vertical ni errores en la consola.

Capturas: `docs/capturas/prendas-lote-02/refinamiento-1/`.

## Lote 03 — pantalones y faldas (paquete `DOLLITUDE_PANTALONES_FALDAS.zip`, 6 dic 2026)

**Estado:** las nueve prendas quedaron aprobadas el 6 de diciembre de 2026 (las cuatro faldas en su versión original y los cinco pantalones con el refinamiento 1). Con las ocho blusas, suman 17 prendas premium aprobadas.

Nueve capas `bottom`: cinco pantalones (`pants-cargo-denim`, `pants-cargo-black`, `pants-flare-pink`, `pants-skinny-leather`, `pants-straight-light`) y cuatro faldas (`skirt-pleated-pink`, `skirt-olive-utility`, `skirt-plaid`, `skirt-denim-mini`).

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA y las cajas alfa coinciden con su `validacion.json`. Los 91 recursos anteriores (8 blusas aprobadas, personajes, 10 peinados y máscaras) no cambiaron: 91 de 91 huellas iguales. Catálogo sin cambios: mismos identificadores, nombres, precios, categorías, ranura y profundidad.

**Verificado:**
- Cintura, cadera y piernas: las nueve capas siguen la silueta común de las cuatro muñecas; la pretina queda a la altura de la cadera (y ≈ 2291) y el ombligo queda descubierto como en el diseño original.
- Ropa interior con las faldas: no asoma en ninguna de las cuatro (0 px descubiertos en las cuatro muñecas).
- Continuidad de texturas: denim, cuero, satín, glitter y tartán sin cortes ni bandas; costuras, pespuntes, botones, bolsillos y cadenas continuos. Sin huecos internos salvo la abertura natural entre las piernas del flare.
- Separación entre piernas: cargos y jeans rectos con una abertura natural de 8–9 px (lienzo 1600) de la entrepierna al bajo; skinny de 21 px en el muslo a 82 px en el tobillo; el flare se separa de la entrepierna hasta y ≈ 3457, sus campanas se tocan entre y 3458 y 3730 y se vuelven a abrir en el bajo, como un pantalón acampanado real.
- Bajos: dobladillos limpios; los pantalones anchos, rectos y acampanados caen sobre el zapato y el skinny entra en las botas.
- Zapatos y botas: los nueve pares del catálogo se probaron con los cinco pantalones y las cuatro faldas.
- Cinturones, cadenas, bolsos y chaquetas: el cinturón queda sobre la pretina, las cadenas de Cargo Rock Chains siguen visibles y bolsos y chaquetas se superponen en el orden correcto.
- Blusas premium: las ocho combinan con las nueve prendas sin choques en la cintura.
- Juego (celular 390 × 844 y escritorio 1440 × 900): miniaturas premium en la tienda y el vestidor; probador con la capa premium; compra de las cinco prendas que no vienen en el kit inicial (Flare, Skinny, Jeans Ice Wash, Mini Tartán y Mini Denim; carrito de 5 líneas); inventario, selección por toque y arrastre al escenario con las cuatro muñecas; el conjunto se conserva al recargar; sin desplazamiento vertical ni errores en la consola.
- 37 pruebas, lint, TypeScript y compilación correctos.

**Defecto detectado — la ropa interior asomaba en las caderas con los cinco pantalones (resuelto en el refinamiento 1).** El corte alto lateral de la ropa interior integrada sobresale por encima de la pretina en ambas caderas, en las cuatro muñecas (silueta común). Coordenadas en el lienzo 1600 × 4000:

| Pantalón | Cadera izquierda | Cadera derecha |
|---|---|---|
| Cargo Denim Y2K | x 601–614, y 2304–2326 | x 986–998, y 2305–2327 |
| Cargo Rock Chains | x 601–613, y 2304–2327 | x 988–998, y 2305–2325 |
| Flare Rosa Satín | x 599–616, y 2304–2340 | x 985–999, y 2305–2333 |
| Skinny Leather | x 599–616, y 2304–2339 | x 984–1000, y 2305–2337 |
| Jeans Ice Wash | x 600–613, y 2304–2329 | x 987–998, y 2305–2327 |

Son de 13 a 18 px de ancho y de 21 a 37 px de alto en el lienzo premium (unos 4 × 9 px en pantalla). Corrección sugerida para el artista: extender la pretina hasta y ≈ 2300 en esas zonas o cubrir la esquina con el borde del pantalón. No se modificó el arte.

**Resuelto en el lote 06 (calzado premium):** con el flare, el puño de las botas `shoes-boots-white`, `shoes-boots-black-warm` y `shoes-knee-pink` asoma a los lados de la rodilla. Ya pasaba con el pantalón vectorial original, y la versión premium lo reduce. Depende del arte vectorial de las botas y del orden de capas, así que se dejó sin cambios.

Capturas: `docs/capturas/prendas-lote-03/` (comparativa original | premium, conjuntos completos con las ocho blusas premium, zapatos y botas, accesorios, cintura, defecto anotado y juego en celular y escritorio).

### Refinamiento 1 — pretinas de los pantalones (paquete `DOLLITUDE_PANTALONES_REFINADOS.zip`)

Solo se sustituyeron los cinco pantalones. Las faldas y los demás recursos no cambiaron: 95 de 95 huellas iguales (91 anteriores y las cuatro faldas).

| Archivo | SHA-256 original (verificado en la rama) | SHA-256 nuevo (verificado en el paquete) | Zona modificada |
|---|---|---|---|
| `pants-cargo-denim.webp` | `2d02f26afd219e97637b5732cf5529f3911b35bfa8cd3f8eb4119b135ff5d988` | `120e734c13bdde4637344f21fce47cc12343a82d1054f845d71c080fff1fa549` | x 578–1021, y 2291–2351 |
| `pants-cargo-black.webp` | `1737ee7c886a1e7f680512de6b6d5b0f868d2acf0fa288fc1b6d5efe6912403d` | `c56fc8bef4ce301cc4115ee6747db65e6cf3b5bc4c23a73846a945cb39dd38e1` | x 582–1019, y 2291–2351 |
| `pants-flare-pink.webp` | `a2288b1ea550ae2659b79e250a0c45845a3b5bf54e37e1991c1cf6aa3c2fd19f` | `8ee7dfd775f70c49c72ed5c963b6433c5addf1a106a6f80e8722bd76d8f6cca9` | x 583–1016, y 2291–2351 |
| `pants-skinny-leather.webp` | `f1469f71495a9a8d53b21f15886b149bd547c8db8c06669863e90126333827b9` | `6adaa9e8e3c29fbaa22c639c910dfc253abcd2294fc7ad7b03f640ea6acbaf29` | x 580–1021, y 2293–2351 |
| `pants-straight-light.webp` | `8f28a549fed9e1653ac490bf2fae037390aba8bf2bae0dd06301db82fdb4d16a` | `36e9d9626b281b757ad32e92c0b845b6b448f46e84849ca1d25d2cd4f97bdb73` | x 577–1022, y 2293–2351 |

- **Debajo de y = 2352 los píxeles son idénticos**: 0 diferencias en RGBA en los cinco archivos. Piernas, bolsillos, cadenas, campanas, separación entre piernas y dobladillos se conservan.
- Fuera de la zona declarada solo cambia el color oculto de píxeles totalmente transparentes (x 1023–1059; alfa 0 antes y después), sin efecto visible.
- Dimensiones 1600 × 4000 y modo RGBA correctos.
- **Ropa interior en las caderas:** antes 230–452 px descubiertos (alfa < 128) en cada pantalón; ahora **0 en los cinco**. Con el umbral estricto (alfa < 248), solo quedan 4 px de antialias en el flare. Las cuatro muñecas comparten la silueta, así que el resultado vale para todas (comprobado también en el juego).
- **Pretina:** el ancho a la altura de la cadera crece de 26 a 32 px por lado, y en y = 2351 coincide exactamente con la fila 2352, así que no hay escalón. El salto de color entre las filas 2351 y 2352 es igual que antes (por ejemplo, 12,1 → 12,0 en Cargo Denim). La parte central (botón, bragueta y presillas centrales) no cambia.
- **Costuras:** pespuntes y bordes siguen continuos, sin cortes ni duplicados, y la nitidez de los costados se mantiene (gradiente horizontal medio 2,0–5,1 antes y 2,3–5,0 después). Observación menor: el estiramiento horizontal ensancha un poco las presillas laterales; en el lienzo premium se nota, pero en el juego es imperceptible (`costados_pretina_zoom.jpg`).
- Sin huecos nuevos en la pretina.
- **Compatibilidad:** cinturones (studded y brown-gold), las ocho blusas premium, bolsos y las cinco chaquetas se superponen en el orden correcto con las cuatro muñecas.
- **Juego (celular 390 × 844 y escritorio 1440 × 900):** tienda, probador, compra de las cinco prendas, inventario, toque, arrastre y recarga correctos; sin desplazamiento vertical ni errores en la consola.
- 37 pruebas, lint, TypeScript y compilación correctos.
- El puño de las botas altas que asomaba junto a la rodilla con el flare quedó resuelto en el lote 06 (calzado premium).

Capturas: `docs/capturas/prendas-lote-03/refinamiento-1/`.

## Lote 04 — vestidos (paquete `DOLLITUDE_VESTIDOS_LOTE04.zip`, 6 dic 2026)

**Estado:** los cuatro vestidos quedaron aprobados el 6 de diciembre de 2026: Bodycon Star Night con su silueta original, y Slip Dress Champagne, Babydoll Bubblegum y Mini Disco Glitter con el refinamiento 1. En total hay 21 prendas premium aprobadas.

Cuatro capas `dress`: `dress-slip-satin`, `dress-star-bodycon`, `dress-babydoll` y `dress-glitter-mini`.

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA y las cajas alfa coinciden con su `validacion.json`. Los 100 recursos anteriores no cambiaron (100 de 100 huellas iguales). Catálogo sin cambios: mismos identificadores, nombres, precios, categoría, ranura y profundidad. Opacidad interior igual que en las prendas aprobadas (mediana de alfa 253; mínimo 222–246 en el antialias de pliegues).

**Verificado:**
- **Escote de Mini Disco Glitter corregido:** el escote en V es poco profundo y cubre por completo el centro del sostén en las cuatro muñecas (en el vestido vectorial original asomaba).
- **Ropa interior:** el Bodycon Star Night la cubre por completo (0 px descubiertos). Con los otros tres no asoma a escala de juego. Solo quedan píxeles sueltos en el contorno de la banda del sostén, bajo las axilas, de 1 a 9 px de ancho en el lienzo premium (0 a 2 px en pantalla). Están en x 586–593, y 1805–1810 y x 1009–1016, y 1799–1810 en los tres vestidos, y en x 1026–1034, y 1735–1764 en el slip y el glitter. Total descubierto (alfa < 128): slip 94 px, babydoll 36 px, glitter 142 px (`costados_sosten_residuo.jpg`).
- **Busto y axilas:** el slip y el glitter siguen el contorno del busto (como mucho 3–5 px fuera, en el antialias). El babydoll y el bodycon sobresalen hasta 11–14 px hacia la axila a la altura del busto (y 1678–1850; bodycon derecho x 1000–1051), un volumen apenas visible en el juego. Bajo la axila, el slip, el babydoll y el glitter quedan de 5 a 12 px por dentro del costado del torso, dejando ver una franja de piel (no ropa interior).
- **Cintura y caderas:** la caída sigue la silueta de las cuatro muñecas. El bodycon se separa hasta 21–26 px de la cintura a cada lado (y 2006–2249), así que la cintura queda menos marcada que en el vectorial original. El babydoll y el glitter se abren desde el talle como fue diseñado.
- **Texturas y costuras:** satén, vinilo con estrellas bordadas, encaje y glitter continuos, sin bandas ni huecos. Lazo del babydoll y bordes del escote limpios. Dobladillos terminados (volante de encaje en el babydoll).
- **Manos:** la capa de manos queda sobre los vuelos del babydoll y del glitter; no tapan ni cortan los dedos.
- **Diez peinados:** sin choques; el cabello largo cae por detrás o por delante según su capa.
- **Chaquetas, bolsos, zapatos y joyas:** las cinco chaquetas, los cinco bolsos, los nueve pares de zapatos, el collar y las pulseras se superponen en el orden correcto.
- **Juego (celular 390 × 844 y escritorio 1440 × 900):**
  - Miniaturas premium en la tienda y el vestidor; el probador muestra la versión premium.
  - Babydoll aparece como «Tuyo» (kit inicial).
  - Compra de Slip (260), Bodycon (240) y Mini Disco (280): carrito de 3 líneas.
  - Inventario, toque, arrastre al escenario y recarga, con las cuatro muñecas.
  - Sin desplazamiento vertical ni errores en la consola.
- 37 pruebas, lint, TypeScript y compilación correctos.

**Defecto detectado — puntas de los tirantes fuera del hombro (slip, babydoll y glitter; resuelto en el refinamiento 1).** Las puntas de los tirantes suben por encima del contorno del hombro y se ven contra el fondo, sobre todo con peinados cortos o recogidos (bob, space buns, moño). Sobresalen hasta 17–22 px en el lienzo premium (unos 5 px en pantalla). Es el mismo caso que se corrigió en el Tank Rock Star. Coordenadas (lienzo 1600 × 4000):

| Vestido | Hombro izquierdo | Hombro derecho |
|---|---|---|
| Slip Dress Champagne | x 584–649, y 1518–1560 (701 px) | x 954–1025, y 1518–1568 (859 px) |
| Babydoll Bubblegum | x 585–642, y 1518–1560 (745 px) | x 961–1022, y 1518–1566 (860 px) |
| Mini Disco Glitter | x 576–642, y 1518–1567 (862 px) | x 964–1035, y 1518–1575 (1139 px) |

Corrección sugerida para el artista: terminar o redondear las puntas sobre la curva del hombro (y ≥ 1540 en esas columnas), sin salir del contorno del cuerpo. No se modificó el arte.

**Observaciones (no son defectos del arte nuevo):** los cinturones vectoriales quedan a la altura de la cadera con la anchura del cuerpo, así que sobre el vuelo del babydoll no lo rodean; ya pasaba con el vestido vectorial. **Pendiente para la fase de accesorios premium**, por indicación.

Capturas: `docs/capturas/prendas-lote-04/` (comparativa original | premium de los cuatro vestidos sobre las cuatro muñecas, busto, costados, tirantes, manos y dobladillos, diez peinados, chaquetas, bolsos y cinturones, zapatos y juego en celular y escritorio).

### Refinamiento 1 — puntas de los tirantes (paquete `DOLLITUDE_VESTIDOS_REFINADOS.zip`)

Solo se sustituyeron Slip Dress Champagne, Babydoll Bubblegum y Mini Disco Glitter. El Bodycon Star Night y los demás recursos no cambiaron: 101 de 101 huellas iguales.

| Archivo | SHA-256 original (verificado en la rama) | SHA-256 nuevo (verificado en el paquete) | Alfa modificado |
|---|---|---|---|
| `dress-slip-satin.webp` | `3fdb786fc99d45f8f07712ee095f76bcb7e745ccc4180983e17e6f11c9472677` | `83cf866e571f225908f8233be554a5558afddbf431a5902eca3521bbc4ad1572` | x 573–1037, y 1515–1576 (2770 px) |
| `dress-babydoll.webp` | `86d36729e4e1070e5df53e9b42298a41a7ea5fc35e2dfb3c0b92eedb977b7ff5` | `82956b1aa6ed665fd983e0b4b24cf39342fe1d98fe5b18fd96229be903e60d94` | x 573–1031, y 1515–1572 (2728 px) |
| `dress-glitter-mini.webp` | `430325936178de0bba18682d2de7b9cad7c47c66a062dbdc41b7a499c7e2eb23` | `b545a832f0384b2d99a4f83cc0bb4d6c087f9b1d7b4cb08e2b5992d3aada4edd` | x 565–1045, y 1515–1583 (3302 px) |

- **Solo canal alfa:** todos los cambios están por encima de y = 1584. Ningún píxel visible cambió de color (0 px) y ninguno ganó opacidad (0 px). Dimensiones 1600 × 4000 y modo RGBA correctos.
- **Píxeles opacos fuera del cuerpo (alfa > 128, hombros):** slip 1560 → **0**, babydoll 1606 → **0**, glitter 2003 → **0**. Solo queda el antialias del borde (126–146 px con alfa parcial), a 1 px como máximo del contorno.
- **Terminación de los tirantes:** las puntas terminan sobre la curva del hombro siguiendo la silueta común; sin ganchos ni cortes rectos, en las cuatro muñecas.
- **Peinados recogidos:** con bob, space buns y moño alto ya no se ven puntas contra el fondo.
- **Sin cambios en el resto:** escotes, busto, lazo, encaje, glitter, costuras, faldas y dobladillos idénticos. La cobertura del sostén no cambia (la zona modificada queda por encima del sostén, que empieza en y 1632).
- **Accesorios:** las cinco chaquetas, los bolsos, el collar y los cinturones se superponen en el orden correcto.
- **Juego (celular 390 × 844 y escritorio 1440 × 900):**
  - Tienda, probador y compra de Slip, Bodycon y Mini Disco (carrito de 3 líneas).
  - Inventario, toque, arrastre y recarga con las cuatro muñecas.
  - Sin desplazamiento vertical ni errores en la consola.
- 37 pruebas, lint, TypeScript y compilación correctos.
- Se mantienen las observaciones anteriores: el residuo imperceptible del contorno del sostén y los cinturones con el Babydoll (pendientes para la fase de accesorios).

Capturas: `docs/capturas/prendas-lote-04/refinamiento-1/`.

## Lote 05 — chaquetas (paquete `DOLLITUDE_CHAQUETAS_LOTE05.zip`, 6 dic 2026)

**Estado:** las cinco chaquetas quedaron aprobadas el 6 de diciembre de 2026 con el refinamiento 1, conservando la superposición natural del puño de Crop Tejido Rosé. En total hay 26 prendas premium aprobadas.

Cinco capas `jacket` (delanteras, sin capa trasera): `jacket-fur-pink`, `jacket-fur-black`, `jacket-moto`, `jacket-denim` y `jacket-bomber-lilac`.

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA, las cajas alfa y los píxeles visibles coinciden con su `validacion.json`. Los 104 recursos anteriores no cambiaron (104 de 104 huellas iguales). Catálogo sin cambios: mismos identificadores, nombres, precios, categoría, ranura y profundidad (chaqueta 80, bajo manos 90, pulseras 95 y bolsos 100).

**Verificado:**
- **Hombros, brazos y mangas:** las cinco cubren por completo hombros y brazos en las cuatro muñecas (0 px de brazo descubierto entre el hombro y el puño, salvo lo indicado en la Bomber). Los peluches y la Bomber tienen la holgura prevista.
- **Texturas y costuras:** peluche, cuero, denim y satén continuos, sin huecos. Sin bandas en cremalleras, botones, broches, bolsillos, puños de rib y pespuntes.
- **Cuellos y abertura frontal:** solapas del peluche, cuello y solapas del moto, cuello camisero del denim y cuello de rib de la Bomber limpios. La abertura deja ver la blusa o el vestido y el cuello queda libre.
- **Prendas inferiores:** el bajo del torso de las chaquetas termina sobre el talle. Las nueve prendas inferiores y los cuatro vestidos siguen visibles; solo las mangas pasan junto a la cadera.
- **Mangas de las blusas:** Baby Tee Glitter y Top Lila Puff quedan cubiertas por las cinco chaquetas (0–12 px sueltos en el contorno del hombro, imperceptibles). Con Crop Tejido Rosé solo asoma el puño en la Bomber y el Denim (ver abajo).
- **Combinaciones:** probadas con las ocho blusas, los cuatro vestidos, las nueve prendas inferiores, los diez peinados (el mechón delantero cae sobre la chaqueta como estaba previsto), las pulseras, los collares, los aretes, los cinco bolsos y los cinturones.
- **Juego (celular 390 × 844 y escritorio 1440 × 900):**
  - Miniaturas premium en la tienda y el vestidor; el probador muestra la versión premium.
  - Fur Crop Rosa y Fur Crop Noir aparecen como «Tuyo» (looks iniciales de Nina y Sofi).
  - Compra de Moto (300), Denim (230) y Bomber (260): carrito de 3 líneas.
  - Inventario, toque, arrastre y recarga con las cuatro muñecas.
  - Sin desplazamiento vertical ni errores en la consola.
- 37 pruebas, lint, TypeScript y compilación correctos.

Nota de prueba: en escritorio, un arrastre sintético con saltos de ~70 px por evento desde la tarjeta más lejana (Moto Leather) no se registró. Con pasos de ≤ 57 px, como los de un ratón o un dedo reales, funciona con las cuatro muñecas. Las mecánicas no se modificaron.

**Defecto detectado 1 — los puños quedaban cortados por la capa de manos (las cinco chaquetas; resuelto en el refinamiento 1).** Las mangas bajan 36–43 px por debajo del borde superior de la capa de manos (y = 2469). Como las manos se dibujan encima de la chaqueta (profundidad 90 sobre 80), la muñeca tapa el centro del puño con un borde horizontal recto y quedan dos pestañas de manga a los lados. En pantalla se ve como un rectángulo de piel que corta el puño. Zonas de solape (lienzo 1600 × 4000):

| Chaqueta | Puño izquierdo | Puño derecho |
|---|---|---|
| Fur Crop Rosa | x 415–474, y 2469–2505 (1720 px) | x 1126–1184, y 2469–2504 (1673 px) |
| Fur Crop Noir | x 415–474, y 2469–2504 (1863 px) | x 1124–1184, y 2469–2505 (1872 px) |
| Moto Leather | x 415–476, y 2469–2511 (2036 px) | x 1123–1184, y 2469–2510 (1870 px) |
| Denim Crop | x 415–475, y 2469–2507 (1918 px) | x 1124–1184, y 2469–2507 (1766 px) |
| Bomber Satín Lila | x 415–474, y 2469–2506 (1716 px) | x 1124–1184, y 2469–2505 (1603 px) |

Corrección sugerida para el artista: terminar el puño por encima de y = 2469 en todo su ancho (x 400–500 y 1100–1200), conservando su forma. El motor no se modificó.

**Defecto detectado 2 — puño izquierdo de la Bomber (resuelto en el refinamiento 1).** El rib del puño izquierdo queda más estrecho que el brazo por el lado interior: asoma piel en x 483–489, y 2416–2449 (113 px). Con Crop Tejido Rosé, la manga del tejido asoma por ese hueco (x 479–492, y 2414–2495; 564 px) y por el interior del puño derecho (x 1109–1113, y 2442–2481; 62 px). Con el Denim asoma mucho menos del tejido: x 485–491, y 2444–2487 y x 1184–1189, y 2483–2489 (164 px en total, 1–2 px en pantalla). Con el Moto y los peluches no asoma (≤ 38 px sueltos en el contorno).

Capturas: `docs/capturas/prendas-lote-05/` (comparativa original | premium de las cinco chaquetas sobre las cuatro muñecas, conjuntos completos premium y originales, cuellos, puños, ocho blusas, vestidos, prendas inferiores, accesorios, diez peinados, defectos anotados y juego en celular y escritorio).

### Refinamiento 1 — puños sobre la capa de manos (paquete `DOLLITUDE_CHAQUETAS_REFINADAS.zip`)

Solo se sustituyeron las cinco chaquetas. Los otros 104 recursos no cambiaron (104 de 104 huellas iguales).

| Archivo | SHA-256 original (verificado en la rama) | SHA-256 nuevo (verificado en el paquete) | Píxeles opacos desde y 2468 |
|---|---|---|---|
| `jacket-fur-pink.webp` | `12ce58b61a454424fadf71a369045fedd4e5ca95c6aa54f49442dbe9c2d41099` | `c92171f6d166f1dfe85720ec3f89ac7d0aca6491ccf517cd25762b38cb8ce107` | 13388 → 0 |
| `jacket-fur-black.webp` | `8f7a5ee680c6da66c10b36349e69876150c84c14b2eea4d690d04e05851fc02c` | `68dc83d935070ec658a73242d27db1924d0164d7ad11a84af6f4823c4eabf24b` | 15880 → 0 |
| `jacket-moto.webp` | `bcaa434e50f168f43938ed7cc0a25495ec07424f7edac9d03f4d6b7aeb0fb017` | `b05202c6742525772b966763b892355553e8029c86291e2806fef08dd83c852f` | 6878 → 0 |
| `jacket-denim.webp` | `ec6c2856f4b073c58438796310c259cd6fd508771ae7541c56fd635072136d59` | `2ee47101091fab6b331aaa980115823778c1e5369d35ac3aab02ec4392c1b970` | 5752 → 0 |
| `jacket-bomber-lilac.webp` | `b7121efcc6f5867d86602cfb5c35475ae3df061a2e2b0f07b06ad2821858adf6` | `713424d9507131a8fe807d9b06a2c4856a13e64f2f3e27a881950c72a46e60c6` | 5137 → 0 |

- **Por encima de y = 2190 todo es idéntico** (0 píxeles distintos). Las mangas se acortaron con una compresión vertical continua entre y 2190 y el puño.
- **Desde y = 2468 no queda ningún píxel visible** de las chaquetas (alfa = 0 en las cinco). Dimensiones 1600 × 4000 y modo RGBA correctos.
- **Manos y puños:** la capa de manos ya no corta los puños. La parte opaca de los puños termina, como mucho, entre y 2460 y 2465, por encima del borde de las manos (y 2469); el antialias llega hasta y 2467. Cada puño conserva su borde original (pespunte, botón, rib o pelo) y deja ver la muñeca de forma natural.
- **Costuras, botones y texturas:** botón y pespunte del puño denim, costuras del moto, rayas del rib de la Bomber y pelo de los peluches continuos. La compresión no se nota a escala de juego. Sin huecos.
- **Cobertura lateral:** el hueco interior del puño izquierdo de la Bomber desapareció (0 px de brazo descubierto por encima del borde del puño); el puño de la Denim también cubre el brazo. La única piel visible es la muñeca, entre el puño y la mano.
- **Crop Tejido Rosé:** su puño asoma por debajo de las cinco chaquetas, entre y 2438 y 2498, como una manga interior natural. La capa de manos tapa el centro de ese puño de tejido igual que cuando se usa sin chaqueta (comportamiento ya aprobado del tejido), así que no se modificó. Superficie visible fuera de la mano: 2677–3219 px por chaqueta, repartidos a ambos lados de la muñeca.
- **Pulseras y bolsos:** las pulseras quedan sobre el puño o la muñeca y los bolsos sobre la manga, en el orden correcto.
- **Cuatro muñecas:** misma silueta; comprobado en el juego.
- **Juego (celular 390 × 844 y escritorio 1440 × 900):**
  - Tienda, probador y compra de Moto, Denim y Bomber.
  - Inventario, toque, arrastre y recarga con las cuatro muñecas.
  - Sin desplazamiento vertical ni errores en la consola.
- 37 pruebas, lint, TypeScript y compilación correctos.

Capturas: `docs/capturas/prendas-lote-05/refinamiento-1/`.

## Lote 06 — calzado (paquete `DOLLITUDE_CALZADO_LOTE06.zip`, 6 dic 2026)

**Estado:** los nueve pares quedaron aprobados el 7 de diciembre de 2026. En total hay 35 artículos premium aprobados.

Nueve capas `shoes`: `shoes-platform-black`, `shoes-boots-white`, `shoes-boots-black-warm`, `shoes-knee-pink`, `shoes-sneaker-chunky`, `shoes-sneaker-lilac`, `shoes-heels-chrome`, `shoes-heels-pink` y `shoes-maryjane`.

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA, las cajas alfa y los píxeles visibles coinciden con su `validacion.json`. Los 109 recursos anteriores no cambiaron (109 de 109 huellas iguales). Catálogo, personajes, motor y mecánicas sin cambios.

**Orden de capas (sin cambios en el motor):** la regla actual del motor ya da el orden correcto con las capas premium. El calzado va bajo el pantalón (profundidad 40) con los pantalones anchos, rectos y acampanados (Cargo Denim, Cargo Rock Chains, Jeans Ice Wash y Flare Rosa Satín). Va sobre la prenda (profundidad 55) con el Skinny Leather, las faldas y los vestidos. No hizo falta modificar el motor.

**Verificado:**
- **Alineación:** los centros de los pares quedan en x ≈ 705/892 (las piernas, en x ≈ 706/893) y las suelas apoyan en y 3956–3959, igual en las cuatro muñecas (silueta común). Las cañas siguen la pierna sin escalones.
- **Cobertura del pie:** las plataformas, las tres botas y los dos sneakers cubren el pie por completo. En los sneakers solo se ve el tobillo por encima del cuello.
- **Simetría y separación:** asimetría izquierda/derecha del 1,1–2,9 %, propia del dibujo (hebillas y lazos). Los pares nunca se tocan (separación mínima de 6–17 px en el lienzo premium).
- **Detalles:** cordones, hebillas, tachas, calentadores de punto, charol, cromo, satén y suelas dentadas continuos y sin cortes.
- **Aberturas de tacones y Mary Jane:** sobre los cuatro tonos de piel se ve el empeine dentro de la abertura y parte de la plantilla, sin halos ni recortes de color. Con lupa, el borde de la piel sigue la punta del pie de la muñeca y es recto; a escala de juego parece un empeine natural.
- **Flare Rosa Satín con botas altas — corregido:** las cañas de Botas Buckle Blancas, Botas Noir + Calentadores, Botas Altas Rosa Charol y Plataformas Noir ya no asoman por encima del bajo (0 px visibles por encima de y 3700 con el flare, los cargos y los jeans rectos; antes el puño de las botas se veía junto a la rodilla).
- **Skinny Leather:** las botas se dibujan sobre el pantalón, que queda metido en la caña. Las zapatillas, los tacones y la Mary Jane dejan ver el bajo del skinny.
- **Faldas y vestidos:** las nueve parejas combinan con las cuatro faldas y los cuatro vestidos.
- **Juego (celular 390 × 844 y escritorio 1440 × 900):**
  - Miniaturas premium en la Shoe Store y el vestidor; el probador muestra la versión premium.
  - Plataformas Noir, las dos botas blancas/negras y Sneakers Chunky aparecen como «Tuyo» (looks iniciales y kit).
  - Compra de Mary Jane (230), Botas Altas Rosa (310), Sneakers Lila (190), Tacones Chrome (240) y Tacones Strappy (220): carrito de 5 líneas.
  - Inventario, toque, arrastre y recarga con las cuatro muñecas.
  - Sin desplazamiento vertical ni errores en la consola.
  - En celular, la cuadrícula de Zapatos (9 pares) se desplaza en horizontal, como ya hacía.
- 37 pruebas, lint, TypeScript y compilación correctos.

**Observaciones (no bloquean):**
- **Botas Noir + Calentadores:** la caña es 3–4 px más estrecha que la pierna en sus bordes exteriores. Asoma una línea de piel de x 665–670, y 3600–3707 (pie izquierdo) y x 931–934, y 3643–3705 (pie derecho): 449 px en total, menos de 1 px en pantalla.
- **Resolución:** según el LEEME, las texturas se reescalaron desde una hoja generada; con lupa se ven algo más suaves que la ropa, pero a escala de juego no se nota.
- **Miniaturas:** las zapatillas, los tacones y la Mary Jane ocupan menos alto en su tarjeta que las botas porque se recortan por el contenido; se reconocen bien.

Capturas: `docs/capturas/prendas-lote-06/` (comparativa original | premium de los nueve pares sobre las cuatro muñecas, flare, skinny y cargo con los nueve pares, jeans, Cargo Rock Chains, faldas y vestidos, aberturas en los cuatro tonos de piel y juego en celular y escritorio).

## Lote 07 — accesorios (paquete `DOLLITUDE_ACCESORIOS_LOTE07.zip`, 7 dic 2026)

**Estado:** los 23 accesorios quedaron aprobados el 7 de diciembre de 2026, igual que las dos variantes de cinturón para el Babydoll (PR #13, ver `VARIANTES_CINTURON_BABYDOLL.md`). Con esto, los 58 artículos del catálogo inicial tienen arte premium aprobado.

23 capas obligatorias:
- 5 bolsos.
- 4 lentes (incluidos los Cat-Eye en la cabeza).
- 4 pares de aretes.
- 3 collares.
- 2 pulseras.
- 3 accesorios de cabello.
- 2 cinturones.

Las huellas SHA-256 completas, las dimensiones (1600 × 4000), el modo RGBA, las cajas alfa y los píxeles visibles coinciden con `validacion.json` (23 de 23). Los 118 recursos anteriores no cambiaron (118 de 118 huellas iguales). Catálogo, identificadores, precios, categorías, personajes, motor y mecánicas sin cambios. Las dos variantes opcionales de cinturón para el Babydoll no se incluyeron en este lote: van en el PR #13 y en `VARIANTES_CINTURON_BABYDOLL.md`.

**Verificado:**
- **Bolsos:**
  - La correa sale del hombro y baja por el brazo hasta el bolso a la altura de la cadera, igual en las cuatro muñecas.
  - Con las cinco chaquetas, la correa queda sobre la chaqueta.
  - Con los peinados largos, el mechón delantero cae sobre la correa (capa del pelo 140 sobre bolso 100, igual que con el vectorial).
- **Lentes:**
  - Cristales semitransparentes (alfa 84–87 de 255, unos 33 %), así que el iris y el maquillaje se ven a través.
  - Monturas centradas en los ojos de las cuatro muñecas.
  - Los Cat-Eye en la cabeza quedan sobre la frente y el pelo con los diez peinados.
- **Aretes:** colocados en el lóbulo. Con el pelo largo pueden quedar parcialmente ocultos, según la convención aprobada.
- **Accesorios de cabello:** diadema, pasadores y pinza estrella en la misma posición que los originales, sobre los diez peinados.
- **Collares:**
  - El Choker abraza el cuello (x 738–861 frente al cuello x 736–863).
  - Corazón y Perlas caen sobre el escote sin cortes.
- **Pulseras y brazaletes:** rodean la muñeca, de 10 a 25 px más anchos que el brazo, por encima de la mano. También quedan bien sobre los puños de las chaquetas.
- **Cinturones:**
  - Sobre la pretina de los cinco pantalones y las cuatro faldas, unos 9 px más anchos que el pantalón.
  - Sobre los vestidos ceñidos (slip, bodycon y glitter) quedan a la altura de la cadera.
  - Sobre el Babydoll quedan más estrechos que el vuelo; las variantes del PR #13 lo resuelven.
- **Diez peinados y cuatro muñecas:** sin choques.
- **Juego (celular 390 × 844 y escritorio 1440 × 900):**
  - Miniaturas premium en la Accessories Store y el vestidor; el probador muestra la versión premium.
  - Compra de los nueve accesorios que no vienen en los looks iniciales: carrito de 9 líneas.
  - Inventario de los 23 con las cuatro muñecas.
  - Toque (Tote, Gotas Rosé, Perlas, Lentes Corazón, Diadema) y arrastre (Bolso Corazón, Brazaletes Rock, Cinturón Tachas) en las cuatro muñecas.
  - El look se conserva al recargar.
  - Sin desplazamiento vertical ni errores en la consola.
- **Pulseras Doradas:** su WebP pesa 4020 bytes, por debajo del límite de 4 KB de Vite, así que la compilación lo incrusta como `data:image/webp`. Se comprobó que la miniatura y el probador lo muestran (no es un fallo; las demás capas se sirven como archivos).
- 37 pruebas, lint, TypeScript y compilación correctos.

**Observaciones (no bloquean):**
- Como en el vectorial, el mechón delantero de los peinados largos tapa parte del bolso y de los aretes.
- Los Aros Dorados y los Plateados comparten geometría, y los dos cinturones también (cambian color y herrajes).

Capturas: `docs/capturas/accesorios-lote-07/`.
