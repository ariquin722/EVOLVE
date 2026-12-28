const SECCIONES=[
 ['Inicio','M3 11l9-8 9 8v10h-6v-6H9v6H3z',inicio],
 ['Entrenar','M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12',entrenar],
 ['Cuerpo','M12 3a2 2 0 100 4 2 2 0 000-4M5 10h14M12 10v5l-4 6M12 15l4 6',pronto('Cuerpo',3,'Peso, medidas, fotos y simetría.')],
 ['Progreso','M4 20V10M10 20V4M16 20v-7M22 20H2',pronto('Progreso',4,'Gráficos, récords y Fitness Wrapped.')],
 ['Coach','M12 3l2 6 6 3-6 2-2 7-2-7-6-2 6-3z',pronto('Coach',5,'Recomendaciones explicadas a partir de tu historial.')]];
let sec=0,enDirecto=false;
function pintar(){
 document.getElementById('vista').innerHTML=enDirecto&&D.activo?directo():SECCIONES[sec][2]();
 document.getElementById('barra').innerHTML=SECCIONES.map(([n,p],i)=>`<button data-a="sec" data-v="${i}" class="${i===sec?'on':''}"><svg viewBox="0 0 24 24"><path d="${p}"/></svg>${n}</button>`).join('');
 reloj()}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-a]');if(!b)return;
 const {a,v,j,id}=b.dataset,e=D.activo?.ej[D.activo.i];
 if(a==='saltar'){fin=0;reloj();return}
 if(a==='sec'){sec=+v;enDirecto=false}
 if(a==='ir'){sec=1}
 if(a==='seguir')enDirecto=true;
 if(a==='salir')enDirecto=false;
 if(a==='empezar'){empezar(id);enDirecto=true}
 if(a==='duplicar'){const r=structuredClone(D.rutinas.find(x=>x.id===id));r.id='r'+Date.now();r.nombre+=' (copia)';D.rutinas.push(r)}
 if(a==='cal')e.series[j].cal=!e.series[j].cal;
 if(a==='ok'){const s=e.series[j];
  if(!s.ok&&s.reps===''){alert('Escribe las repeticiones antes de completar la serie.');return}
  s.ok=!s.ok;if(s.ok)descansar(e.desc)}
 if(a==='mas'){const s=e.series.at(-1);e.series.push({kg:s?.kg??'',reps:s?.reps??'',cal:false,ok:false})}
 if(a==='menos'&&e.series.length>1)e.series.pop();
 if(a==='desc')e.desc=Math.max(0,e.desc+ +v);
 if(a==='paso')D.activo.i+=+v;
 if(a==='terminar'){if(!terminar())return;enDirecto=false;sec=0}
 guardar();pintar();
 if(['sec','paso','empezar','seguir'].includes(a))scrollTo(0,0)});
document.addEventListener('input',ev=>{
 const t=ev.target,e=D.activo?.ej[D.activo.i];if(!e)return;
 if(t.id==='nota')e.nota=t.value;
 else if(t.dataset.c)e.series[t.dataset.j][t.dataset.c]=t.value.replace(',','.').replace(/[^\d.]/g,'');
 guardar()});
setInterval(reloj,500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&enDirecto)pantallaEncendida()});
navigator.serviceWorker?.register('sw.js');
pintar();
