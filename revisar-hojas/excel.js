// Lee la primera hoja de un .xlsx y crea uno sencillo. Todo dentro del navegador.
import { unzipSync, zipSync, strToU8, strFromU8 } from './lib/fflate.min.js';

const xml = t => {
  const d = new DOMParser().parseFromString(t, 'application/xml');
  if (d.querySelector('parsererror')) throw new Error('XML no válido');
  return d;
};
const todos = (n, t) => [...n.getElementsByTagNameNS('*', t)];
const texto = n => todos(n, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('');
const columna = ref => [.../^[A-Z]+/.exec(ref)[0]].reduce((s, c) => s * 26 + c.charCodeAt(0) - 64, 0) - 1;

// Devuelve las filas como listas; filas[0] es la fila 1 del Excel.
export function leerExcel(datos) {
  const z = unzipSync(new Uint8Array(datos), { filter: f => /^xl\/(workbook\.xml|_rels\/workbook\.xml\.rels|sharedStrings\.xml|worksheets\/[^/]+\.xml)$/.test(f.name) });
  const abrir = n => xml(strFromU8(z[n]));
  const id = todos(abrir('xl/workbook.xml'), 'sheet')[0].getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
  const destino = todos(abrir('xl/_rels/workbook.xml.rels'), 'Relationship').find(r => r.getAttribute('Id') === id).getAttribute('Target');
  const hoja = abrir(destino.startsWith('/') ? destino.slice(1) : 'xl/' + destino);
  const textos = z['xl/sharedStrings.xml'] ? todos(abrir('xl/sharedStrings.xml'), 'si').map(texto) : [];
  const filas = [];
  for (const r of todos(hoja, 'row')) {
    const f = filas[+r.getAttribute('r') - 1] = [];
    for (const c of todos(r, 'c')) {
      const t = c.getAttribute('t'), v = todos(c, 'v')[0]?.textContent;
      const valor = t === 'inlineStr' ? texto(c) : v == null || v === '' ? null : t === 's' ? textos[+v] : t === 'str' || t === 'e' ? v : +v;
      if (valor != null) f[columna(c.getAttribute('r'))] = valor;
    }
  }
  return Array.from(filas, f => Array.from(f || [], v => v ?? null));
}

const limpio = s => String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function crearExcel(filas, anchos, negritas) {
  const letra = i => String.fromCharCode(65 + i), ns = 'http://schemas.openxmlformats.org/';
  const cuerpo = filas.map((f, i) => `<row r="${i + 1}">` + f.map((v, j) => {
    if (v === '' || v == null) return '';
    const a = `r="${letra(j)}${i + 1}"${negritas.includes(i) ? ' s="1"' : ''}`;
    return typeof v === 'number' ? `<c ${a}><v>${v}</v></c>` : `<c ${a} t="inlineStr"><is><t xml:space="preserve">${limpio(v)}</t></is></c>`;
  }).join('') + '</row>').join('');
  const p = {
    '[Content_Types].xml': `<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
    '_rels/.rels': `<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${ns}officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${ns}spreadsheetml/2006/main" xmlns:r="${ns}officeDocument/2006/relationships"><sheets><sheet name="Revisión" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${ns}officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${ns}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    'xl/styles.xml': `<styleSheet xmlns="${ns}spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    'xl/worksheets/sheet1.xml': `<worksheet xmlns="${ns}spreadsheetml/2006/main"><cols>${anchos.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${cuerpo}</sheetData></worksheet>`
  };
  return zipSync(Object.fromEntries(Object.entries(p).map(([k, v]) => [k, strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + v)])));
}
