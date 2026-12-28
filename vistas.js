const nombre=id=>EJERCICIOS[id]?.[0]||id;
const fecha=t=>new Date(t).toLocaleDateString('es',{weekday:'short',day:'numeric',month:'short'});
function inicio(){
 const hoy=new Date(),lunes=new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate()-(hoy.getDay()+6)%7);
 const sem=D.historial.filter(s=>s.inicio>=lunes.getTime());
 const dias=new Set(sem.map(s=>(new Date(s.inicio).getDay()+6)%7));
 const min=Math.round(D.historial.reduce((a,s)=>a+s.dur,0)/60);
 const prs=Object.keys(EJERCICIOS).filter(record).slice(0,4);
 return `<h1>Inicio</h1><div class="t"><div class="fila"><b>Esta semana</b><span class="gris">${sem.length} entrenos</span></div>
 <div class="semana">${[...'LMXJVSD'].map((d,i)=>`<div><i class="${dias.has(i)?'si':''}"></i>${d}</div>`).join('')}</div></div>
 <button class="pri" data-a="${D.activo?'seguir':'ir'}">${D.activo?'Continuar entrenamiento':'Empezar a entrenar'}</button>
 <div class="t"><span class="gris">Tiempo total entrenado</span><div class="num">${Math.floor(min/60)} h ${min%60} min</div></div>
 <h2>Récords</h2><div class="t">${prs.map(i=>`<div class="fila"><span>${nombre(i)}</span><b>${record(i)} kg</b></div>`).join('')||'<span class="gris">Completa tu primer entrenamiento para ver tus récords.</span>'}</div>`}
function entrenar(){
 return `<h1>Entrenar</h1>${D.rutinas.map(r=>`<div class="t"><div class="fila"><b>${esc(r.nombre)}</b><button data-a="empezar" data-id="${r.id}">Empezar</button></div>
 <p class="gris">${r.ej.map(e=>nombre(e.id)).join(', ')}</p><button class="txt" data-a="duplicar" data-id="${r.id}">Duplicar</button></div>`).join('')}
 <h2>Historial</h2>${D.historial.map(s=>`<div class="t"><div class="fila"><b>${esc(s.nombre)}</b><span class="gris">${fecha(s.inicio)}</span></div>
 <p class="gris">${Math.round(s.dur/60)} min, ${Math.round(volumen(s))} kg de volumen</p></div>`).join('')||'<p class="gris">Aún no hay entrenamientos.</p>'}`}
const pronto=(t,f,x)=>()=>`<h1>${t}</h1><div class="t"><b>Llega en la Fase ${f}</b><p class="gris">${x}</p></div>`;
