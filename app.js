const SECCIONES=[
 ['Inicio','M12 3 2 11.5h3V21h5v-6h4v6h5v-9.500h3z',inicio],
 ['Entrenar','M6 5h3v14H6zM15 5h3v14h-3zM2.500 8.500H5v7H2.500zM19 8.500h2.500v7H19zM9 10.500h6v3H9z',entrenar],
 ['Cuerpo','M12 2a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM4 8.500h16v2.500h-5v11h-2.200v-6h-1.600v6H9V11H4z',cuerpo],
 ['Progreso','M3 13h4.500v8H3zM9.800 8h4.400v13H9.800zM16.500 3H21v18h-4.500z',progreso],
 ['Coach','M10 3l2.200 6.300L18.500 12l-6.300 2.700L10 21l-2.200-6.300L1.500 12l6.300-2.700zM19 2l.9 2.600 2.600.9-2.600.9L19 9l-.9-2.600-2.600-.9 2.600-.9z',pronto('Coach',5,'Recomendaciones explicadas a partir de tu historial.')]];
let sec=0,enDirecto=false,antes='';
document.querySelector('.tabs').insertAdjacentHTML('beforeend',SECCIONES.map(([n,p],i)=>`<button data-a="sec" data-v="${i}"><svg viewBox="0 0 24 24"><path d="${p}"/></svg>${n}</button>`).join(''));
const VISTAS={biblio,ficha,editor,pasado};
function pintar(){
 document.getElementById('vista').innerHTML=V?VISTAS[V.t]():enDirecto&&D.activo?directo():SECCIONES[sec][2]();
 document.querySelectorAll('.tabs>button').forEach((x,i)=>x.classList.toggle('on',i===sec));
 if(typeof lens==='function')lens();
 document.getElementById('tl').hidden=!!(V||(enDirecto&&D.activo));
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
 if(a==='musculo')filtro.m=filtro.m===v?'':v;
 if(a==='periodo')dias=+v;
 if(a==='medir')medir();
 if(['ajustes','aj','cerrar','borrarTodo'].includes(a))return;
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
  s.ok=!s.ok;if(D.aj.haptica)document.getElementById('hp')?.click?.();if(s.ok&&!esCardio(e.id))descansar(e.desc)}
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
 if(d.aj)return;
 if(d.p){ejP=t.value;pintar();return}
 if(d.r)D.rutinas.find(x=>x.id===V.id)[d.r]=t.value;
 else if(d.h)D.historial.find(x=>x.inicio===V.id).ej[d.i].series[d.j][d.h]=limpio();
 else if(e&&(t.id==='nota'||t.id==='tempo'))e[t.id]=t.value;
 else if(e&&d.c)e.series[d.j][d.c]=limpio();
 guardar()});
setInterval(reloj,500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&enDirecto)pantallaEncendida()});
navigator.serviceWorker?.register('sw.js');
pintar();
