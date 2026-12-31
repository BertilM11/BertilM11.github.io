// Compara los PDF de una carpeta con el Excel. No usa red ni guarda nada: todo se lee en el navegador.
import * as pdfjsLib from './lib/pdf.min.js';
import { leerExcel, crearExcel } from './excel.js';
const $=i=>document.getElementById(i);
pdfjsLib.GlobalWorkerOptions.workerSrc=new URL('lib/pdf.worker.min.js',import.meta.url).href;
let pdfs=[],libro=null,mes='',filas=[];
const norm=s=>String(s).trim().toUpperCase().replace(/\s+/g,'');
const listo=()=>$('ir').disabled=!(pdfs.length&&libro);
const limpiar=()=>{$('estado').textContent='';$('resumen').textContent='';$('lista').replaceChildren();$('guardar').hidden=true};
$('bc').onclick=()=>$('fc').click();$('be').onclick=()=>$('fe').click();

$('fc').onchange=()=>{
  const fs=[...$('fc').files];if(!fs.length)return;limpiar();pdfs=[];
  const meses=new Set();
  for(const f of fs){
    const p=f.webkitRelativePath.split('/');
    if(!/\.pdf$/i.test(f.name)||p.some(x=>x.startsWith('.')))continue;
    let k=-1;p.slice(0,-1).forEach((x,i)=>{if(/^\d{1,2}$/.test(x.trim()))k=i});
    if(k<0)continue;
    meses.add(p.slice(0,k).join('/'));
    pdfs.push({caja:+p[k],nombre:f.name.replace(/\.pdf$/i,''),f});
  }
  const raiz=fs[0].webkitRelativePath.split('/')[0];
  if(meses.size>1){pdfs=[];$('tc').textContent='Ahí hay varios meses. Elige la carpeta de un solo mes.'}
  else if(!pdfs.length)$('tc').textContent='No encontré PDF dentro de carpetas numeradas. Elige la carpeta del mes.';
  else $('tc').textContent=raiz+': '+pdfs.length+' PDF en '+new Set(pdfs.map(x=>x.caja)).size+' cajas';
  $('fc').value='';listo();
};

$('fe').onchange=async()=>{
  const f=$('fe').files[0];if(!f)return;limpiar();libro=null;
  try{
    const a=leerExcel(await f.arrayBuffer());
    const c=a.findIndex(r=>r&&r.some(v=>/RAMO/i.test(v)&&/POLIZA|PÓLIZA/i.test(v)));
    if(c<0)throw 0;
    const cp=a[c].findIndex(v=>/RAMO/i.test(v)),ch=a[c].findIndex(v=>/HOJAS/i.test(v));
    if(ch<0)throw 0;
    const x=[],nums=[];let caja=1;
    for(let i=c+1;i<a.length;i++){
      const r=a[i]||[],n=r[cp]==null?'':String(r[cp]).trim();
      if(/POLIZAS|PÓLIZAS/i.test(n))break;
      if(n)x.push({caja,fila:i+1,nombre:n,hojas:r[ch]});
      const t=r.map(v=>/FINALIZA\s+CAJA\s+(\d+)/i.exec(v||'')).find(Boolean);
      if(t){nums[caja]=+t[1];caja++}
    }
    if(!x.length)throw 0;
    libro={x,nums};
    const tt=/POLIZAS DE\s+(.+)/i.exec(String((a[0]||[]).find(Boolean)||''));mes=tt?tt[1].trim():f.name.replace(/\.\w+$/,'');
    $('te').textContent=f.name+': '+x.length+' pólizas';
  }catch(e){$('te').textContent='No pude leer ese Excel. Tiene que ser el del control diario de escaneo.'}
  $('fe').value='';listo();
};

async function paginas(f,worker){
  class T extends pdfjsLib.PDFDataRangeTransport{
    constructor(){super(f.size,null)}
    requestDataRange(b,e){f.slice(b,e).arrayBuffer().then(d=>this.onDataRange(b,new Uint8Array(d)),()=>tarea.destroy())}
  }
  const tarea=pdfjsLib.getDocument({range:new T(),worker,disableAutoFetch:true,disableStream:true,isEvalSupported:false,verbosity:0});
  try{return (await tarea.promise).numPages}finally{await tarea.destroy()}
}
function distancia(a,b){
  let p=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}
  return p[b.length];
}

$('ir').onclick=async()=>{
  limpiar();['ir','bc','be'].forEach(b=>$(b).disabled=true);
  const worker=new pdfjsLib.PDFWorker();let i=0,hechos=0;
  const total=pdfs.length,t0=()=>{$('estado').textContent='Contando páginas: '+hechos+' de '+total};t0();
  await Promise.all([1,2,3,4].map(async()=>{while(i<total){const p=pdfs[i++];p.pag=null;try{if(p.f.size)p.pag=await paginas(p.f,worker)}catch(e){}hechos++;t0()}}));
  worker.destroy();
  comparar();['ir','bc','be'].forEach(b=>$(b).disabled=false);
};

