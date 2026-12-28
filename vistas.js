const nombre=id=>EJERCICIOS[id]?.[0]||id;
const fecha=t=>new Date(t).toLocaleDateString('es',{weekday:'short',day:'numeric',month:'short'});
const resumen=(id,ss)=>ss.map(s=>esCardio(id)?`${esc(s.reps)} min, ${esc(s.kg||0)} km`:`${esc(s.kg||0)}×${esc(s.reps||0)}${s.rp?' RP':''}`).join(' | ');
function inicio(){
 const hoy=new Date(),d=(hoy.getDay()+6)%7,lunes=new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()-d);
 const sem=D.historial.filter(s=>s.inicio>=lunes.getTime()),dias=new Set(sem.map(s=>(new Date(s.inicio).getDay()+6)%7));
 const min=Math.round(D.historial.reduce((a,s)=>a+s.dur,0)/60),prs=Object.keys(EJERCICIOS).filter(record).slice(0,4);
 const toca=D.rutinas.find(r=>String(r.dia)===String(d));
 return `<h1>Evolve</h1><div class="t"><div class="fila"><div><b>Esta semana</b><p class="num">${dias.size}<span class="gris"> de ${D.aj.meta} días</span></p></div>
 <svg class="anillo" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle cx="18" cy="18" r="15" pathLength="100" style="opacity:${dias.size?1:0}" stroke-dasharray="${Math.min(100,dias.size/D.aj.meta*100)} 100"/></svg></div>
 <div class="semana">${[...'LMXJVSD'].map((x,i)=>`<div><i class="${dias.has(i)?'si':''}"></i>${x}</div>`).join('')}</div></div>
 ${D.activo?'<button class="pri" data-a="seguir">Continuar entrenamiento</button>':toca?`<button class="pri" data-a="empezar" data-id="${toca.id}">Hoy toca ${esc(toca.nombre)}</button>`:'<button class="pri" data-a="ir">Empezar a entrenar</button>'}
 <div class="rejilla"><div class="t"><span class="gris">Tiempo total</span><div class="num naranja">${Math.floor(min/60)}<small>h</small> ${min%60}<small>min</small></div></div><div class="t"><span class="gris">Volumen semanal</span><div class="num verde">${Math.round(sem.reduce((a,s)=>a+volumen(s),0))} <small>kg</small></div></div></div>
 <h2>Tus rutinas</h2><div class="carrusel">${D.rutinas.filter(r=>r.ej.length).map(r=>`<button class="portada" data-a="empezar" data-id="${r.id}">${foto(r.ej[0].id)}<span><b>${esc(r.nombre)}</b>${r.ej.length} ejercicios</span></button>`).join('')}</div>
 <h2>Récords</h2><div class="t">${prs.map(i=>`<div class="fila"><span>${nombre(i)}</span><b>${record(i)} kg</b></div>`).join('')||'<span class="gris">Completa tu primer entrenamiento para ver tus récords.</span>'}</div>`}
function entrenar(){
 return `<h1>Entrenar</h1><div class="fila"><button data-a="nueva">Crear rutina</button><button data-a="biblio">Biblioteca</button></div><br>
 ${D.rutinas.map(r=>`<div class="t"><div class="fila"><b>${esc(r.nombre)}</b><button data-a="empezar" data-id="${r.id}">Empezar</button></div>
 <div class="tira">${r.ej.slice(0,4).map(e=>foto(e.id,'mini')).join('')}</div><p class="gris">${DIAS[r.dia]?DIAS[r.dia]+'. ':''}${r.ej.map(e=>nombre(e.id)).join(', ')||'Sin ejercicios'}</p><button class="txt" data-a="editar" data-id="${r.id}">Editar</button><button class="txt" data-a="duplicar" data-id="${r.id}">Duplicar</button></div>`).join('')}
 <h2>Historial</h2>${D.historial.map(s=>`<button class="item" data-a="ver" data-id="${s.inicio}"><b>${esc(s.nombre)}</b><span class="gris">${fecha(s.inicio)}, ${Math.round(s.dur/60)} min, ${Math.round(volumen(s))} kg</span></button>`).join('')||'<p class="gris">Aún no hay entrenamientos.</p>'}`}
const pronto=(t,f,x)=>()=>`<h1>${t}</h1><div class="t"><b>Llega en la Fase ${f}</b><p class="gris">${x}</p></div>`;
