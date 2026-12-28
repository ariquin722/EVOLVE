const SECCIONES=[
 ['Inicio','M3 11l9-8 9 8v10h-6v-6H9v6H3z',inicio],
 ['Entrenar','M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12',entrenar],
 ['Cuerpo','M12 3a2 2 0 100 4 2 2 0 000-4M5 10h14M12 10v5l-4 6M12 15l4 6',pronto('Cuerpo',3,'Peso, medidas, fotos y simetría.')],
 ['Progreso','M4 20V10M10 20V4M16 20v-7M22 20H2',pronto('Progreso',4,'Gráficos, récords y Fitness Wrapped.')],
 ['Coach','M12 3l2 6 6 3-6 2-2 7-2-7-6-2 6-3z',pronto('Coach',5,'Recomendaciones explicadas a partir de tu historial.')]];
let sec=0,enDirecto=false,antes='';
document.querySelector('.tabs').insertAdjacentHTML('beforeend',SECCIONES.map(([n,p],i)=>`<button data-a="sec" data-v="${i}"><svg viewBox="0 0 24 24"><path d="${p}"/></svg>${n}</button>`).join(''));
const VISTAS={biblio,ficha,editor,pasado};
function pintar(){
 document.getElementById('vista').innerHTML=V?VISTAS[V.t]():enDirecto&&D.activo?directo():SECCIONES[sec][2]();
 document.querySelectorAll('.tabs>button').forEach((x,i)=>x.classList.toggle('on',i===sec));
 if(typeof lens==='function')lens();
 const clave=[sec,V?.t,V?.id,enDirecto,D.activo?.i].join();
 if(clave!==antes&&!matchMedia('(prefers-reduced-motion:reduce)').matches)[...document.getElementById('vista').children].forEach((x,i)=>x.animate?.([{opacity:0,transform:'translateY(18px) scale(.98)'},{opacity:1,transform:'none'}],{duration:600,delay:Math.min(i,8)*45,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
 antes=clave;reloj()}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-a]');if(!b)return;
 const {a,v,id,para}=b.dataset,i=+b.dataset.i,j=+b.dataset.j,e=D.activo?.ej[D.activo.i];
 const r=D.rutinas.find(x=>x.id===V?.id),w=D.historial.find(x=>x.inicio===V?.id);
 if(a==='saltar'){fin=0;reloj();return}
 if(a==='sec'){sec=+v;enDirecto=false;V=null}
 if(a==='ir')sec=1;
 if(a==='exportar'){exportar();return}
 if(a==='seguir')enDirecto=true;
 if(a==='salir')enDirecto=false;
 if(a==='atras')V=V.prev||null;
 if(a==='empezar'){empezar(id);enDirecto=!!D.activo;if(!D.activo)alert('Añade ejercicios a la rutina antes de empezar.')}
 if(a==='nueva'){const n={id:'r'+Date.now(),nombre:'Nueva rutina',ej:[]};D.rutinas.push(n);V={t:'editor',id:n.id}}
 if(a==='editar')V={t:'editor',id};
 if(a==='duplicar'){const c=structuredClone(D.rutinas.find(x=>x.id===id));c.id='r'+Date.now();c.nombre+=' (copia)';delete c.dia;D.rutinas.push(c)}
 if(a==='rs')r.ej[i].series=Math.max(1,r.ej[i].series+ +v);
 if(a==='mover'&&i)r.ej.splice(i-1,0,...r.ej.splice(i,1));
 if(a==='quitar')r.ej.splice(i,1);
 if(a==='borrarR'&&confirm('¿Eliminar esta rutina?')){D.rutinas=D.rutinas.filter(x=>x!==r);V=null}
 if(a==='biblio'){filtro={q:'',m:'',e:''};V={t:'biblio',para,prev:V}}
 if(a==='elegir'){const p=V.para,dest=V.prev;
  if(p==='rutina'){D.rutinas.find(x=>x.id===dest.id).ej.push({id,desc:90,series:esCardio(id)?1:3});V=dest}
  else if(p==='activo'){D.activo.ej.push(nuevo({id,desc:90,series:esCardio(id)?1:3}));D.activo.i=D.activo.ej.length-1;V=null}
  else V={t:'ficha',id,prev:V}}
 if(a==='ver')V={t:'pasado',id:+id};
 if(a==='quitarS'){w.ej[i].series.splice(j,1);w.ej=w.ej.filter(x=>x.series.length);if(!w.ej.length){D.historial=D.historial.filter(x=>x!==w);V=null}}
 if(a==='borrarH'&&confirm('¿Eliminar este entrenamiento?')){D.historial=D.historial.filter(x=>x!==w);V=null}
 if(a==='tipo'){const s=e.series[j];if(s.cal){s.cal=false;s.rp=true}else if(s.rp)s.rp=false;else s.cal=true}
 if(a==='uni')e.uni=!e.uni;
 if(a==='ok'){const s=e.series[j];
  if(!s.ok&&!suma(s.reps)){alert(esCardio(e.id)?'Escribe los minutos.':'Escribe las repeticiones.');return}
  s.ok=!s.ok;document.getElementById('hp')?.click?.();if(s.ok&&!esCardio(e.id))descansar(e.desc)}
 if(a==='copiar'){const s=e.series[j],p=e.series[j-1];s.kg=p.kg;s.reps=p.reps}
 if(a==='mas'){const s=e.series.at(-1);e.series.push({kg:s?.kg??'',reps:s?.reps??'',cal:false,rp:false,ok:false})}
 if(a==='menos'&&e.series.length>1)e.series.pop();
 if(a==='desc')e.desc=Math.max(0,e.desc+ +v);
 if(a==='paso')D.activo.i+=+v;
 if(a==='terminar'){if(!terminar())return;enDirecto=false;sec=0}
 guardar();pintar();
 if(['sec','paso','empezar','seguir','biblio','elegir','ver','editar','nueva','atras'].includes(a))scrollTo(0,0)});
document.addEventListener('input',ev=>{
 const t=ev.target,d=t.dataset,e=D.activo?.ej[D.activo.i];
 const limpio=()=>t.value.replace(/,/g,'.').replace(/[^\d.+\/]/g,'');
 if(t.id==='buscar'){filtro.q=t.value;document.getElementById('lista').innerHTML=lista();return}
 if(d.f){filtro[d.f]=t.value;document.getElementById('lista').innerHTML=lista();return}
 if(t.id==='copia'){importar(t.files[0]);return}
 if(d.r)D.rutinas.find(x=>x.id===V.id)[d.r]=t.value;
 else if(d.h)D.historial.find(x=>x.inicio===V.id).ej[d.i].series[d.j][d.h]=limpio();
 else if(e&&(t.id==='nota'||t.id==='tempo'))e[t.id]=t.value;
 else if(e&&d.c)e.series[d.j][d.c]=limpio();
 guardar()});
setInterval(reloj,500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&enDirecto)pantallaEncendida()});
navigator.serviceWorker?.register('sw.js');
pintar();
