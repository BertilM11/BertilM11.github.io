# Ajuste de interfaz — logotipo sobre el escenario premium de inicio

Rama `premium-art-scenes`, commit separado del recurso. **Aprobado el 7 de diciembre de 2026.** También se aplica al menú principal con `home-menu.webp` (el contenedor mantiene `data-scene="home"`).

## Motivo

El fondo provisional era morado oscuro. El escenario premium `scenes/home.webp` es rosa claro con un arco de neón justo detrás del logotipo, y el degradado rosa del logotipo y el subtítulo «FASHION STUDIO» (rosa 200) perdían contraste, sobre todo en celular vertical.

## Cambio

- `src/components/Scene.tsx`: el contenedor `.scene` lleva `data-premium="true"` cuando se usa el arte premium. No cambia nada más.
- `src/styles/game.css`: solo cuando el escenario `home` es premium, en la portada y en la pantalla de inicio:
  - el logotipo suma una sombra oscura (`rgba(42, 4, 36, …)`, 3 px y 16 px) a sus sombras actuales;
  - el subtítulo pasa a blanco con sombra oscura.

No cambian el tamaño, la tipografía, el degradado, la posición ni las animaciones del logotipo. Con el fondo provisional se ve igual que antes, y el velo (`dim`) de los escenarios tampoco cambia.

## Resultado

Antes y después en `docs/capturas/escenario-inicio/logotipo_sin_y_con_ajuste.jpg`: el subtítulo vuelve a leerse sobre el arco de neón y la palabra «Dollitude» se separa del fondo en celular, tablet y escritorio.
