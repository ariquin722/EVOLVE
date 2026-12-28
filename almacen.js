const CLAVE='forja-v1';
let D={rutinas:RUTINAS,historial:[],activo:null};
try{D={...D,...JSON.parse(localStorage.getItem(CLAVE)||'{}')}}catch(e){}
function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(D))}catch(e){alert('No se pudo guardar. Revisa el espacio del iPhone.')}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Última vez que se hizo un ejercicio
const esCardio=id=>EJERCICIOS[id]?.[1]==='Cardio';
// Suma "8+3+2" (rest-pause) o "10/9" (unilateral)
const suma=r=>String(r??'').split(/[+\/]/).reduce((a,n)=>a+(+n||0),0);
const ultimo=id=>{for(const s of D.historial){const e=s.ej.find(x=>x.id===id);if(e)return e}};
// Récord: mayor peso en series efectivas
const record=id=>Math.max(0,...(esCardio(id)?[]:D.historial).flatMap(s=>s.ej.filter(e=>e.id===id).flatMap(e=>e.series.filter(x=>!x.cal).map(x=>+x.kg||0))));
const volumen=s=>s.ej.reduce((a,e)=>a+(esCardio(e.id)?0:e.series.reduce((b,x)=>b+(x.cal?0:(+x.kg||0)*suma(x.reps)),0)),0);
async function exportar(){
 const f=new File([JSON.stringify(D)],'evolve-copia.json',{type:'application/json'});
 try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}
async function importar(f){try{const n=JSON.parse(await f.text());if(!Array.isArray(n.historial)||!Array.isArray(n.rutinas))throw 0;
 if(confirm('¿Reemplazar tus datos con esta copia?')){D=n;guardar();location.reload()}}catch(e){alert('Ese archivo no es una copia de Evolve.')}}
