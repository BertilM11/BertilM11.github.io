/**
 * Genera ASSETS_REQUIRED.md a partir del inventario del motor.
 * Uso: npm run assets:inventory
 */
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ANCHORS } from '../src/engine/geometry';
import { DEPTH } from '../src/engine/depth';
import { createRegistry } from '../src/engine/assets';
import { buildInventory, DOLL_SIZE, inventoryStatus, type AssetGroup } from '../src/engine/inventory';

const inv = buildInventory();
const groups: AssetGroup[] = ['Personajes', 'Máscaras de maquillaje', 'Peinados', 'Prendas y accesorios', 'Diseños de uñas', 'Escenarios', 'Miniaturas'];
const req = inv.filter((e) => e.required);
const na = inv.filter((e) => e.notApplicable);
const opt = inv.filter((e) => !e.required && !e.notApplicable);
const n = (x: number) => (Math.round(x * 10000) / 10000).toFixed(4);

// Estado de entrega: recursos que ya existen en assets-premium/ (misma lógica que el juego).
const root = fileURLToPath(new URL('../assets-premium', import.meta.url));
const files: Record<string, string> = {};
const walk = (dir: string) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(webp|png|avif)$/i.test(name)) files[p] = p;
  }
};
walk(root);
const registry = createRegistry(files);
const status = inventoryStatus(registry);
const done = (key: string) => registry.has(key);

let md = `# DOLLITUDE V2 — Recursos gráficos requeridos

> Archivo generado por \`npm run assets:inventory\` a partir del motor (\`src/engine/inventory.ts\`). No lo edites a mano: si cambia el catálogo, vuelve a generarlo.

**Total: ${req.length} recursos obligatorios** y ${opt.length} opcionales${na.length ? ` (${na.length} no aplicable)` : ''}.

| Grupo | Obligatorios | Opcionales | No aplica |
|---|---:|---:|---:|
${groups.map((g) => `| ${g} | ${req.filter((e) => e.group === g).length} | ${opt.filter((e) => e.group === g).length} | ${na.filter((e) => e.group === g).length} |`).join('\n')}

### Estado de entrega

**${status.present} de ${status.required} obligatorios entregados** (${opt.filter((e) => done(e.key)).length} de ${opt.length} opcionales)${na.length ? `. No aplica: ${na.map((e) => `\`${e.file}\``).join(', ')} (lo cubren los cuerpos premium)` : ''}.

| Grupo | Entregados | Obligatorios | Pendientes |
|---|---:|---:|---:|
${status.groups.map((g) => `| ${g.group} | ${g.present} | ${g.required} | ${g.required - g.present} |`).join('\n')}

Mientras un recurso no exista, el juego usa el **arte vectorial provisional** (no es arte final). En Configuración → *Recursos gráficos* se ve cuántos están cargados.

## 1. Cómo se incorporan (sin reprogramar)

1. Guarda el archivo en \`fuentes/dollitude/assets-premium/\` con la **ruta y el nombre exactos** de las tablas (por ejemplo \`assets-premium/items/top-heart-cami.webp\`).
2. Ejecuta \`npm run build\` (o \`npm run publish:site\`). Vite detecta el archivo y el motor lo usa automáticamente en lugar del dibujo provisional.
3. Formatos aceptados: \`.webp\`, \`.png\` o \`.avif\` (si hay varios, gana AVIF > WebP > PNG).
4. **Variante por personaje**: si una prenda o peinado necesita un ajuste para una muñeca concreta, agrega \`<nombre>@<personaje>.webp\` (p. ej. \`items/jacket-moto@sofi.webp\`). Se usa solo para esa muñeca; las demás usan el genérico.
5. **Caja recortada (opcional)**: para ahorrar peso puedes exportar solo el área ocupada y crear un \`.json\` con el mismo nombre: \`{ "box": { "x": 0.25, "y": 0.36, "w": 0.5, "h": 0.17 } }\` (valores normalizados 0–1 respecto al lienzo completo).

## 2. Lienzo, postura y perspectiva (todas las capas de la muñeca)

- **Lienzo**: ${DOLL_SIZE}. Proporción **2:5** obligatoria. Cualquier tamaño con esa proporción funciona; se recomienda 1600 × 4000 px para que el rostro se vea nítido en el estudio de maquillaje (zoom ≈ 4×).
- **Fondo**: transparente (canal alfa), salvo las máscaras (ver §4).
- **Todas las capas se exportan alineadas sobre el mismo lienzo completo**, como un papel de muñeca: si se superponen en un editor deben encajar sin moverlas.
- **Estilo**: render 2.5D / 3D prerenderizado de muñeca fashion Y2K, luz principal suave desde arriba a la izquierda, luz de contorno rosa tenue a la derecha, sin sombra proyectada en el suelo (el juego la añade).
- **Postura estándar única** para las 4 muñecas: frente a cámara, cámara a la altura del pecho con lente larga (casi ortográfica), cabeza recta, brazos relajados a los costados ligeramente separados del torso, manos abiertas con los dedos juntos, piernas juntas, pies en punta hacia abajo.
- **Proporciones**: cabeza grande (≈ 25 % de la altura total), cuello fino, torso y piernas estilizados. Las 4 muñecas comparten **exactamente la misma silueta corporal** para que toda la ropa sea compatible; cambian piel, rostro y pelo.
- **Rostro**: ojos grandes **almendrados** con la esquina exterior elevada (no redondos), párpado superior pesado que cubre parte del iris, labios voluminosos, nariz pequeña. La cabeza se entrega **sin maquillaje** (el juego lo aplica) y **sin pelo** (el pelo es otra capa).

### Coordenadas de anclaje normalizadas (x, y en 0–1 sobre el lienzo)

| Punto | x | y |
|---|---:|---:|
${Object.entries(ANCHORS).map(([k, [x, y]]) => `| ${k} | ${n(x / 400)} | ${n((y + 0) / 1000)} |`).join('\n')}

> El lienzo del motor mide 400 × 1000 unidades; el JSON de recortes usa la misma escala normalizada. En una exportación de 1600 × 4000 px, multiplica x por 1600 e y por 4000 (p. ej. la boca está en 800, 1184 px).

### Orden de profundidad (menor = más atrás)

| Capa | Profundidad |
|---|---:|
${Object.entries(DEPTH).sort((a, b) => a[1] - b[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n')}

Los zapatos usan \`shoesUnder\` cuando la prenda inferior es un pantalón ancho, recto o acampanado (el bajo cae sobre el zapato) y \`shoesOver\` con faldas, vestidos o pantalones ajustados (la bota cubre la pierna). Por eso **los pantalones anchos deben cubrir el empeine** y **las botas deben dibujarse completas** hasta su caña.

## 3. Peinados (capas en gris que se tiñen)

- Exportar en **escala de grises clara** (luces casi blancas, sombras grises medias, sin negro puro): el juego multiplica por el color de cabello elegido (8 colores).
- \`back\` = todo lo que va detrás de la cabeza y la espalda. \`front\` = coronilla, raya, flequillo y mechones que caen delante de hombros/pecho.
- \`front-shine\` (opcional) = solo reflejos blancos sobre transparente; se suma en modo «screen».
- Deben encajar sobre la cabeza estándar (que se entrega calva) de las 4 muñecas.

## 4. Máscaras de maquillaje y uñas

- **Formato**: escala de grises, **fondo negro sólido**, **blanco = 100 % de aplicación**, grises = aplicación parcial (bordes suaves y degradados naturales).
- Mismo lienzo y alineación que la cabeza de cada muñeca (${DOLL_SIZE}).
- El juego pinta el color del producto a través de la máscara con su intensidad (0–100 %) y un modo de fusión: sombras y rubor en *multiplicar*, iluminador y gloss en *screen*, labial y delineado en *normal*.
- Las **pestañas** se entregan también como máscara (blanco = pestaña) y se pintan del color del producto.
- Zonas táctiles: por defecto se usan las de \`DEFAULT_ZONES\`; si una cabeza lo necesita, su \`characters/<id>/head.json\` puede declarar \`"zones"\` (labios, ojos, mejillas, cejas) en coordenadas normalizadas.

## 5. Escenarios

- **2560 × 1440 px, WebP, fondo sólido** (sin transparencia), perspectiva frontal a la altura de los ojos.
- En celular vertical se recorta al centro (≈ 30 % del ancho): deja el **tercio central despejado** para la muñeca y pon los elementos importantes cerca del centro vertical.
- No incluyas tarima ni sombra de la muñeca: el juego dibuja su propia plataforma iluminada.

## 6. Inventario exacto
`;

