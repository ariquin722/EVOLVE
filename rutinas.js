let V=null,filtro={q:'',m:'',e:''};
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const atras='<button class="txt" data-a="atras" style="margin-top:12px">Volver</button>';
function lista(){
 const q=filtro.q.toLowerCase();
 return Object.entries(EJERCICIOS).filter(([,x])=>x[0].toLowerCase().includes(q)&&(!filtro.m||x[1]===filtro.m)&&(!filtro.e||x[2]===filtro.e))
 .map(([id,x])=>`<button class="item carta" data-a="elegir" data-id="${id}">${foto(id,'mini')}<span><b>${x[0]}</b><span class="gris">${x[1]}, ${x[2].toLowerCase()}</span></span></button>`).join('')||'<p class="gris">Ningún ejercicio coincide. Cambia los filtros.</p>'}
function biblio(){
 const sel=(c,i,t)=>`<select data-f="${c}" aria-label="${t}"><option value="">${t}</option>${[...new Set(Object.values(EJERCICIOS).map(x=>x[i]))].map(v=>`<option ${filtro[c]===v?'selected':''}>${v}</option>`).join('')}</select>`;
 return `${atras}<h1>Ejercicios</h1><input id="buscar" placeholder="Buscar" value="${esc(filtro.q)}"><div class="chips">${[...new Set(Object.values(EJERCICIOS).map(x=>x[1]))].filter(m=>m!=='Cardio').concat('Cardio').map(m=>`<button class="chipM ${filtro.m===m?'sel':''}" data-a="musculo" data-v="${m}">${m==='Cardio'?'':figM(m)}<span>${m}</span></button>`).join('')}</div><div class="fila" style="margin:8px 0 16px">${sel('e',2,'Equipo')}</div><div id="lista">${lista()}</div>`}
function ficha(){
 const[n,m,q,s]=EJERCICIOS[V.id],alt=Object.values(EJERCICIOS).filter(x=>x[1]===m&&x[0]!==n).map(x=>x[0]);
 const h=D.historial.flatMap(w=>w.ej.filter(e=>e.id===V.id).map(e=>`<div class="t"><b>${fecha(w.inicio)}</b><p class="gris">${resumen(V.id,e.series)}</p></div>`));
 return `${atras}<h1>${n}</h1>${foto(V.id,'hero')}<div class="t"><p>Principal: ${m}</p><p>Secundarios: ${s||'ninguno'}</p><p>Equipo: ${q}</p><p class="gris">Alternativas: ${alt.join(', ')||'ninguna todavía'}</p></div>
 <h2>Tu historial</h2>${h.join('')||'<p class="gris">Aún no lo has registrado.</p>'}`}
function editor(){
 const r=D.rutinas.find(x=>x.id===V.id);
 return `${atras}<h1>Editar rutina</h1><input data-r="nombre" value="${esc(r.nombre)}" aria-label="Nombre">
 <select data-r="dia" style="margin:8px 0;width:100%"><option value="">Sin día asignado</option>${DIAS.map((d,i)=>`<option value="${i}" ${String(r.dia)===String(i)?'selected':''}>${d}</option>`).join('')}</select>
 ${r.ej.map((e,i)=>`<div class="t"><div class="media">${foto(e.id,'mini')}<b>${nombre(e.id)}</b></div><div class="fila"><span><button data-a="rs" data-i="${i}" data-v="-1">−</button> ${e.series} series <button data-a="rs" data-i="${i}" data-v="1">+</button></span>
 <span><button data-a="mover" data-i="${i}" aria-label="Subir">↑</button> <button data-a="quitar" data-i="${i}" aria-label="Quitar">✕</button></span></div></div>`).join('')}
 <button class="pri" data-a="biblio" data-para="rutina">Añadir ejercicio</button><button class="txt" data-a="borrarR">Eliminar rutina</button>`}
function pasado(){
 const w=D.historial.find(x=>x.inicio===V.id);
 return `${atras}<h1>${esc(w.nombre)}</h1><p class="gris">${fecha(w.inicio)}</p>${w.ej.map((e,i)=>`<div class="t"><b>${nombre(e.id)}</b>${e.series.map((s,j)=>`<div class="serie ed"><span>${s.cal?'C':s.rp?'RP':j+1}</span>
 <input data-h="kg" data-i="${i}" data-j="${j}" value="${esc(s.kg)}" inputmode="decimal" aria-label="${esCardio(e.id)?'km':'kg'}"><input data-h="reps" data-i="${i}" data-j="${j}" value="${esc(s.reps)}" aria-label="${esCardio(e.id)?'minutos':'repeticiones'}">
 <button data-a="quitarS" data-i="${i}" data-j="${j}" aria-label="Eliminar serie">✕</button></div>`).join('')}</div>`).join('')}<button class="txt" data-a="borrarH">Eliminar entrenamiento</button>`}
