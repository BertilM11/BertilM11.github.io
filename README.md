# Bertil Raxon

Página personal con mis programas: https://bertilm11.github.io

## Programas

- **Casino del Caos** (`/casino-del-caos/`): estación de juego con cartas de reto al azar, tiempo por equipo y marcador. Se puede instalar como app en iPad, iPhone y PC.
- **Rueda de premios** (`/rueda-de-premios/`): rueda con los nombres para rifar premios; el que sale se quita de la rueda al continuar. Acepta un logo (opcional y quitable) y adapta los colores a él. Todo se guarda solo en el dispositivo.
- **DANITUDE — Fashion Studio** (antes Dollitude; `/dollitude/`): juego de moda Y2K con cuatro muñecas originales para vestir, maquillar y comprar (dinero virtual). Se instala como app y funciona sin internet; el progreso se guarda en el dispositivo. Código fuente en `fuentes/dollitude/`.
- **Revisar hojas** (`/revisar-hojas/`): compara los PDF escaneados de una carpeta con su control en Excel (nombres y número de hojas) y guarda la lista de diferencias. Los archivos se leen en el navegador: no se suben ni se guardan. Usa PDF.js y fflate (licencias en `revisar-hojas/lib/`).

## Programas con código fuente (Vite)

Los programas que se compilan tienen su código en `fuentes/<programa>/` y la versión compilada en `/<programa>/`. Para Dollitude:

```bash
cd fuentes/dollitude
npm ci
npm test && npm run lint && npm run typecheck
npm run publish:site   # compila y actualiza /dollitude/
```

## Agregar un programa nuevo

1. Crear una carpeta con el nombre del programa (por ejemplo `mi-programa/`) con su `index.html`.
2. Agregar su tarjeta en el `index.html` principal.

Fuentes: Lilita One y Nunito, con licencia SIL Open Font License (ver `assets/fonts`).

Seguridad: ver [SECURITY.md](SECURITY.md).