for (const g of groups) {
  const rows = inv.filter((e) => e.group === g);
  md += `\n### ${g} (${rows.filter((e) => e.required).length} obligatorios${rows.some((e) => !e.required && !e.notApplicable) ? `, ${rows.filter((e) => !e.required && !e.notApplicable).length} opcionales` : ''}${rows.some((e) => e.notApplicable) ? `, ${rows.filter((e) => e.notApplicable).length} no aplicable` : ''})\n\n`;
  md += '| Archivo | Entregado | Dimensiones | Formato | Fondo | Tipo | Capa (prof.) | Compatibilidad | Oblig. | Notas |\n|---|:-:|---|---|---|---|---|---|:-:|---|\n';
  for (const e of rows) {
    md += `| \`${e.file}\` | ${e.notApplicable ? 'No aplica' : done(e.key) ? '✔' : '—'} | ${e.size} | ${e.format} | ${e.background} | ${e.kind} | ${e.layer}${e.depth !== null ? ` (${e.depth})` : ''} | ${e.compat} | ${e.notApplicable ? 'No aplica' : e.required ? 'Sí' : 'No'} | ${e.notes.replace(/\|/g, '/')} |\n`;
  }
}

md += `
## 7. Metas de contenido aún no cubiertas por el catálogo

Estas no son recursos del inventario actual (el catálogo todavía no los incluye). Cuando se agreguen al catálogo, este archivo se regenera con sus nombres exactos.

- Prendas: el catálogo tiene 35 (26 de ropa + 9 de calzado) de la meta de **100**.
- Peinados: 10 de **30**.
- Accesorios: 23 de **50**.
- Maquillaje: 40 de **40** (completo).
`;

writeFileSync(new URL('../ASSETS_REQUIRED.md', import.meta.url), md);
console.log(`ASSETS_REQUIRED.md: ${req.length} obligatorios, ${opt.length} opcionales; entregados ${status.present}/${status.required}`);