function comparar(){
  filas=[];const {x,nums}=libro;
  const add=(caja,fila,pol,prob,ex,pd)=>filas.push({caja,num:nums[caja]||'',fila:fila||'',pol,prob,ex,pd});
  const P=pdfs.map(p=>({...p,k:norm(p.nombre)})),X=x.map(e=>({...e,k:norm(e.nombre)}));
  const cajas=new Set(P.map(p=>p.caja));
  const hojas=(e,p)=>{
    if(p.pag==null)add(p.caja,e.fila,e.nombre,'No se pudo abrir el PDF',e.hojas,'');
    else if(typeof e.hojas!=='number'||e.hojas!==p.pag)add(p.caja,e.fila,e.nombre,'Hojas distintas',e.hojas??'vacío',p.pag);
  };
  const unir=(cond,hacer)=>{for(const p of P){if(p.ok)continue;const e=X.find(e=>!e.ok&&cond(e,p));if(e){p.ok=e.ok=true;hacer(e,p)}}};
  unir((e,p)=>e.caja===p.caja&&e.k===p.k&&e.hojas===p.pag,hojas);
  unir((e,p)=>e.caja===p.caja&&e.k===p.k,hojas);
  unir((e,p)=>e.k===p.k,(e,p)=>{add(p.caja,e.fila,e.nombre,'Está en otra caja','Caja '+e.caja,'Caja '+p.caja);hojas(e,p)});
  const pares=[];
  for(const p of P)if(!p.ok)for(const e of X)if(!e.ok&&e.caja===p.caja){const d=distancia(e.k,p.k),ig=e.hojas===p.pag;if(d<=2||(ig&&d<=4))pares.push([d-(ig?1.5:0),e,p])}
  pares.sort((a,b)=>a[0]-b[0]);
  for(const [,e,p] of pares)if(!e.ok&&!p.ok){e.ok=p.ok=true;add(p.caja,e.fila,e.nombre,'Nombre parecido, revisar',e.nombre,p.nombre);hojas(e,p)}
  for(const p of P)if(!p.ok)add(p.caja,'',p.nombre,'Falta en el Excel','',p.pag==null?'No abre':p.pag+' hojas');
  for(const e of X)if(!e.ok&&cajas.has(e.caja))add(e.caja,e.fila,e.nombre,'No hay PDF',e.hojas,'');
  filas.sort((a,b)=>a.caja-b.caja||(a.fila||1e9)-(b.fila||1e9));
  const sin=[...new Set(X.map(e=>e.caja))].filter(c=>!cajas.has(c));
  $('estado').textContent=filas.length?(filas.length===1?'Hay 1 diferencia':'Hay '+filas.length+' diferencias'):'Todo coincide';
  const en=X.filter(e=>cajas.has(e.caja)),f=n=>n.toLocaleString('es-GT');
  $('resumen').textContent='Excel: '+f(en.length)+' pólizas y '+f(en.reduce((s,e)=>s+(+e.hojas||0),0))+' hojas. PDF: '+f(P.length)+' pólizas y '+f(P.reduce((s,p)=>s+(p.pag||0),0))+' hojas.'+(sin.length?' No se revisaron las cajas '+sin.join(', ')+' porque no tienen PDF en la carpeta.':'');
  $('guardar').hidden=false;
  if(!filas.length)return;
  const t=document.createElement('table');
  const fila=(v,tag)=>{const r=document.createElement('tr');v.forEach((c,i)=>{const d=document.createElement(tag);d.textContent=c;if(i<3)d.className='n';r.append(d)});return r};
  const th=document.createElement('thead'),tb=document.createElement('tbody');
  th.append(fila(['Caja','Fila','Póliza','Qué pasa','Excel dice','PDF dice'],'th'));
  filas.forEach(r=>tb.append(fila([r.caja+(r.num?' ('+r.num+')':''),r.fila,r.pol,r.prob,r.ex,r.pd],'td')));
  t.append(th,tb);$('lista').append(t);
}

$('guardar').onclick=async()=>{
  const datos=crearExcel([['REVISIÓN DE HOJAS DE '+mes],[$('estado').textContent+'. '+$('resumen').textContent],[],
    ['CARPETA','NÚMERO DE CAJA','FILA EN EXCEL','PÓLIZA','QUÉ PASA','EXCEL DICE','PDF DICE','CORREGIDO'],
    ...filas.map(r=>[r.caja,r.num,r.fila,r.pol,r.prob,r.ex,r.pd,''])],[10,17,15,20,28,18,18,24],[0,3]);
  const nombre='REVISION DE HOJAS '+mes.replace(/[\\/:*?"<>|]/g,' ')+'.xlsx';
  const blob=new Blob([datos],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  if(window.showSaveFilePicker){
    try{const s=await showSaveFilePicker({suggestedName:nombre,types:[{description:'Excel',accept:{[blob.type]:['.xlsx']}}]});const w=await s.createWritable();await w.write(blob);await w.close();$('guardar').textContent='Guardada';setTimeout(()=>$('guardar').textContent='Guardar lista en Excel',2500);return}
    catch(e){if(e.name==='AbortError')return}
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nombre;a.click();
};
